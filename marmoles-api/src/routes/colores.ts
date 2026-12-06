import { getPool } from "../config/db";
import { Request, Response } from "express";
import type { QueryResultRow } from 'pg';
import { resolveImageUrl } from '../utils/imageUrl';

export async function colorGranito(req: Request, res: Response) {
  const pool = getPool();
  let query = `SELECT mc.id, mc.color, mc.imagen_id, a.path FROM granitocolor AS mc LEFT JOIN archivos AS a ON mc.imagen_id = a.id`;
  
  let values: number[] = [];
  if (
    (typeof req.query.limit === "number" && Number.isFinite(req.query.limit)) ||
    (typeof req.query.limit === "string" && /^\d+$/.test(req.query.limit))
  ) {
    query += ' LIMIT $1';
    values = [Number(req.query.limit)];
  }

  const { rows } = await pool.query<QueryResultRow & { path: string | null }>(query, values);
  const baseUrl = `${req.protocol}://${req.get('host')}`;

  rows.forEach((row) => {
    if (typeof row.path === 'string' && row.path) {
      row.path = resolveImageUrl(row.path, baseUrl);
    }
  });

  res.json({ status: 'ok', data: rows });
}

export async function colorMelamina(req: Request, res: Response) {
  const pool = getPool();
  const query = `SELECT vc.id, vc.color, vc.imagen_id, a.path FROM melaminacolor AS vc LEFT JOIN archivos AS a ON vc.imagen_id = a.id`;
  
  const { rows } = await pool.query<QueryResultRow & { path: string | null }>(query);
  const baseUrl = `${req.protocol}://${req.get('host')}`;

  rows.forEach((row) => {
    if (typeof row.path === 'string' && row.path) {
      row.path = resolveImageUrl(row.path, baseUrl);
    }
  });

  res.json({ status: 'ok', data: rows });
}

export async function colorVanitory(req: Request, res: Response) {
  const pool = getPool();
  const query = `SELECT vc.id, vc.color, vc.imagen_id, a.path FROM vanitorycolor AS vc LEFT JOIN archivos AS a ON vc.imagen_id = a.id`;
  
  const { rows } = await pool.query<QueryResultRow & { path: string | null }>(query);
  const baseUrl = `${req.protocol}://${req.get('host')}`;

  rows.forEach((row) => {
    if (typeof row.path === 'string' && row.path) {
      row.path = resolveImageUrl(row.path, baseUrl);
    }
  });

  res.json({ status: 'ok', data: rows });
}