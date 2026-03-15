export type UsuarioFila = {
    id_usuario: string;
    nombre_completo: string;
    correo: string;
    rol: "estudiante" | "docente" | "administrador" | "editor" | "ejecutor";
    activo: boolean;
    verificado: boolean;
    contrasena_hash: string;
};
export type UsuarioPublico = Pick<UsuarioFila, "id_usuario" | "nombre_completo" | "correo" | "rol" | "activo" | "verificado">;
export declare function verificarUsuario(correo: string, contrasena_plana: string): Promise<UsuarioPublico | null>;
export declare function obtenerUsuarioPorId(id_usuario: string): Promise<UsuarioPublico | null>;
export declare function marcarUsuarioComoVerificado(id_usuario: string): Promise<void>;
//# sourceMappingURL=autenticacion.repo.d.ts.map