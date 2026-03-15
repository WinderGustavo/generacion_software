// src/repositories/comentarios.repo.ts
import { ComentarioModel } from "../models/comentario.model";
import { UsuarioModel } from "../models/usuario.model";

export type Comentario = {
  idComentario: string;
  autor: string;
  texto: string;
  respuestas: {
    idRespuesta: string;
    autor: string;
    texto: string;
  }[];
};

export async function obtenerComentarioPorTopico(idTopico: string): Promise<Comentario | null> {
  const comentario = await ComentarioModel.findOne({ idTopico })
    .populate("idUsuario", "nombre")
    .populate("respuestas.idUsuario", "nombre");

  if (!comentario) return null;

  return {
    idComentario: comentario._id.toString(),
    autor: (comentario.idUsuario as any).nombre || "Desconocido",
    texto: comentario.texto,
    respuestas: comentario.respuestas.map((r: any) => ({
      idRespuesta: r._id.toString(),
      autor: r.idUsuario ? r.idUsuario.nombre : "Desconocido",
      texto: r.texto,
    })),
  };
}

export async function crearComentarioPrincipal(params: {
  idTopico: string;
  idUsuario: string;
  texto: string;
}) {
  const c = new ComentarioModel({
    idTopico: params.idTopico,
    idUsuario: params.idUsuario,
    texto: params.texto,
    respuestas: [],
  });
  await c.save();
  return { id_comentario: c._id.toString() };
}

export async function crearRespuesta(params: {
  idComentario: string;
  idUsuario: string;
  texto: string;
}) {
  const c = await ComentarioModel.findById(params.idComentario);
  if (!c) throw new Error("Comentario no encontrado");

  c.respuestas.push({
    idUsuario: params.idUsuario as any,
    texto: params.texto,
    creadoEn: new Date(),
  });

  await c.save();
  const lastRespuesta = c.respuestas[c.respuestas.length - 1];
  return { id_respuesta: (lastRespuesta as any)._id.toString() };
}
