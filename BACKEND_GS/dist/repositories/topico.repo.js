"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.crearTopico = crearTopico;
exports.listarTopicos = listarTopicos;
exports.buscarTopicoPorId = buscarTopicoPorId;
exports.actualizarTopico = actualizarTopico;
exports.insertarTopicoDespuesDe = insertarTopicoDespuesDe;
// src/repositories/topico.repo.ts
const topico_model_1 = require("../models/topico.model");
async function crearTopico(params) {
    const topico = new topico_model_1.TopicoModel({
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
        contenido: topico.contenido,
        orden: topico.orden,
        creadoEn: topico.creadoEn,
    };
}
async function listarTopicos() {
    const topicos = await topico_model_1.TopicoModel.find().sort({ orden: 1, creadoEn: 1 });
    return topicos.map(t => ({
        id: t._id.toString(),
        idCurso: t.idCurso.toString(),
        titulo: t.titulo,
        contenido: t.contenido,
        orden: t.orden,
        creadoEn: t.creadoEn,
    }));
}
async function buscarTopicoPorId(id) {
    const t = await topico_model_1.TopicoModel.findById(id);
    if (!t)
        return null;
    return {
        id: t._id.toString(),
        idCurso: t.idCurso.toString(),
        titulo: t.titulo,
        contenido: t.contenido,
        orden: t.orden,
        creadoEn: t.creadoEn,
    };
}
async function actualizarTopico(params) {
    const updates = {};
    if (params.titulo !== undefined)
        updates.titulo = params.titulo;
    if (params.contenido !== undefined)
        updates.contenido = params.contenido;
    if (params.orden !== undefined)
        updates.orden = params.orden;
    if (Object.keys(updates).length === 0)
        return null;
    const t = await topico_model_1.TopicoModel.findByIdAndUpdate(params.id, updates, { new: true });
    if (!t)
        return null;
    return {
        id: t._id.toString(),
        idCurso: t.idCurso.toString(),
        titulo: t.titulo,
        contenido: t.contenido,
        orden: t.orden,
        creadoEn: t.creadoEn,
    };
}
async function insertarTopicoDespuesDe(params) {
    let nuevoOrden = 1;
    if (params.afterTopicoId) {
        const refTopico = await topico_model_1.TopicoModel.findOne({
            _id: params.afterTopicoId,
            idCurso: params.idCurso
        });
        if (!refTopico) {
            throw new Error("El tópico de referencia no existe en este curso");
        }
        nuevoOrden = refTopico.orden + 1;
    }
    // Update subsequent topics
    await topico_model_1.TopicoModel.updateMany({ idCurso: params.idCurso, orden: { $gte: nuevoOrden } }, { $inc: { orden: 1 } });
    const topico = new topico_model_1.TopicoModel({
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
        contenido: topico.contenido,
        orden: topico.orden,
        creadoEn: topico.creadoEn,
    };
}
//# sourceMappingURL=topico.repo.js.map