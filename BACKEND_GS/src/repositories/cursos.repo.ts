// src/repositories/cursos.repo.ts
import { CursoModel } from "../models/curso.model";
import { TopicoModel, ITopico } from "../models/topico.model";
import { Topico } from "./topico.repo"; 

export type Curso = {
  id: string;
  titulo: string;
  descripcion?: string | null;
  publicado: boolean;
  creadoEn: Date;
  creadoDesdeId?: string | null;
  topicos?: Topico[];
};

export async function listarCursos(): Promise<Curso[]> {
  const cursos = await CursoModel.find().sort({ creadoEn: -1 });
  return cursos.map(c => ({
    id: c._id.toString(),
    titulo: c.titulo,
    descripcion: c.descripcion ?? null,
    publicado: c.publicado,
    creadoEn: c.creadoEn,
    creadoDesdeId: c.creadoDesdeId ?? null,
  }));
}

export async function buscarCursoPorId(id: string): Promise<Curso | null> {
  const c = await CursoModel.findById(id);
  if (!c) return null;
  return {
    id: c._id.toString(),
    titulo: c.titulo,
    descripcion: c.descripcion ?? null,
    publicado: c.publicado,
    creadoEn: c.creadoEn,
    creadoDesdeId: c.creadoDesdeId ?? null,
  };
}

export async function crearCurso(params: {
  titulo: string;
  descripcion?: string | null;
  publicado?: boolean;
  creadoDesdeId?: string | null;
}): Promise<Curso> {
  const c = new CursoModel({
    titulo: params.titulo,
    descripcion: params.descripcion ?? null,
    publicado: params.publicado ?? false,
    creadoDesdeId: params.creadoDesdeId ?? null,
  });
  await c.save();
  return {
    id: c._id.toString(),
    titulo: c.titulo,
    descripcion: c.descripcion ?? null,
    publicado: c.publicado,
    creadoEn: c.creadoEn,
    creadoDesdeId: c.creadoDesdeId ?? null,
  };
}

export async function actualizarCurso(params: {
  id: string;
  titulo?: string;
  descripcion?: string | null;
  publicado?: boolean;
}): Promise<Curso | null> {
  const updates: any = {};
  if (params.titulo !== undefined) updates.titulo = params.titulo;
  if (params.descripcion !== undefined) updates.descripcion = params.descripcion;
  if (params.publicado !== undefined) updates.publicado = params.publicado;

  if (Object.keys(updates).length === 0) return null;

  const c = await CursoModel.findByIdAndUpdate(params.id, updates, { new: true });
  if (!c) return null;
  
  return {
    id: c._id.toString(),
    titulo: c.titulo,
    descripcion: c.descripcion ?? null,
    publicado: c.publicado,
    creadoEn: c.creadoEn,
    creadoDesdeId: c.creadoDesdeId ?? null,
  };
}

export async function eliminarCurso(id: string): Promise<boolean> {
  const result = await CursoModel.findByIdAndDelete(id);
  return result !== null;
}

export async function listarTopicosPorCurso(idCurso: string): Promise<Topico[]> {
  const topicos = await TopicoModel.find({ idCurso }).sort({ orden: 1, creadoEn: 1 });
  return topicos.map(t => ({
    id: t._id.toString(),
    idCurso: t.idCurso.toString(),
    titulo: t.titulo,
    contenido: (t.contenido as Record<string, unknown>) ?? null,
    orden: t.orden,
    creadoEn: t.creadoEn,
  }));
}

export async function buscarCursoConTopicos(idCurso: string): Promise<Curso | null> {
  const curso = await buscarCursoPorId(idCurso);
  if (!curso) return null;

  const topicos = await listarTopicosPorCurso(idCurso);
  curso.topicos = topicos;
  return curso;
}
