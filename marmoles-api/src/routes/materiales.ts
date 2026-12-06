import { NextFunction, Request, Response } from 'express';
import { getPool } from '../config/db';
import type { PoolClient } from 'pg';
import { persistImages, removeUploadedImages, runMulter, type PersistedImage } from '../utils/upload';

const materialTables = {
  granite: 'granitodetalles',
  marble: 'marmoldetalles',
  quartz: 'silestonedetalles',
  melamine: 'melaminadetalles'
} as const;

type Material = keyof typeof materialTables;

function parseMaterial(body: unknown) {
  if (!body || typeof body !== 'object') return null;
  const fields = body as Record<string, unknown>;
  const color = typeof fields.color === 'string' ? fields.color.trim() : '';
  const detalle = typeof fields.detalle === 'string' ? fields.detalle.trim() : '';
  return color && detalle ? { color, detalle } : null;
}

function parseId(value: string | string[] | undefined) {
  if (typeof value !== 'string') return null;
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

export function crearMaterial(material: Material) {
  return async (req: Request, res: Response, next: NextFunction) => {
    let files: Express.Multer.File[] = [];
    let uploadedImages: PersistedImage[] = [];
    let connection: PoolClient | undefined;
    let transactionStarted = false;

    try {
      files = await runMulter(req, res);
      const fields = parseMaterial(req.body);
      if (!fields) {
        return res.status(400).json({
          status: 'error',
          message: 'Se requieren "color" y "detalle"'
        });
      }
      if (files.length === 0) {
        return res.status(400).json({
          status: 'error',
          message: 'Se requiere una imagen en el campo "image"'
        });
      }

      connection = await getPool().connect();
      await connection.query('BEGIN');
      transactionStarted = true;
      uploadedImages = await persistImages(files, connection);
      const result = await connection.query<{ id: number }>(
        `INSERT INTO ${materialTables[material]} (color, detalle, imagen_id) VALUES ($1, $2, $3) RETURNING id`,
        [fields.color, fields.detalle, uploadedImages[0]?.id ?? null]
      );
      await connection.query('COMMIT');
      transactionStarted = false;

      return res.status(201).json({
        status: 'ok',
        data: {
          id: result.rows[0].id,
          ...fields,
          imagen_id: uploadedImages[0]?.id ?? null,
          path: uploadedImages[0]?.path ?? null
        }
      });
    } catch (error) {
      if (connection && transactionStarted) {
        await connection.query('ROLLBACK');
        transactionStarted = false;
      }
      if (uploadedImages.length > 0) {
        try {
          await removeUploadedImages(uploadedImages);
        } catch (cleanupError) {
          return next(new AggregateError([error, cleanupError], 'Falló la operación y la limpieza en Cloudinary'));
        }
      }
      return next(error);
    } finally {
      connection?.release();
    }
  };
}

export function actualizarMaterial(material: Material) {
  return async (req: Request, res: Response, next: NextFunction) => {
    let files: Express.Multer.File[] = [];
    let uploadedImages: PersistedImage[] = [];
    let connection: PoolClient | undefined;
    let transactionStarted = false;

    try {
      const id = parseId(req.params.id);
      if (!id) {
        return res.status(400).json({ status: 'error', message: 'El id debe ser un entero positivo' });
      }

      files = await runMulter(req, res);
      const fields = parseMaterial(req.body);
      if (!fields) {
        return res.status(400).json({
          status: 'error',
          message: 'Se requieren "color" y "detalle"'
        });
      }

      connection = await getPool().connect();
      await connection.query('BEGIN');
      transactionStarted = true;
      const existing = await connection.query(
        `SELECT id FROM ${materialTables[material]} WHERE id = $1`,
        [id]
      );
      if (existing.rowCount === 0) {
        await connection.query('ROLLBACK');
        transactionStarted = false;
        return res.status(404).json({ status: 'error', message: 'No se encontró el material' });
      }

      uploadedImages = files.length ? await persistImages(files, connection) : [];
      await connection.query(
        `UPDATE ${materialTables[material]} SET color = $1, detalle = $2, imagen_id = COALESCE($3, imagen_id) WHERE id = $4`,
        [fields.color, fields.detalle, uploadedImages[0]?.id ?? null, id]
      );
      await connection.query('COMMIT');
      transactionStarted = false;

      return res.json({
        status: 'ok',
        data: {
          id,
          ...fields,
          ...(uploadedImages[0] ? { imagen_id: uploadedImages[0].id, path: uploadedImages[0].path } : {})
        }
      });
    } catch (error) {
      if (connection && transactionStarted) {
        await connection.query('ROLLBACK');
        transactionStarted = false;
      }
      if (uploadedImages.length > 0) {
        try {
          await removeUploadedImages(uploadedImages);
        } catch (cleanupError) {
          return next(new AggregateError([error, cleanupError], 'Falló la operación y la limpieza en Cloudinary'));
        }
      }
      return next(error);
    } finally {
      connection?.release();
    }
  };
}

export function eliminarMaterial(material: Material) {
  return async (req: Request, res: Response, next: NextFunction) => {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ status: 'error', message: 'El id debe ser un entero positivo' });
    }

    try {
      const result = await getPool().query(
        `DELETE FROM ${materialTables[material]} WHERE id = $1 RETURNING id`,
        [id]
      );
      if (result.rowCount === 0) {
        return res.status(404).json({ status: 'error', message: 'No se encontró el material' });
      }
      return res.json({ status: 'ok', data: { id } });
    } catch (error) {
      return next(error);
    }
  };
}
