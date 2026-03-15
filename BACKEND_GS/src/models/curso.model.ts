import mongoose, { Schema, Document } from "mongoose";

export interface ICurso extends Document {
  titulo: string;
  descripcion?: string | null;
  publicado: boolean;
  creadoEn: Date;
  creadoDesdeId?: string | null;
}

const CursoSchema: Schema = new Schema({
  titulo: { type: String, required: true },
  descripcion: { type: String, default: null },
  publicado: { type: Boolean, default: false },
  creadoEn: { type: Date, default: Date.now },
  creadoDesdeId: { type: String, default: null } // Optional ref to another course or entity if desired
});

export const CursoModel = mongoose.model<ICurso>("Curso", CursoSchema);
