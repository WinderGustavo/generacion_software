"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buscarPorCorreo = buscarPorCorreo;
exports.crearUsuario = crearUsuario;
exports.listarUsuarios = listarUsuarios;
exports.actualizarUsuario = actualizarUsuario;
// src/repositories/usuarios.repo.ts
const usuario_model_1 = require("../models/usuario.model");
async function buscarPorCorreo(correo) {
    const user = await usuario_model_1.UsuarioModel.findOne({ correo });
    if (!user)
        return null;
    return {
        id: user._id.toString(),
        nombre: user.nombre,
        correo: user.correo,
        rol: user.rol,
        activo: user.activo,
        contrasena_hash: user.contrasena_hash,
    };
}
async function crearUsuario(params) {
    const newUser = new usuario_model_1.UsuarioModel({
        nombre: params.nombre,
        correo: params.correo,
        contrasena_hash: params.contrasenaHash,
        rol: params.rol,
        activo: true,
    });
    await newUser.save();
    return {
        id: newUser._id.toString(),
        nombre: newUser.nombre,
        correo: newUser.correo,
        rol: newUser.rol,
        activo: newUser.activo,
    };
}
async function listarUsuarios() {
    const users = await usuario_model_1.UsuarioModel.find().sort({ nombre: 1 });
    return users.map(user => ({
        id: user._id.toString(),
        nombre: user.nombre,
        correo: user.correo,
        rol: user.rol,
        activo: user.activo,
    }));
}
async function actualizarUsuario(params) {
    const updates = {};
    if (params.nombre !== undefined)
        updates.nombre = params.nombre;
    if (params.correo !== undefined)
        updates.correo = params.correo;
    if (params.rol !== undefined)
        updates.rol = params.rol;
    if (params.activo !== undefined)
        updates.activo = params.activo;
    if (Object.keys(updates).length === 0)
        return null;
    const updatedUser = await usuario_model_1.UsuarioModel.findByIdAndUpdate(params.id, { $set: updates }, { new: true });
    if (!updatedUser)
        return null;
    return {
        id: updatedUser._id.toString(),
        nombre: updatedUser.nombre,
        correo: updatedUser.correo,
        rol: updatedUser.rol,
        activo: updatedUser.activo,
    };
}
//# sourceMappingURL=usuarios.repo.js.map