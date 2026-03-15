import mongoose, { Document } from "mongoose";
export interface ICurso extends Document {
    titulo: string;
    descripcion?: string | null;
    publicado: boolean;
    creadoEn: Date;
    creadoDesdeId?: string | null;
}
export declare const CursoModel: mongoose.Model<ICurso, {}, {}, {}, mongoose.Document<unknown, {}, ICurso, {}, mongoose.DefaultSchemaOptions> & ICurso & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, ICurso>;
//# sourceMappingURL=curso.model.d.ts.map