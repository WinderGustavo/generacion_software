import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import { UsuarioModel, Rol } from "../models/usuario.model";

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/tu_base_de_datos";

const seedUsers = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("🟢 Conectado a MongoDB para poblar base de datos.");

    const passwordPlain = "123456";
    const saltRounds = 10;
    const contrasena_hash = await bcrypt.hash(passwordPlain, saltRounds);

    const accountsToCreate = [
      {
        nombre: "Super Administrador",
        correo: "admin@ejemplo.com",
        contrasena_hash,
        rol: "administrador" as Rol,
        activo: true
      },
      {
        nombre: "Docente Editor",
        correo: "editor@ejemplo.com",
        contrasena_hash,
        rol: "editor" as Rol,
        activo: true
      },
      {
        nombre: "Docente Ejecutor",
        correo: "ejecutor@ejemplo.com",
        contrasena_hash,
        rol: "ejecutor" as Rol,
        activo: true
      }
    ];

    const emails = accountsToCreate.map(acc => acc.correo);
    await UsuarioModel.deleteMany({ correo: { $in: emails } });
    console.log("🗑️ Cuentas de prueba anteriores eliminadas.");

    await UsuarioModel.insertMany(accountsToCreate);
    console.log("✅ Cuentas de prueba creadas correctamente!");
    console.table(
      accountsToCreate.map(a => ({ Nombre: a.nombre, Correo: a.correo, Rol: a.rol, "Contraseña": passwordPlain }))
    );

    await mongoose.disconnect();
    console.log("🛑 Conexión cerrada.");
    process.exit(0);

  } catch (error) {
    console.error("🔴 Error al poblar usuarios:", error);
    process.exit(1);
  }
};

seedUsers();
