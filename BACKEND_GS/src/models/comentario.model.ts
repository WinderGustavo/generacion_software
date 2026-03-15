import mongoose, { Schema, Document } from "mongoose";

export interface IRespuesta {
  idUsuario: mongoose.Types.ObjectId;
  texto: string;
  creadoEn: Date;
}

export interface IComentario extends Document {
  idTopico: mongoose.Types.ObjectId;
  idUsuario: mongoose.Types.ObjectId;
  texto: string;
  respuestas: IRespuesta[];
  creadoEn: Date;
}

const RespuestaSchema: Schema = new Schema({
  idUsuario: { type: Schema.Types.ObjectId, ref: "Usuario", required: true },
  texto: { type: String, required: true },
  creadoEn: { type: Date, default: Date.now }
});

const ComentarioSchema: Schema = new Schema({
  idTopico: { type: Schema.Types.ObjectId, ref: "Topico", required: true },
  idUsuario: { type: Schema.Types.ObjectId, ref: "Usuario", required: true },
  texto: { type: String, required: true },
  respuestas: { type: [RespuestaSchema], default: [] },
  creadoEn: { type: Date, default: Date.now }
});

export const ComentarioModel = mongoose.model<IComentario>("Comentario", ComentarioSchema);
