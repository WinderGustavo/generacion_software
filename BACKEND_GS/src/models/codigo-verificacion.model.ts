import mongoose, { Schema, Document } from "mongoose";

export interface ICodigoVerificacion extends Document {
  correo: string;
  codigo: string;
  expira_en: Date;
  usado: boolean;
  creadoEn: Date;
}

const CodigoVerificacionSchema: Schema = new Schema({
  correo: { type: String, required: true },
  codigo: { type: String, required: true },
  expira_en: { type: Date, required: true },
  usado: { type: Boolean, default: false },
  creadoEn: { type: Date, default: Date.now }
});

export const CodigoVerificacionModel = mongoose.model<ICodigoVerificacion>(
  "CodigoVerificacion",
  CodigoVerificacionSchema
);