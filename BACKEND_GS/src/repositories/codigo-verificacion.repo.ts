// src/repositories/codigo-verificacion.repo.ts
import { CodigoVerificacionModel, ICodigoVerificacion } from "../models/codigo-verificacion.model";

export type CrearCodigoVerificacionDTO = {
  usuario_id: string; // Used to be number, now string for ObjectId
  codigo: string;
  tipo: string;
  expiracion: Date;
};

export class CodigoVerificacionRepository {
  async crear(datos: CrearCodigoVerificacionDTO): Promise<ICodigoVerificacion> {
    const cod = new CodigoVerificacionModel({
      correo: datos.usuario_id, // we map usuario_id to 'correo' based on existing model or adapt it
      codigo: datos.codigo,
      expira_en: datos.expiracion,
      tipo: datos.tipo,
    });
    await cod.save();
    return cod;
  }

  async buscarPorCodigo(codigo: string, tipo: string): Promise<ICodigoVerificacion | null> {
    const cod = await CodigoVerificacionModel.findOne({
      codigo,
      tipo,
      usado: false,
      expira_en: { $gt: new Date() }
    });
    return cod;
  }

  async marcarComoUtilizado(id: string): Promise<void> { // ID is now string
    await CodigoVerificacionModel.findByIdAndUpdate(id, { usado: true });
  }

  async eliminarCodigosExpirados(): Promise<void> {
    await CodigoVerificacionModel.deleteMany({ expira_en: { $lt: new Date() } });
  }
}