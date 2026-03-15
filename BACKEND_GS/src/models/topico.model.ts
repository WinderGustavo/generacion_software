import mongoose, { Schema, Document } from "mongoose";

export interface ITopico extends Document {
  idCurso: mongoose.Types.ObjectId;
  titulo: string;
  contenido?: Record<string, unknown> | null;
  orden: number;
  creadoEn: Date;
}

const TopicoSchema: Schema = new Schema({
  idCurso: { type: Schema.Types.ObjectId, ref: "Curso", required: true },
  titulo: { type: String, required: true },
  contenido: { type: Schema.Types.Mixed, default: null }, // Mongoose handles Record<string, unknown> with Mixed
  orden: { type: Number, default: 0 },
  creadoEn: { type: Date, default: Date.now }
});

export const TopicoModel = mongoose.model<ITopico>("Topico", TopicoSchema);
