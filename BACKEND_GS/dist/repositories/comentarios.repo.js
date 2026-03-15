"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.obtenerComentarioPorTopico = obtenerComentarioPorTopico;
exports.crearComentarioPrincipal = crearComentarioPrincipal;
exports.crearRespuesta = crearRespuesta;
// src/repositories/comentarios.repo.ts
const comentario_model_1 = require("../models/comentario.model");
async function obtenerComentarioPorTopico(idTopico) {
    const comentario = await comentario_model_1.ComentarioModel.findOne({ idTopico })
        .populate("idUsuario", "nombre")
        .populate("respuestas.idUsuario", "nombre");
    if (!comentario)
        return null;
    return {
        idComentario: comentario._id.toString(),
        autor: comentario.idUsuario.nombre || "Desconocido",
        texto: comentario.texto,
        respuestas: comentario.respuestas.map((r) => ({
            idRespuesta: r._id.toString(),
            autor: r.idUsuario ? r.idUsuario.nombre : "Desconocido",
            texto: r.texto,
        })),
    };
}
async function crearComentarioPrincipal(params) {
    const c = new comentario_model_1.ComentarioModel({
        idTopico: params.idTopico,
        idUsuario: params.idUsuario,
        texto: params.texto,
        respuestas: [],
    });
    await c.save();
    return { id_comentario: c._id.toString() };
}
async function crearRespuesta(params) {
    const c = await comentario_model_1.ComentarioModel.findById(params.idComentario);
    if (!c)
        throw new Error("Comentario no encontrado");
    c.respuestas.push({
        idUsuario: params.idUsuario,
        texto: params.texto,
        creadoEn: new Date(),
    });
    await c.save();
    const lastRespuesta = c.respuestas[c.respuestas.length - 1];
    return { id_respuesta: lastRespuesta._id.toString() };
}
//# sourceMappingURL=comentarios.repo.js.map