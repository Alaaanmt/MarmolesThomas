import { NextFunction, Request, Response } from 'express';
import type { PoolClient } from 'pg';
import { getPool } from '../config/db';
import { persistImages, removeUploadedImages, runMulter, type PersistedImage } from '../utils/upload';

function parseId(value: string | string[] | undefined) {
  if (typeof value !== 'string') return null;
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function parseFields(body: unknown) {
  if (!body || typeof body !== 'object') return null;
  const fields = body as Record<string, unknown>;
  const nuestroTrabajoId = Number(fields.nuestroTrabajoId);
  const titulo = typeof fields.titulo === 'string' ? fields.titulo.trim() : '';
  return Number.isInteger(nuestroTrabajoId) && nuestroTrabajoId > 0 && titulo
    ? { nuestroTrabajoId, titulo }
    : null;
}

export async function actualizarDetalleTrabajo(req: Request, res: Response, next: NextFunction) {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ status: 'error', message: 'El id debe ser un entero positivo' });
  }

  let files: Express.Multer.File[] = [];
  let uploadedImages: PersistedImage[] = [];
  let connection: PoolClient | undefined;
  let transactionStarted = false;
  try {
    files = await runMulter(req, res);
    const fields = parseFields(req.body);
    if (!fields) {
      return res.status(400).json({
        status: 'error',
        message: 'Se requieren "nuestroTrabajoId" y "titulo" válidos'
      });
    }

    connection = await getPool().connect();
    await connection.query('BEGIN');
    transactionStarted = true;
    const existing = await connection.query(
      'SELECT id FROM detallestrabajos WHERE id = $1',
      [id]
    );
    if (existing.rowCount === 0) {
      await connection.query('ROLLBACK');
      transactionStarted = false;
      return res.status(404).json({ status: 'error', message: 'No se encontró el trabajo' });
    }

    uploadedImages = files.length ? await persistImages(files, connection) : [];
    await connection.query(
      'UPDATE detallestrabajos SET "nuestroTrabajoId" = $1, titulo = $2, imagen_id = COALESCE($3, imagen_id) WHERE id = $4',
      [fields.nuestroTrabajoId, fields.titulo, uploadedImages[0]?.id ?? null, id]
    );
    await connection.query('COMMIT');
    transactionStarted = false;

    return res.json({
      status: 'ok',
      data: {
        id,
        ...fields,
        ...(uploadedImages[0] ? { imagen_id: uploadedImages[0].id, imagen: uploadedImages[0] } : {})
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
}

export async function eliminarDetalleTrabajo(req: Request, res: Response, next: NextFunction) {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ status: 'error', message: 'El id debe ser un entero positivo' });
  }

  try {
    const result = await getPool().query(
      'DELETE FROM detallestrabajos WHERE id = $1 RETURNING id',
      [id]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ status: 'error', message: 'No se encontró el trabajo' });
    }
    return res.json({ status: 'ok', data: { id } });
  } catch (error) {
    return next(error);
  }
}
