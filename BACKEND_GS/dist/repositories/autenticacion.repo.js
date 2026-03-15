"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verificarUsuario = verificarUsuario;
exports.obtenerUsuarioPorId = obtenerUsuarioPorId;
exports.marcarUsuarioComoVerificado = marcarUsuarioComoVerificado;
// src/repositories/autenticacion.repo.ts
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const usuario_model_1 = require("../models/usuario.model");
async function verificarUsuario(correo, contrasena_plana) {
    const user = await usuario_model_1.UsuarioModel.findOne({ correo });
    if (!user)
        return null;
    const coincide = await bcryptjs_1.default.compare(contrasena_plana, user.contrasena_hash);
    if (!coincide)
        return null;
    return {
        id_usuario: user._id.toString(),
        nombre_completo: user.nombre,
        correo: user.correo,
        rol: user.rol,
        activo: user.activo,
        verificado: user.verificado ?? true, // Mongoose schema can be updated if verificado is needed
    };
}
async function obtenerUsuarioPorId(id_usuario) {
    const user = await usuario_model_1.UsuarioModel.findById(id_usuario);
    if (!user)
        return null;
    return {
        id_usuario: user._id.toString(),
        nombre_completo: user.nombre,
        correo: user.correo,
        rol: user.rol,
        activo: user.activo,
        verificado: user.verificado ?? true,
    };
}
async function marcarUsuarioComoVerificado(id_usuario) {
    await usuario_model_1.UsuarioModel.findByIdAndUpdate(id_usuario, { verificado: true });
}
//# sourceMappingURL=autenticacion.repo.js.map