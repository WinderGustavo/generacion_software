// src/repositories/usuarios.repo.ts
import { UsuarioModel, IUsuario, Rol } from "../models/usuario.model";

export type Usuario = { 
  id: string; 
  nombre: string; 
  correo: string; 
  rol: Rol; 
  activo?: boolean;
};

export async function buscarPorCorreo(correo: string): Promise<(Usuario & { contrasena_hash?: string }) | null> {
  const user = await UsuarioModel.findOne({ correo });
  if (!user) return null;
  return {
    id: user._id.toString(),
    nombre: user.nombre,
    correo: user.correo,
    rol: user.rol as Rol,
    activo: user.activo,
    contrasena_hash: user.contrasena_hash,
  };
}

export async function crearUsuario(params: {
  nombre: string;
  correo: string;
  contrasenaHash: string;
  rol: Rol;
}): Promise<Usuario> {
  const newUser = new UsuarioModel({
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
    rol: newUser.rol as Rol,
    activo: newUser.activo,
  };
}

export async function listarUsuarios(): Promise<Usuario[]> {
  const users = await UsuarioModel.find().sort({ nombre: 1 });
  return users.map(user => ({
    id: user._id.toString(),
    nombre: user.nombre,
    correo: user.correo,
    rol: user.rol as Rol,
    activo: user.activo,
  }));
}

export async function actualizarUsuario(params: {
  id: string;
  nombre?: string;
  correo?: string;
  rol?: Rol;
  activo?: boolean;
}): Promise<Usuario | null> {
  const updates: Partial<IUsuario> = {};
  if (params.nombre !== undefined) updates.nombre = params.nombre;
  if (params.correo !== undefined) updates.correo = params.correo;
  if (params.rol !== undefined) updates.rol = params.rol;
  if (params.activo !== undefined) updates.activo = params.activo;

  if (Object.keys(updates).length === 0) return null;

  const updatedUser = await UsuarioModel.findByIdAndUpdate(
    params.id,
    { $set: updates },
    { new: true }
  );

  if (!updatedUser) return null;

  return {
    id: updatedUser._id.toString(),
    nombre: updatedUser.nombre,
    correo: updatedUser.correo,
    rol: updatedUser.rol as Rol,
    activo: updatedUser.activo,
  };
}
