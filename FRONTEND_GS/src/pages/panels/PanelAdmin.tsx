import { motion } from "framer-motion";
import { Shield, Users, BookOpen, Settings, MonitorPlay } from "lucide-react";
import { CiMail } from "react-icons/ci";
import { FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

import userdefect from "../../assets/userdefect.png";
import { useAuth } from "../../context/auth-context";

export default function PanelAdmin() {
  const navigate = useNavigate();
  const { usuario } = useAuth();

  if (!usuario) return null;
  const { rol, nombre, correo } = usuario;

  const handleClick = () => {
    navigate("/roles");
  };

  const handleClickCurso = () => {
    navigate("/CursoAdmi");
  };

  return (
    <div className="min-h-full bg-[#f8fafc] text-slate-800 p-8 flex flex-col items-center">
      
      {/* Premium Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-7xl mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
             Centro de Control <Shield className="text-indigo-600 w-7 h-7" />
          </h1>
          <p className="text-slate-500 mt-2">Bienvenido, administrador <span className="text-[#7E3132] font-semibold">{nombre.split(' ')[0]}</span>. Panel de gestión global.</p>
        </div>
      </motion.div>

      <div className="w-full max-w-7xl flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Columna Izquierda: Perfil Admin */}
        <div className="w-full lg:w-80 flex flex-col gap-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 flex flex-col items-center relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-r from-indigo-800 to-indigo-950 opacity-90 rounded-t-3xl"></div>
            
            <div className="z-10 bg-white p-2 rounded-full shadow-md mt-6 mb-4">
              <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-slate-100 bg-slate-50">
                <img src={userdefect} alt="usuario" className="object-cover w-full h-full" />
              </div>
            </div>
            
            <div className="text-center w-full">
              <span className="bg-indigo-100 text-indigo-800 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-2 inline-block">
                Rol: {rol}
              </span>
              <h2 className="text-xl font-bold text-slate-800">{nombre}</h2>
              <div className="flex items-center justify-center gap-2 text-slate-500 text-sm mt-2">
                <CiMail className="w-4 h-4" />
                <span>{correo}</span>
              </div>
            </div>

            <button className="mt-6 w-full py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-700 font-medium rounded-xl border border-slate-200 transition-colors flex items-center justify-center gap-2">
               <Settings className="w-4 h-4" /> Configurar Perfil
            </button>
          </motion.div>
        </div>

        {/* Columna Derecha: Gestión y Accesos Directos */}
        <div className="flex-1 flex flex-col gap-8 w-full">

          {/* Gestión de Cursos */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden"
          >
            <div className="px-8 py-6 border-b border-slate-100 flex items-center gap-3 bg-slate-50/30">
              <div className="bg-red-100 p-2 text-[#7E3132] rounded-xl">
                 <MonitorPlay className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-lg">Contenido Global</h3>
                <p className="text-xs text-slate-500">Gestión de cursos activos en la plataforma</p>
              </div>
            </div>

            <div className="p-8">
              <div className="bg-slate-50 rounded-2xl border border-slate-100 p-6 flex flex-col md:flex-row justify-between items-center gap-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full">Activo</span>
                    <h4 className="font-bold text-lg text-slate-800">Curso: Introducción a la Programación</h4>
                  </div>
                  <p className="text-sm text-slate-500">
                    Módulo base para estudiantes nuevos. Pendiente de asignación de docentes ejecutores.
                  </p>
                </div>
                
                <div className="flex flex-col sm:flex-row shrink-0 gap-3">
                   <button 
                     onClick={handleClickCurso}
                     className="px-5 py-2.5 bg-[#7E3132]/5 text-[#7E3132] font-semibold rounded-xl border border-[#7E3132]/20 hover:bg-[#7E3132]/10 transition-colors flex items-center justify-center gap-2"
                   >
                     Ver Curso <FaArrowRight className="w-4 h-4" />
                   </button>
                   <button className="px-5 py-2.5 bg-[#7E3132] text-white font-semibold rounded-xl border border-[#7E3132] hover:bg-[#6c2b2c] transition-colors shadow-sm">
                     Capturar Curso
                   </button>
                </div>
              </div>

              <div className="mt-4 flex justify-end">
                <button className="text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors inline-flex items-center gap-1">
                  Ver Historial de Cursos <FaArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Grid de Configuración de Entidades */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {/* Tarjeta de Roles */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8 hover:shadow-md hover:border-indigo-200 transition-all group flex flex-col h-full relative overflow-hidden">
               <div className="absolute -right-6 -top-6 w-32 h-32 bg-indigo-50 rounded-full group-hover:scale-150 transition-transform duration-500 opacity-50"></div>
               
               <div className="bg-indigo-100 text-indigo-600 p-4 rounded-2xl w-fit shadow-sm mb-6 relative z-10">
                 <Users className="w-7 h-7" />
               </div>
               
               <div className="relative z-10 flex-1">
                 <h3 className="font-bold text-xl text-slate-800 mb-2">Roles de Usuario</h3>
                 <ul className="text-sm text-slate-500 space-y-2 mb-8">
                   <li className="flex items-center gap-2">
                     <div className="w-1.5 h-1.5 rounded-full bg-indigo-400"></div> Ver datos de todos los usuarios
                   </li>
                   <li className="flex items-center gap-2">
                     <div className="w-1.5 h-1.5 rounded-full bg-indigo-400"></div> Asignar roles (Editor / Ejecutor)
                   </li>
                 </ul>
               </div>

               <button 
                 onClick={handleClick}
                 className="relative z-10 w-full py-3 bg-indigo-50 text-indigo-700 font-bold rounded-xl hover:bg-indigo-100 transition-colors flex items-center justify-center gap-2"
               >
                 Gestionar Roles <FaArrowRight className="w-4 h-4" />
               </button>
            </div>

            {/* Tarjeta de Grupos */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8 hover:shadow-md hover:border-amber-200 transition-all group flex flex-col h-full relative overflow-hidden">
               <div className="absolute -right-6 -top-6 w-32 h-32 bg-amber-50 rounded-full group-hover:scale-150 transition-transform duration-500 opacity-50"></div>
               
               <div className="bg-amber-100 text-amber-600 p-4 rounded-2xl w-fit shadow-sm mb-6 relative z-10">
                 <BookOpen className="w-7 h-7" />
               </div>
               
               <div className="relative z-10 flex-1">
                 <h3 className="font-bold text-xl text-slate-800 mb-2">Grupos Académicos</h3>
                 <ul className="text-sm text-slate-500 space-y-2 mb-8">
                   <li className="flex items-center gap-2">
                     <div className="w-1.5 h-1.5 rounded-full bg-amber-400"></div> Asignar grupos a docentes
                   </li>
                   <li className="flex items-center gap-2">
                     <div className="w-1.5 h-1.5 rounded-full bg-amber-400"></div> Monitorear matrículas globales
                   </li>
                 </ul>
               </div>

               <button 
                 className="relative z-10 w-full py-3 bg-amber-50 text-amber-700 font-bold rounded-xl hover:bg-amber-100 transition-colors flex items-center justify-center gap-2"
               >
                 Gestionar Grupos <FaArrowRight className="w-4 h-4" />
               </button>
            </div>
          </motion.div>
          
        </div>
      </div>
    </div>
  );
}