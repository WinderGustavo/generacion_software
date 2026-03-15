import { ICodigoVerificacion } from "../models/codigo-verificacion.model";
export type CrearCodigoVerificacionDTO = {
    usuario_id: string;
    codigo: string;
    tipo: string;
    expiracion: Date;
};
export declare class CodigoVerificacionRepository {
    crear(datos: CrearCodigoVerificacionDTO): Promise<ICodigoVerificacion>;
    buscarPorCodigo(codigo: string, tipo: string): Promise<ICodigoVerificacion | null>;
    marcarComoUtilizado(id: string): Promise<void>;
    eliminarCodigosExpirados(): Promise<void>;
}
//# sourceMappingURL=codigo-verificacion.repo.d.ts.map