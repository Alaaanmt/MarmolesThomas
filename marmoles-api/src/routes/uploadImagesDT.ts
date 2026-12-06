import { NextFunction, Request, Response } from 'express';
import { getPool } from '../config/db';
import { persistImages, removeUploadedImages, runMulter, type PersistedImage } from '../utils/upload';
import type { PoolClient } from 'pg';

export async function subirImagenDT(req: Request, res: Response, next: NextFunction) {
    let files: Express.Multer.File[] = [];
    let uploadedImages: PersistedImage[] = [];
    let connection: PoolClient | undefined;
    let transactionStarted = false;
    try {
        files = await runMulter(req, res);
        const body = req.body as Record<string, unknown>;
        const nuestroTrabajoId = Number(body.nuestroTrabajoId);
        const titulo = typeof body.titulo === 'string' ? body.titulo.trim() : '';

        if (!Number.isInteger(nuestroTrabajoId) || nuestroTrabajoId < 1 || !titulo) {
            return res.status(400).json({
                status: 'error',
                message: 'Se requiere un "nuestroTrabajoId" válido y un "titulo"'
            });
        }

        if (files.length === 0) {
            return res.status(400).json({
                status: 'error',
                message: 'No se envió ninguna imagen'
            });
        }

        const pool = getPool();
        connection = await pool.connect();
        await connection.query('BEGIN');
        transactionStarted = true;
        uploadedImages = await persistImages(files, connection);
        const rowDetalle = await connection.query<{ id: number }>(
            'INSERT INTO detallestrabajos ("nuestroTrabajoId", titulo, imagen_id) VALUES ($1, $2, $3) RETURNING id',
            [nuestroTrabajoId, titulo, uploadedImages[0].id]
        );
        await connection.query('COMMIT');
        transactionStarted = false;

        return res.status(201).json({
            status: 'ok',
            data: {
                id: rowDetalle.rows[0].id,
                titulo: titulo,
                nuestroTrabajoId: nuestroTrabajoId,
                imagen: {
                    id: uploadedImages[0].id,
                    nombre: uploadedImages[0].nombre,
                    path: uploadedImages[0].path
                }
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