import { Request, Response } from 'express';
import type { QueryResultRow } from 'pg';
import { getPool } from '../config/db';

type Trabajo = 'Mesada' | 'Bajo y alacena' | 'Vanitory';

interface Resena extends QueryResultRow {
  id: number;
  nombre: string;
  estrellas: number;
  trabajos: Trabajo[];
  comentario: string | null;
  aprobada: boolean;
  created_at: Date;
}

const trabajosValidos: Trabajo[] = ['Mesada', 'Bajo y alacena', 'Vanitory'];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isTrabajo(value: unknown): value is Trabajo {
  return trabajosValidos.some((trabajo) => trabajo === value);
}

export async function crearResena(req: Request, res: Response) {
  const body: unknown = req.body;
  if (!isRecord(body)) {
    return res.status(400).json({ status: 'error', message: 'El cuerpo de la solicitud no es válido' });
  }

  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return res.status(200).json({ ok: true });
  }

  const nombre = typeof body.nombre === 'string' ? body.nombre.trim() : '';
  if (!nombre) {
    return res.status(400).json({ status: 'error', message: 'El nombre es obligatorio' });
  }

  if (typeof body.estrellas !== 'number' || !Number.isInteger(body.estrellas) || body.estrellas < 1 || body.estrellas > 5) {
    return res.status(400).json({ status: 'error', message: 'Las estrellas deben ser un entero entre 1 y 5' });
  }

  const trabajos = body.trabajos === undefined ? [] : body.trabajos;
  if (!Array.isArray(trabajos) || !trabajos.every(isTrabajo)) {
    return res.status(400).json({ status: 'error', message: 'La lista de trabajos contiene valores no válidos' });
  }

  const comentario = body.comentario === undefined || body.comentario === null
    ? null
    : body.comentario;
  if (typeof comentario !== 'string' && comentario !== null) {
    return res.status(400).json({ status: 'error', message: 'El comentario debe ser texto' });
  }

  const { rows } = await getPool().query<Resena>(
    `INSERT INTO resenas (nombre, estrellas, trabajos, comentario, aprobada)
     VALUES ($1, $2, $3, $4, false)
     RETURNING *`,
    [nombre, body.estrellas, trabajos, comentario]
  );

  return res.status(201).json({ status: 'ok', data: rows[0] });
}

export async function resenasAprobadas(_req: Request, res: Response) {
  const pool = getPool();
  const [reviews, stats] = await Promise.all([
    pool.query<Resena>(
      'SELECT * FROM resenas WHERE aprobada = true ORDER BY created_at DESC'
    ),
    pool.query<{ promedio: string | null; cantidad: string }>(
      `SELECT ROUND(AVG(estrellas)::numeric, 1) AS promedio, COUNT(*) AS cantidad
       FROM resenas
       WHERE aprobada = true`
    )
  ]);

  return res.json({
    status: 'ok',
    data: reviews.rows,
    promedioEstrellas: Number(stats.rows[0].promedio ?? 0),
    cantidad: Number(stats.rows[0].cantidad)
  });
}

export async function resenasPendientes(_req: Request, res: Response) {
  const { rows } = await getPool().query<Resena>(
    'SELECT * FROM resenas WHERE aprobada = false ORDER BY created_at DESC'
  );

  return res.json({ status: 'ok', data: rows });
}

export async function moderarResena(req: Request, res: Response) {
  const id = Number(req.params.id);
  if (!Number.isSafeInteger(id) || id < 1 || id > 2147483647) {
    return res.status(404).json({ status: 'error', message: 'La reseña no existe' });
  }

  const body: unknown = req.body;
  if (!isRecord(body) || (body.accion !== 'aprobar' && body.accion !== 'rechazar')) {
    return res.status(400).json({ status: 'error', message: 'La acción debe ser aprobar o rechazar' });
  }

  if (body.accion === 'aprobar') {
    const { rows } = await getPool().query<Resena>(
      'UPDATE resenas SET aprobada = true WHERE id = $1 RETURNING *',
      [id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ status: 'error', message: 'La reseña no existe' });
    }

    return res.json({ status: 'ok', data: rows[0] });
  }

  const { rows } = await getPool().query<{ id: number }>(
    'DELETE FROM resenas WHERE id = $1 RETURNING id',
    [id]
  );
  if (rows.length === 0) {
    return res.status(404).json({ status: 'error', message: 'La reseña no existe' });
  }

  return res.json({ status: 'ok', data: rows[0] });
}
