import { Request, Response } from 'express';
import { getPool } from '../config/db';
import type { QueryResultRow } from 'pg';
import { resolveImageUrl } from '../utils/imageUrl';

export async function trabajos(req: Request, res: Response) {
  const pool = getPool();
  const query = `SELECT nt.id, nt.titulo, nt.imagen_id, nt.ruta, a.path FROM nuestrostrabajos as nt LEFT JOIN archivos as a ON nt.imagen_id = a.id`;
  
  const { rows } = await pool.query<QueryResultRow & { path: string | null }>(query);
  const baseUrl = `${req.protocol}://${req.get('host')}`;

  rows.forEach((row) => {
    if (typeof row.path === 'string' && row.path) {
      row.path = resolveImageUrl(row.path, baseUrl);
    }
  });

  res.json({ status: 'ok', data: rows });
}

export async function trabajosPorId(req: Request, res: Response) {
  const pool = getPool();
  const query = `SELECT dt.id, dt."nuestroTrabajoId", dt.titulo, dt.imagen_id, a.path FROM detallestrabajos AS dt LEFT JOIN archivos AS a ON dt.imagen_id = a.id WHERE dt."nuestroTrabajoId" = $1`;
  
  const { rows } = await pool.query<QueryResultRow & { path: string | null }>(query, [req.params.id]);
  const baseUrl = `${req.protocol}://${req.get('host')}`;

  rows.forEach((row) => {
    if (typeof row.path === 'string' && row.path) {
      row.path = resolveImageUrl(row.path, baseUrl);
    }
  });

  res.json({ status: 'ok', data: rows });
}