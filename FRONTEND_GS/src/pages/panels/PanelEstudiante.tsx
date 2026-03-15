import { motion } from "framer-motion";
import { BookOpen, Trophy, Clock, Star, Flame, GraduationCap, PlayCircle, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { useAuth } from "../../context/auth-context";
import api from "../../services/api";
import type { Curso } from "../../types/Curso";

export default function PanelEstudiante() {
  const { usuario } = useAuth();
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCursos = async () => {
      try {
        const response = await api.get("/api/v1/cursos");
        if (response.data.ok) {
          // Filtrar por publicados si aplica, o mostrarlos todos si es estudiante
          const cursosPublicados = response.data.cursos.filter((c: Curso) => c.publicado);
          setCursos(cursosPublicados.length > 0 ? cursosPublicados : response.data.cursos);
        } else {
          setError(response.data.mensaje || "Error al obtener cursos");
        }
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message || "Error de conexión");
        } else {
          setError("Error de conexión desconocido");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchCursos();
  }, []);

  if (!usuario) return null;

  const stats = [
    { title: "Cursos Activos", value: cursos.length > 0 ? "1" : "0", icon: PlayCircle, color: "text-blue-600", bg: "bg-blue-100" },
    { title: "Horas de Estudio", value: "12.5h", icon: Clock, color: "text-green-600", bg: "bg-green-100" },
    { title: "Racha de Días", value: "3🔥", icon: Flame, color: "text-orange-600", bg: "bg-orange-100" },
    { title: "Puntos Exp.", value: "850", icon: Star, color: "text-purple-600", bg: "bg-purple-100" }
  ];

  const logros = [
    { title: "Primer Paso", desc: "Completaste tu primer módulo", icon: GraduationCap, active: true },
    { title: "Ratón de Biblioteca", desc: "10 horas de estudio acumuladas", icon: BookOpen, active: true },
    { title: "Imparable", desc: "Estudiaste 7 días seguidos", icon: Trophy, active: false },
  ];

  return (
    <div className="min-h-full bg-[#f8fafc] text-slate-800 p-8">
      {/* Header Animado */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
            Hola, <span className="text-[#7E3132] capitalize">{usuario.nombre.split(' ')[0]}</span> 👋
          </h1>
          <p className="text-slate-500 mt-2">Bienvenido de vuelta a tu Panel de Estudiante. ¡Sigue aprendiendo!</p>
        </div>
      </motion.div>

      {/* Grid de Estadísticas Rápidas (Mock) */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
      >
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -5 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex items-center space-x-4 transition-all hover:shadow-md"
          >
            <div className={`p-4 rounded-xl ${stat.bg}`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">{stat.title}</p>
              <h3 className="text-2xl font-bold text-slate-800">{stat.value}</h3>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sección de Cursos a Cursar */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center space-x-3 mb-6">
            <BookOpen className="w-7 h-7 text-[#7E3132]" />
            <h2 className="text-2xl font-bold text-slate-800">Clases a Cursar</h2>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center p-12 bg-white rounded-2xl border border-slate-100 shadow-sm">
              <Loader2 className="w-10 h-10 text-[#7E3132] animate-spin mb-4" />
              <p className="text-slate-500 font-medium">Buscando tus clases...</p>
            </div>
          ) : error ? (
            <div className="bg-red-50 text-red-600 p-6 rounded-2xl border border-red-100 flex items-center justify-center">
              <p className="font-medium text-center">{error}</p>
            </div>
          ) : cursos.length === 0 ? (
            <div className="bg-white p-12 rounded-2xl border border-slate-100 text-center shadow-sm">
              <GraduationCap className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-slate-700 mb-2">Aún no hay cursos</h3>
              <p className="text-slate-500">Actualmente no existen cursos disponibles matriculados para ti.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {cursos.map((c, i) => (
                <motion.div 
                  key={c.id || i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.02 }}
                  transition={{ delay: i * 0.1, duration: 0.3 }}
                >
                  <Link to={`/curso/${c.id}`} className="block h-full">
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:border-[#7E3132] transition-colors h-full flex flex-col cursor-pointer group">
                      <div className="w-full h-32 bg-slate-100 rounded-xl mb-4 overflow-hidden flex items-center justify-center relative">
                        {/* Placeholder image for courses */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-[#7E3132]/10 to-slate-200/50" />
                        <PlayCircle className="w-12 h-12 text-[#7E3132]/40 group-hover:text-[#7E3132]/80 transition-colors z-10" />
                      </div>
                      <h3 className="font-bold text-lg text-slate-800 mb-2 line-clamp-2 leading-tight">
                        {c.titulo}
                      </h3>
                      <p className="text-sm text-slate-500 mb-4 line-clamp-2 flex-grow">
                        {c.descripcion || "Curso sin descripción definida."}
                      </p>
                      
                      {/* Fake Progress Bar */}
                      <div className="mt-auto">
                        <div className="flex justify-between text-xs font-semibold text-slate-500 mb-2">
                          <span>Progreso</span>
                          <span className="text-[#7E3132]">0%</span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2">
                          <div className="bg-[#7E3132] h-2 rounded-full" style={{ width: "0%" }}></div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Sección de Logros (Mocked) */}
        <div className="space-y-6">
          <div className="flex items-center space-x-3 mb-6">
            <Trophy className="w-7 h-7 text-yellow-500" />
            <h2 className="text-2xl font-bold text-slate-800">Mis Logros</h2>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm flex flex-col gap-4">
            {logros.map((logro, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + (i * 0.1) }}
                className={`flex items-start space-x-4 p-4 rounded-xl border ${logro.active ? 'bg-orange-50/50 border-orange-100' : 'bg-slate-50 border-slate-100 opacity-60 grayscale'}`}
              >
                <div className={`p-3 rounded-full ${logro.active ? 'bg-orange-100 text-orange-500' : 'bg-slate-200 text-slate-400'}`}>
                  <logro.icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-800">{logro.title}</h4>
                  <p className="text-xs text-slate-500 mt-1">{logro.desc}</p>
                </div>
              </motion.div>
            ))}
            
            <button className="mt-2 text-sm text-[#7E3132] font-semibold hover:underline bg-red-50/50 py-3 rounded-xl transition-colors">
              Ver todos los trofeos
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
