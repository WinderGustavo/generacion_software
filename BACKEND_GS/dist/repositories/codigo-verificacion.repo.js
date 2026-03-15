"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CodigoVerificacionRepository = void 0;
// src/repositories/codigo-verificacion.repo.ts
const codigo_verificacion_model_1 = require("../models/codigo-verificacion.model");
class CodigoVerificacionRepository {
    async crear(datos) {
        const cod = new codigo_verificacion_model_1.CodigoVerificacionModel({
            correo: datos.usuario_id, // we map usuario_id to 'correo' based on existing model or adapt it
            codigo: datos.codigo,
            expira_en: datos.expiracion,
            tipo: datos.tipo,
        });
        await cod.save();
        return cod;
    }
    async buscarPorCodigo(codigo, tipo) {
        const cod = await codigo_verificacion_model_1.CodigoVerificacionModel.findOne({
            codigo,
            tipo,
            usado: false,
            expira_en: { $gt: new Date() }
        });
        return cod;
    }
    async marcarComoUtilizado(id) {
        await codigo_verificacion_model_1.CodigoVerificacionModel.findByIdAndUpdate(id, { usado: true });
    }
    async eliminarCodigosExpirados() {
        await codigo_verificacion_model_1.CodigoVerificacionModel.deleteMany({ expira_en: { $lt: new Date() } });
    }
}
exports.CodigoVerificacionRepository = CodigoVerificacionRepository;
//# sourceMappingURL=codigo-verificacion.repo.js.map