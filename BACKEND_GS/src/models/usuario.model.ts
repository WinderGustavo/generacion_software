import mongoose, { Schema, Document } from "mongoose";

export type Rol = "editor" | "ejecutor" | "estudiante" | "administrador";

export interface IUsuario extends Document {
  nombre: string;
  correo: string;
  contrasena_hash: string;
  rol: Rol;
  activo: boolean;
}

const UsuarioSchema: Schema = new Schema({
  nombre: { type: String, required: true },
  correo: { type: String, required: true, unique: true },
  contrasena_hash: { type: String, required: true },
  rol: { 
    type: String, 
    enum: ["editor", "ejecutor", "estudiante", "administrador"], 
    required: true 
  },
  activo: { type: Boolean, default: true }
});

export const UsuarioModel = mongoose.model<IUsuario>("Usuario", UsuarioSchema);
