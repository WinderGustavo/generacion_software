
import { motion } from "framer-motion";
import { 
  Users, 
  Activity, 
  CheckCircle2, 
  Clock, 
  TrendingUp, 
  Settings, 
  Search,
  Filter,
  BarChart3
} from "lucide-react";
import { useState } from "react";
import { CiMail } from "react-icons/ci";

import userdefect from "../../assets/userdefect.png";
import { useAuth } from "../../context/auth-context";

// Tipos Mockeados para la vista previa
type EstudianteActivo = {
  id: string;
  nombre: string;
  progreso: number;
  estado: "Excelente" | "En Riesgo" | "Normal";
  ultimaConexion: string;
};

export default function PanelDocenteEjecutor() {
  const { usuario } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");

  if (!usuario) return null;
  const { rol, nombre, correo } = usuario;

  // Datos Mockeados
  const kpis = [
    { label: "Estudiantes Activos", value: "124", icon: Users, color: "text-blue-600", bg: "bg-blue-100", trend: "+12%" },
    { label: "Tasa de Finalización", value: "68%", icon: Activity, color: "text-emerald-600", bg: "bg-emerald-100", trend: "+5%" },
    { label: "Tareas Pendientes", value: "15", icon: Clock, color: "text-amber-600", bg: "bg-amber-100", trend: "-3" },
    { label: "Promedio General", value: "85/100", icon: TrendingUp, color: "text-purple-600", bg: "bg-purple-100", trend: "Estable" },
  ];

  const estudiantesRecientes: EstudianteActivo[] = [
    { id: "1", nombre: "Ana Martínez", progreso: 92, estado: "Excelente", ultimaConexion: "Hace 2 horas" },
    { id: "2", nombre: "Carlos Rodríguez", progreso: 45, estado: "En Riesgo", ultimaConexion: "Hace 3 días" },
    { id: "3", nombre: "Elena Gómez", progreso: 78, estado: "Normal", ultimaConexion: "Ayer" },
    { id: "4", nombre: "Miguel Torres", progreso: 15, estado: "En Riesgo", ultimaConexion: "Hace 1 semana" },
  ];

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
             Monitor de Ejecución <BarChart3 className="text-emerald-500 w-7 h-7" />
          </h1>
          <p className="text-slate-500 mt-2">Bienvenido, profesor <span className="text-[#7E3132] font-semibold">{nombre.split(' ')[0]}</span>. Panel de seguimiento y métricas.</p>
        </div>
      </motion.div>

      <div className="w-full max-w-7xl flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Columna Izquierda: Perfil y Filtros */}
        <div className="w-full lg:w-80 flex flex-col gap-6">
          
          {/* Tarjeta Perfil Docente */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 flex flex-col items-center relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-r from-emerald-700 to-emerald-900 opacity-90 rounded-t-3xl"></div>
            
            <div className="z-10 bg-white p-2 rounded-full shadow-md mt-6 mb-4">
              <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-slate-100 bg-slate-50">
                <img src={userdefect} alt="usuario" className="object-cover w-full h-full" />
              </div>
            </div>
            
            <div className="text-center w-full">
              <span className="bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-2 inline-block">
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

          {/* Quick Actions / Filters */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6"
          >
            <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Filter className="w-5 h-5 text-emerald-600" /> Filtros Rápidos
            </h3>
            
            <div className="space-y-3">
              <button className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium bg-emerald-50 text-emerald-700 border border-emerald-100 transition-colors">
                Todos los Estudiantes
              </button>
              <button className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium bg-slate-50 text-slate-600 hover:bg-slate-100 transition-colors">
                Solo Estudiantes en Riesgo
              </button>
              <button className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium bg-slate-50 text-slate-600 hover:bg-slate-100 transition-colors">
                Evaluaciones Pendientes
              </button>
            </div>
          </motion.div>
        </div>

        {/* Columna Derecha: KPIs y Tabla */}
        <div className="flex-1 flex flex-col gap-8 w-full">
          
          {/* Grid de KPIs */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4"
          >
             {kpis.map((kpi, idx) => (
                <div key={idx} className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 hover:shadow-md transition-all flex flex-col relative overflow-hidden group">
                  <div className={`absolute -right-6 -top-6 w-24 h-24 ${kpi.bg} rounded-full group-hover:scale-150 transition-transform duration-500 opacity-50`}></div>
                  
                  <div className="flex justify-between items-start relative z-10 mb-4">
                    <div className={`${kpi.bg} ${kpi.color} p-3 rounded-2xl shadow-sm`}>
                      <kpi.icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded-full">
                      {kpi.trend}
                    </span>
                  </div>
                  
                  <div className="relative z-10">
                    <h4 className="text-3xl font-black text-slate-800 tracking-tight">{kpi.value}</h4>
                    <p className="text-sm font-medium text-slate-500 mt-1">{kpi.label}</p>
                  </div>
                </div>
             ))}
          </motion.div>

          {/* Tabla de Monitorización */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden flex-1 flex flex-col"
          >
            <div className="px-8 py-6 border-b border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between bg-slate-50/30 gap-4">
              <div className="flex items-center gap-3">
                <div className="bg-emerald-100 p-2 text-emerald-600 rounded-xl">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-lg">Estado de Estudiantes</h3>
                  <p className="text-xs text-slate-500">Vista de monitoreo global (Mock)</p>
                </div>
              </div>
              
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Buscar estudiante..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all font-medium"
                />
              </div>
            </div>

            <div className="p-0 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-xs uppercase tracking-wider text-slate-500 font-semibold">
                    <th className="px-8 py-4">Estudiante</th>
                    <th className="px-8 py-4">Progreso General</th>
                    <th className="px-8 py-4">Estado</th>
                    <th className="px-8 py-4">Última Conexión</th>
                    <th className="px-8 py-4 text-right">Acción</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {estudiantesRecientes.filter(s => s.nombre.toLowerCase().includes(searchTerm.toLowerCase())).map((est) => (
                    <tr key={est.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">
                            {est.nombre.charAt(0)}
                          </div>
                          <span className="font-medium text-slate-800">{est.nombre}</span>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-bold text-slate-700 w-9">{est.progreso}%</span>
                          <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full ${
                                est.progreso < 30 ? 'bg-red-500' : est.progreso < 70 ? 'bg-amber-500' : 'bg-emerald-500'
                              }`} 
                              style={{ width: `${est.progreso}%` }}
                            ></div>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                           est.estado === 'Excelente' ? 'bg-emerald-100 text-emerald-700' : 
                           est.estado === 'En Riesgo' ? 'bg-red-100 text-red-700' : 
                           'bg-slate-100 text-slate-700'
                        }`}>
                          {est.estado}
                        </span>
                      </td>
                      <td className="px-8 py-5 text-sm text-slate-500">
                        {est.ultimaConexion}
                      </td>
                      <td className="px-8 py-5 text-right">
                        <button className="text-sm font-semibold text-emerald-600 hover:text-emerald-800 transition-colors opacity-0 group-hover:opacity-100">
                          Ver Detalle
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {estudiantesRecientes.filter(s => s.nombre.toLowerCase().includes(searchTerm.toLowerCase())).length === 0 && (
                <div className="text-center py-12 text-slate-500">
                  No se encontraron estudiantes asociados a tu búsqueda.
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}