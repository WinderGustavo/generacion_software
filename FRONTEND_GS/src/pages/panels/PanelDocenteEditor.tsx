import { motion } from "framer-motion";
import { BookOpen, AlertCircle, PlusCircle, Settings, FileText, Loader2, Sparkles, LayoutDashboard } from "lucide-react";
import { useEffect, useState } from "react";
import { CiMail } from "react-icons/ci";
import { FaEdit } from "react-icons/fa";
import { MdOutlineTopic } from "react-icons/md";
import { TbClipboardHeart, TbClipboardCheck } from "react-icons/tb";
import { Link } from "react-router-dom";

import userdefect from "../../assets/userdefect.png";
import Modal from "../../components/Modal/Modal";
import EditarCursoModal from "../../components/ModalCurso/ModalCurso";
import CrearTopicoModal from "../../components/ModalTopico/ModalTopico";
import { useAuth } from "../../context/auth-context";
import api from "../../services/api";
import { fetchTopicos } from "../../services/topicos";
import type { Curso } from "../../types/Curso";
import type { Topico } from "../../types/Topico";

export default function PanelDocenteEditor() {
  const idCurso = "1"; // Único curso creado por ahora
  const { usuario } = useAuth();

  const [curso, setCurso] = useState<Curso | null>(null);
  const [cursoError, setCursoError] = useState<string | null>(null);
  const [loadingCurso, setLoadingCurso] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false); // advertencia
  const [modalOpen, setModalOpen] = useState(false); // crear tópico
  const [modalCurso, setModalCurso] = useState(false); // editar curso

  const [topicos, setTopicos] = useState<Topico[]>([]);
  const [loadingTopicos, setLoadingTopicos] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const cargarTodo = async () => {
      try {
        setLoadingTopicos(true);
        const data = await fetchTopicos();
        const filtrados = data.filter((t) => t.idCurso === idCurso);
        const ordenados = filtrados.sort((a, b) => a.orden - b.orden);
        setTopicos(ordenados);
      } catch (err: unknown) {
        if (err instanceof Error) setError(err.message);
        else setError("Error desconocido al cargar tópicos.");
      } finally {
        setLoadingTopicos(false);
      }

      try {
        setLoadingCurso(true);
        const res = await api.get(`/api/v1/cursos/${idCurso}`);
        if (res.data.ok) {
          setCurso(res.data.curso);
        } else {
          setCursoError("No se pudo cargar el curso");
        }
      } catch {
        setCursoError("Error al conectar con el servidor para obtener el curso");
      } finally {
        setLoadingCurso(false);
      }
    };
    
    cargarTodo();
  }, [idCurso]);

  if (!usuario) return null;
  const { rol, nombre, correo } = usuario;

  return (
    <div className="min-h-full bg-[#f8fafc] text-slate-800 p-8 flex flex-col items-center">
      
      {/* Premium Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-6xl mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
             Espacio de Trabajo <Sparkles className="text-amber-500 w-7 h-7" />
          </h1>
          <p className="text-slate-500 mt-2">Bienvenido, profesor <span className="text-[#7E3132] font-semibold">{nombre.split(' ')[0]}</span>. Estás en modo edición.</p>
        </div>
      </motion.div>

      <div className="w-full max-w-6xl flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Columna Izquierda: Perfil y Curso */}
        <div className="w-full lg:w-80 flex flex-col gap-6">
          
          {/* Tarjeta Perfil Docente */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 flex flex-col items-center relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-r from-[#7E3132] to-[#9c3f41] opacity-90 rounded-t-3xl"></div>
            
            <div className="z-10 bg-white p-2 rounded-full shadow-md mt-6 mb-4">
              <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-slate-100 bg-slate-50">
                <img src={userdefect} alt="usuario" className="object-cover w-full h-full" />
              </div>
            </div>
            
            <div className="text-center w-full">
              <span className="bg-amber-100 text-amber-700 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-2 inline-block">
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

          {/* Tarjeta Curso Actual */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-3 bg-slate-50/50">
              <div className="bg-[#7E3132]/10 p-2 rounded-lg text-[#7E3132]">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-800 tracking-tight">Curso Asignado</h3>
            </div>
            
            <div className="p-6">
              {loadingCurso ? (
                <div className="flex justify-center py-6">
                  <Loader2 className="w-8 h-8 text-slate-300 animate-spin" />
                </div>
              ) : cursoError ? (
                <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm flex items-start gap-2">
                  <AlertCircle className="w-5 h-5 shrink-0" /> {cursoError}
                </div>
              ) : curso ? (
                <div className="flex flex-col h-full">
                  <h4 className="font-bold text-lg text-[#7E3132] mb-2 leading-tight">{curso.titulo}</h4>
                  <p className="text-sm text-slate-600 mb-6 bg-slate-50 p-4 rounded-xl border border-slate-100">
                    {curso.descripcion || "Este curso no tiene descripción aún."}
                  </p>
                  
                  <button
                    className="mt-auto w-full py-2.5 bg-[#7E3132]/5 hover:bg-[#7E3132]/10 text-[#7E3132] font-semibold rounded-xl border border-[#7E3132]/20 transition-colors flex items-center justify-center gap-2"
                    onClick={() => setModalCurso(true)}
                  >
                    <FaEdit className="w-4 h-4" /> Editar Datos del Curso
                  </button>
                </div>
              ) : (
                <p className="text-sm text-slate-500 italic text-center">Sin asignación.</p>
              )}
            </div>
          </motion.div>
        </div>

        {/* Columna Derecha: Contenido y Acciones */}
        <div className="flex-1 flex flex-col gap-6 w-full">
          
          {/* Grid de Acciones de Creación */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            <button
              onClick={() => setModalOpen(true)}
              className="group bg-white rounded-3xl p-6 shadow-sm border border-slate-200 hover:border-[#7E3132] hover:shadow-md transition-all text-left flex flex-col gap-4 relative overflow-hidden"
            >
              <div className="absolute -right-6 -top-6 w-24 h-24 bg-[#7E3132]/5 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
              <div className="bg-[#7E3132] text-white p-3 rounded-2xl w-fit shadow-sm relative z-10">
                <MdOutlineTopic className="w-6 h-6" />
              </div>
              <div className="relative z-10">
                <h3 className="font-bold text-lg text-slate-800">Nuevo Tópico</h3>
                <p className="text-sm text-slate-500 mt-1">Añade módulos o temas al curso</p>
              </div>
              <div className="absolute bottom-6 right-6 text-slate-300 group-hover:text-[#7E3132] transition-colors">
                <PlusCircle className="w-6 h-6" />
              </div>
            </button>

            <button
              onClick={() => setIsModalOpen(true)}
              className="group bg-white rounded-3xl p-6 shadow-sm border border-slate-200 hover:border-amber-500 hover:shadow-md transition-all text-left flex flex-col gap-4 relative overflow-hidden"
            >
              <div className="absolute -right-6 -top-6 w-24 h-24 bg-amber-500/5 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
              <div className="bg-amber-500 text-white p-3 rounded-2xl w-fit shadow-sm relative z-10">
                <TbClipboardCheck className="w-6 h-6" />
              </div>
              <div className="relative z-10">
                <h3 className="font-bold text-lg text-slate-800">Evaluación</h3>
                <p className="text-sm text-slate-500 mt-1">Crea exámenes teóricos</p>
              </div>
              <div className="absolute bottom-6 right-6 text-slate-300 group-hover:text-amber-500 transition-colors">
                 <PlusCircle className="w-6 h-6" />
              </div>
            </button>

            <button
              onClick={() => setIsModalOpen(true)}
              className="group bg-white rounded-3xl p-6 shadow-sm border border-slate-200 hover:border-purple-600 hover:shadow-md transition-all text-left flex flex-col gap-4 relative overflow-hidden"
            >
              <div className="absolute -right-6 -top-6 w-24 h-24 bg-purple-600/5 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
              <div className="bg-purple-600 text-white p-3 rounded-2xl w-fit shadow-sm relative z-10">
                <TbClipboardHeart className="w-6 h-6" />
              </div>
              <div className="relative z-10">
                <h3 className="font-bold text-lg text-slate-800">Diagnóstico</h3>
                <p className="text-sm text-slate-500 mt-1">Mide el progreso general</p>
              </div>
              <div className="absolute bottom-6 right-6 text-slate-300 group-hover:text-purple-600 transition-colors">
                 <PlusCircle className="w-6 h-6" />
              </div>
            </button>
          </motion.div>

          {/* Lista de Tópicos Animada */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden flex-1"
          >
            <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/30">
              <div className="flex items-center gap-3">
                <div className="bg-slate-200 p-2 rounded-xl text-slate-600">
                  <LayoutDashboard className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-800 text-lg">Estructura del Curso</h3>
              </div>
              <span className="bg-slate-100 text-slate-600 text-xs font-bold px-3 py-1 rounded-full">
                {topicos.length} Tópicos
              </span>
            </div>

            <div className="p-8">
              {loadingTopicos ? (
                <div className="flex flex-col items-center justify-center py-12">
                  <Loader2 className="w-10 h-10 text-slate-300 animate-spin mb-4" />
                  <p className="text-slate-500">Cargando módulos...</p>
                </div>
              ) : error ? (
                <div className="bg-red-50 text-red-600 p-6 rounded-2xl border border-red-100 flex flex-col items-center text-center">
                  <AlertCircle className="w-8 h-8 mb-2" />
                  <p className="font-medium">Ha ocurrido un error</p>
                  <p className="text-sm opacity-80 mt-1">{error}</p>
                </div>
              ) : topicos.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center border-2 border-dashed border-slate-200 rounded-3xl bg-slate-50/50">
                  <FileText className="w-16 h-16 text-slate-300 mb-4" />
                  <h4 className="text-xl font-bold text-slate-700">El curso está vacío</h4>
                  <p className="text-slate-500 max-w-sm mt-2">Usa el botón "Nuevo Tópico" de arriba para comenzar a añadir contenido formativo estructurado.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {topicos.map((t, index) => (
                    <motion.div
                      key={t.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * index }}
                    >
                      <Link
                        to={`/editar-topico/${t.id}`}
                        className="group flex items-center bg-white border border-slate-200 p-4 rounded-2xl hover:border-[#7E3132] hover:shadow-md transition-all"
                      >
                        <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-500 group-hover:bg-[#7E3132] group-hover:text-white flex items-center justify-center font-bold transition-colors shrink-0">
                          {t.orden}
                        </div>
                        <div className="ml-4 flex-1">
                          <h4 className="font-bold text-slate-800 group-hover:text-[#7E3132] transition-colors">{t.titulo}</h4>
                          <p className="text-sm text-slate-500 line-clamp-1 mt-0.5">Click para editar los componentes internos de este tema.</p>
                        </div>
                        <div className="opacity-0 group-hover:opacity-100 text-[#7E3132] transition-opacity px-2">
                          <FaEdit className="w-5 h-5" />
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Modales */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="¡Módulo en Construcción!"
      >
        <p className="text-slate-600">
          La creación de evaluaciones y diagnósticos está actualmente en desarrollo por el equipo técnico. 
          Podrás definir métricas y preguntas en la próxima actualización de la plataforma.
        </p>
      </Modal>

      <CrearTopicoModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onCreated={(nuevoTopico) => setTopicos([...topicos, nuevoTopico])}
        idCurso={idCurso}
      />

      {curso && (
        <EditarCursoModal
          id={idCurso}
          abierto={modalCurso}
          cerrar={() => setModalCurso(false)}
          curso={curso}
          actualizar={(cursoActualizado) => setCurso(cursoActualizado)}
        />
      )}
    </div>
  );
}
