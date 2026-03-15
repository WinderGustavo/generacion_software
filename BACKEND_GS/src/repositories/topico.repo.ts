// src/repositories/topico.repo.ts
import { TopicoModel, ITopico } from "../models/topico.model";

export type JSONB = Record<string, unknown>;

export type Topico = {
  id: string;
  idCurso: string;
  titulo: string;
  contenido?: JSONB | null;
  orden: number;
  creadoEn: Date;
};

export async function crearTopico(params: {
  idCurso: string;
  titulo: string;
  contenido?: JSONB | null;
  orden?: number;
}): Promise<Topico> {
  const topico = new TopicoModel({
    idCurso: params.idCurso,
    titulo: params.titulo,
    contenido: params.contenido ?? null,
    orden: params.orden ?? 0,
  });
  await topico.save();

  return {
    id: topico._id.toString(),
    idCurso: topico.idCurso.toString(),
    titulo: topico.titulo,
    contenido: (topico.contenido as JSONB) ?? null,
    orden: topico.orden,
    creadoEn: topico.creadoEn,
  };
}

export async function listarTopicos(): Promise<Topico[]> {
  const topicos = await TopicoModel.find().sort({ orden: 1, creadoEn: 1 });
  return topicos.map(t => ({
    id: t._id.toString(),
    idCurso: t.idCurso.toString(),
    titulo: t.titulo,
    contenido: (t.contenido as JSONB) ?? null,
    orden: t.orden,
    creadoEn: t.creadoEn,
  }));
}

export async function buscarTopicoPorId(id: string): Promise<Topico | null> {
  const t = await TopicoModel.findById(id);
  if (!t) return null;
  return {
    id: t._id.toString(),
    idCurso: t.idCurso.toString(),
    titulo: t.titulo,
    contenido: (t.contenido as JSONB) ?? null,
    orden: t.orden,
    creadoEn: t.creadoEn,
  };
}

export async function actualizarTopico(params: {
  id: string;
  titulo?: string;
  contenido?: JSONB | null;
  orden?: number;
}): Promise<Topico | null> {
  const updates: Partial<ITopico> = {};
  if (params.titulo !== undefined) updates.titulo = params.titulo;
  if (params.contenido !== undefined) updates.contenido = params.contenido;
  if (params.orden !== undefined) updates.orden = params.orden;

  if (Object.keys(updates).length === 0) return null;

  const t = await TopicoModel.findByIdAndUpdate(params.id, updates, { new: true });
  if (!t) return null;

  return {
    id: t._id.toString(),
    idCurso: t.idCurso.toString(),
    titulo: t.titulo,
    contenido: (t.contenido as JSONB) ?? null,
    orden: t.orden,
    creadoEn: t.creadoEn,
  };
}

export async function insertarTopicoDespuesDe(params: {
  idCurso: string;
  titulo: string;
  contenido?: JSONB | null;
  afterTopicoId?: string | null;
}): Promise<Topico> {
  let nuevoOrden = 1;

  if (params.afterTopicoId) {
    const refTopico = await TopicoModel.findOne({ 
      _id: params.afterTopicoId, 
      idCurso: params.idCurso 
    });
    if (!refTopico) {
      throw new Error("El tópico de referencia no existe en este curso");
    }
    nuevoOrden = refTopico.orden + 1;
  }

  // Update subsequent topics
  await TopicoModel.updateMany(
    { idCurso: params.idCurso, orden: { $gte: nuevoOrden } },
    { $inc: { orden: 1 } }
  );

  const topico = new TopicoModel({
    idCurso: params.idCurso,
    titulo: params.titulo,
    contenido: params.contenido ?? null,
    orden: nuevoOrden,
  });
  await topico.save();

  return {
    id: topico._id.toString(),
    idCurso: topico.idCurso.toString(),
    titulo: topico.titulo,
    contenido: (topico.contenido as JSONB) ?? null,
    orden: topico.orden,
    creadoEn: topico.creadoEn,
  };
}
