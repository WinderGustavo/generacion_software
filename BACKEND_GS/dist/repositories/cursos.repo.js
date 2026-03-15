"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listarCursos = listarCursos;
exports.buscarCursoPorId = buscarCursoPorId;
exports.crearCurso = crearCurso;
exports.actualizarCurso = actualizarCurso;
exports.eliminarCurso = eliminarCurso;
exports.listarTopicosPorCurso = listarTopicosPorCurso;
exports.buscarCursoConTopicos = buscarCursoConTopicos;
// src/repositories/cursos.repo.ts
const curso_model_1 = require("../models/curso.model");
const topico_model_1 = require("../models/topico.model");
async function listarCursos() {
    const cursos = await curso_model_1.CursoModel.find().sort({ creadoEn: -1 });
    return cursos.map(c => ({
        id: c._id.toString(),
        titulo: c.titulo,
        descripcion: c.descripcion,
        publicado: c.publicado,
        creadoEn: c.creadoEn,
        creadoDesdeId: c.creadoDesdeId,
    }));
}
async function buscarCursoPorId(id) {
    const c = await curso_model_1.CursoModel.findById(id);
    if (!c)
        return null;
    return {
        id: c._id.toString(),
        titulo: c.titulo,
        descripcion: c.descripcion,
        publicado: c.publicado,
        creadoEn: c.creadoEn,
        creadoDesdeId: c.creadoDesdeId,
    };
}
async function crearCurso(params) {
    const c = new curso_model_1.CursoModel({
        titulo: params.titulo,
        descripcion: params.descripcion ?? null,
        publicado: params.publicado ?? false,
        creadoDesdeId: params.creadoDesdeId ?? null,
    });
    await c.save();
    return {
        id: c._id.toString(),
        titulo: c.titulo,
        descripcion: c.descripcion,
        publicado: c.publicado,
        creadoEn: c.creadoEn,
        creadoDesdeId: c.creadoDesdeId,
    };
}
async function actualizarCurso(params) {
    const updates = {};
    if (params.titulo !== undefined)
        updates.titulo = params.titulo;
    if (params.descripcion !== undefined)
        updates.descripcion = params.descripcion;
    if (params.publicado !== undefined)
        updates.publicado = params.publicado;
    if (Object.keys(updates).length === 0)
        return null;
    const c = await curso_model_1.CursoModel.findByIdAndUpdate(params.id, updates, { new: true });
    if (!c)
        return null;
    return {
        id: c._id.toString(),
        titulo: c.titulo,
        descripcion: c.descripcion,
        publicado: c.publicado,
        creadoEn: c.creadoEn,
        creadoDesdeId: c.creadoDesdeId,
    };
}
async function eliminarCurso(id) {
    const result = await curso_model_1.CursoModel.findByIdAndDelete(id);
    return result !== null;
}
async function listarTopicosPorCurso(idCurso) {
    const topicos = await topico_model_1.TopicoModel.find({ idCurso }).sort({ orden: 1, creadoEn: 1 });
    return topicos.map(t => ({
        id: t._id.toString(),
        idCurso: t.idCurso.toString(),
        titulo: t.titulo,
        contenido: t.contenido,
        orden: t.orden,
        creadoEn: t.creadoEn,
    }));
}
async function buscarCursoConTopicos(idCurso) {
    const curso = await buscarCursoPorId(idCurso);
    if (!curso)
        return null;
    const topicos = await listarTopicosPorCurso(idCurso);
    curso.topicos = topicos;
    return curso;
}
//# sourceMappingURL=cursos.repo.js.map