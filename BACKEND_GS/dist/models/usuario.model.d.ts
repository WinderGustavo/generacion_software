import mongoose, { Document } from "mongoose";
export type Rol = "editor" | "ejecutor" | "estudiante" | "administrador";
export interface IUsuario extends Document {
    nombre: string;
    correo: string;
    contrasena_hash: string;
    rol: Rol;
    activo: boolean;
}
export declare const UsuarioModel: mongoose.Model<IUsuario, {}, {}, {}, mongoose.Document<unknown, {}, IUsuario, {}, mongoose.DefaultSchemaOptions> & IUsuario & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IUsuario>;
//# sourceMappingURL=usuario.model.d.ts.map