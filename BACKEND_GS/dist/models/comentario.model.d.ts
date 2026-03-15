import mongoose, { Document } from "mongoose";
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
export declare const ComentarioModel: mongoose.Model<IComentario, {}, {}, {}, mongoose.Document<unknown, {}, IComentario, {}, mongoose.DefaultSchemaOptions> & IComentario & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IComentario>;
//# sourceMappingURL=comentario.model.d.ts.map