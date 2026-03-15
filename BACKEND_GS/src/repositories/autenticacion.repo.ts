// src/repositories/autenticacion.repo.ts
import bcrypt from "bcryptjs";
import { UsuarioModel } from "../models/usuario.model";

export type UsuarioFila = {
  id_usuario: string; // Changed to string
  nombre_completo: string;
  correo: string;
  rol: "estudiante" | "docente" | "administrador" | "editor" | "ejecutor";
  activo: boolean;
  verificado: boolean;
  contrasena_hash: string;
};

export type UsuarioPublico = Pick<
  UsuarioFila,
  "id_usuario" | "nombre_completo" | "correo" | "rol" | "activo" | "verificado"
>;

export async function verificarUsuario(
  correo: string,
  contrasena_plana: string
): Promise<UsuarioPublico | null> {
  const user = await UsuarioModel.findOne({ correo });
  if (!user) return null;

  const coincide = await bcrypt.compare(contrasena_plana, user.contrasena_hash);
  if (!coincide) return null;

  return {
    id_usuario: user._id.toString(),
    nombre_completo: user.nombre,
    correo: user.correo,
    rol: user.rol as any,
    activo: user.activo,
    verificado: (user as any).verificado ?? true, // Mongoose schema can be updated if verificado is needed
  };
}

export async function obtenerUsuarioPorId(
  id_usuario: string
): Promise<UsuarioPublico | null> {
  const user = await UsuarioModel.findById(id_usuario);
  if (!user) return null;

  return {
    id_usuario: user._id.toString(),
    nombre_completo: user.nombre,
    correo: user.correo,
    rol: user.rol as any,
    activo: user.activo,
    verificado: (user as any).verificado ?? true,
  };
}

export async function marcarUsuarioComoVerificado(
  id_usuario: string
): Promise<void> {
  await UsuarioModel.findByIdAndUpdate(id_usuario, { verificado: true });
}
