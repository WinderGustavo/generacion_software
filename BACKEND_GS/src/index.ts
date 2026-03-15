import dotenv from "dotenv";
dotenv.config();

import app from "./app";
import { connectDB } from "./infrastructure/db";

const PUERTO = process.env.PUERTO || 3000;

connectDB().then(() => {
  app.listen(PUERTO, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PUERTO}/api/v1/autenticacion/login`);
  });
});
