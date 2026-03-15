import mongoose, { Document } from "mongoose";
export interface ITopico extends Document {
    idCurso: mongoose.Types.ObjectId;
    titulo: string;
    contenido?: Record<string, unknown> | null;
    orden: number;
    creadoEn: Date;
}
export declare const TopicoModel: mongoose.Model<ITopico, {}, {}, {}, mongoose.Document<unknown, {}, ITopico, {}, mongoose.DefaultSchemaOptions> & ITopico & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, ITopico>;
//# sourceMappingURL=topico.model.d.ts.map