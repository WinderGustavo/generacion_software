import mongoose, { Document } from "mongoose";
export interface ICodigoVerificacion extends Document {
    correo: string;
    codigo: string;
    expira_en: Date;
    usado: boolean;
    creadoEn: Date;
}
export declare const CodigoVerificacionModel: mongoose.Model<ICodigoVerificacion, {}, {}, {}, mongoose.Document<unknown, {}, ICodigoVerificacion, {}, mongoose.DefaultSchemaOptions> & ICodigoVerificacion & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, ICodigoVerificacion>;
//# sourceMappingURL=codigo-verificacion.model.d.ts.map