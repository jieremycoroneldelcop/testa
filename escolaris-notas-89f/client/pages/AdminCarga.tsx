import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import { ChevronRight, Plus, Trash2, AlertCircle, CheckCircle } from "lucide-react";

interface CargaAsignada {
  id: number;
  docente: string;
  materia: string;
  grado: string;
  seccion: string;
  estudiantes: number;
}

const DOCENTES = [
  "Juan Pérez",
  "María González",
  "Pedro García",
  "Ana Rodríguez",
  "Roberto Martínez",
];

const MATERIAS = [
  "Matemática",
  "Lenguaje",
  "Ciencias Naturales",
  "Ciencias Sociales",
  "Inglés",
  "Educación Física",
  "Artes",
  "Informática",
];

const GRADOS = ["1ro", "2do", "3ro", "4to", "5to", "6to"];
const SECCIONES = ["A", "B", "C"];

export default function AdminCarga() {
  const [cargas, setCargas] = useState<CargaAsignada[]>([
    {
      id: 1,
      docente: "Juan Pérez",
      materia: "Matemática",
      grado: "3ro",
      seccion: "A",
      estudiantes: 28,
    },
    {
      id: 2,
      docente: "María González",
      materia: "Lenguaje",
      grado: "2do",
      seccion: "B",
      estudiantes: 30,
    },
    {
      id: 3,
      docente: "Pedro García",
      materia: "Ciencias Naturales",
      grado: "4to",
      seccion: "C",
      estudiantes: 25,
    },
    {
      id: 4,
      docente: "Ana Rodríguez",
      materia: "Inglés",
      grado: "5to",
      seccion: "A",
      estudiantes: 27,
    },
    {
      id: 5,
      docente: "Roberto Martínez",
      materia: "Educación Física",
      grado: "1ro",
      seccion: "B",
      estudiantes: 29,
    },
  ]);

  const [docente, setDocente] = useState("");
  const [materia, setMateria] = useState("");
  const [grado, setGrado] = useState("");
  const [seccion, setSeccion] = useState("");
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [filterDocente, setFilterDocente] = useState("");

  const filteredCargas = cargas.filter(
    (carga) =>
      !filterDocente || carga.docente === filterDocente
  );

  const handleAsignar = () => {
    if (!docente || !materia || !grado || !seccion) {
      setMessage({
        type: "error",
        text: "Por favor completa todos los campos",
      });
      setTimeout(() => setMessage(null), 3000);
      return;
    }

    const existe = cargas.some(
      (c) => c.docente === docente && c.grado === grado && c.seccion === seccion
    );

    if (existe) {
      setMessage({
        type: "error",
        text: "Este docente ya tiene una materia asignada para este grado/sección",
      });
      setTimeout(() => setMessage(null), 3000);
      return;
    }

    const nuevaCarga: CargaAsignada = {
      id: Math.max(...cargas.map((c) => c.id), 0) + 1,
      docente,
      materia,
      grado,
      seccion,
      estudiantes: Math.floor(Math.random() * 10) + 20,
    };

    setCargas([...cargas, nuevaCarga]);
    setMessage({
      type: "success",
      text: `${docente} asignado a ${materia} - ${grado} ${seccion}`,
    });

    setDocente("");
    setMateria("");
    setGrado("");
    setSeccion("");

    setTimeout(() => setMessage(null), 3000);
  };

  const handleEliminar = (id: number) => {
    if (confirm("¿Estás seguro de que deseas eliminar esta asignación?")) {
      setCargas(cargas.filter((c) => c.id !== id));
      setMessage({
        type: "success",
        text: "Asignación eliminada exitosamente",
      });
      setTimeout(() => setMessage(null), 2000);
    }
  };

  const docenteConMuchas = cargas.filter(
    (c) => cargas.filter((x) => x.docente === c.docente).length > 5
  );

  const handleLogout = () => {
    localStorage.clear();
  };

  return (
    <div className="flex h-screen bg-background">
      <Sidebar
        userName="Dr. Ramón García"
        userRole="admin"
        onLogout={handleLogout}
      />

      <main className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-card border-b border-border p-6 md:p-8">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-3xl font-bold text-foreground">
              Carga Académica
            </h1>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <span>Inicio</span>
            <ChevronRight className="w-4 h-4" />
            <span>Carga Académica</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 space-y-6">
          {/* Messages */}
          {message && (
            <div
              className={`p-4 rounded-lg flex items-center gap-3 ${
                message.type === "success"
                  ? "bg-success/10 border border-success text-success"
                  : "bg-destructive/10 border border-destructive text-destructive"
              }`}
            >
              {message.type === "success" ? (
                <CheckCircle className="w-5 h-5" />
              ) : (
                <AlertCircle className="w-5 h-5" />
              )}
              <span className="text-sm font-medium">{message.text}</span>
            </div>
          )}

          {/* Formulario de Asignación */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Asignar Materia a Docente
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Docente */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Docente *
                </label>
                <select
                  value={docente}
                  onChange={(e) => setDocente(e.target.value)}
                  className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Selecciona docente</option>
                  {DOCENTES.map((doc) => (
                    <option key={doc} value={doc}>
                      {doc}
                    </option>
                  ))}
                </select>
              </div>

              {/* Materia */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Materia *
                </label>
                <select
                  value={materia}
                  onChange={(e) => setMateria(e.target.value)}
                  className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Selecciona materia</option>
                  {MATERIAS.map((mat) => (
                    <option key={mat} value={mat}>
                      {mat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Grado */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Grado *
                </label>
                <select
                  value={grado}
                  onChange={(e) => setGrado(e.target.value)}
                  className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Selecciona grado</option>
                  {GRADOS.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sección */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Sección *
                </label>
                <select
                  value={seccion}
                  onChange={(e) => setSeccion(e.target.value)}
                  className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Selecciona sección</option>
                  {SECCIONES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              onClick={handleAsignar}
              className="mt-4 flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition font-medium"
            >
              <Plus className="w-5 h-5" />
              Asignar Materia
            </button>
          </div>

          {/* Filtro */}
          <div className="bg-card border border-border rounded-lg p-4">
            <label className="block text-sm font-medium text-foreground mb-2">
              Filtrar por Docente
            </label>
            <select
              value={filterDocente}
              onChange={(e) => setFilterDocente(e.target.value)}
              className="w-full max-w-xs px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">Todos los docentes</option>
              {DOCENTES.map((doc) => (
                <option key={doc} value={doc}>
                  {doc}
                </option>
              ))}
            </select>
          </div>

          {/* Advertencias */}
          {docenteConMuchas.length > 0 && (
            <div className="p-4 bg-warning/10 border border-warning rounded-lg text-warning text-sm">
              <p className="font-medium mb-2">⚠️ Docentes con sobrecarga:</p>
              <ul className="list-disc list-inside space-y-1">
                {[...new Set(docenteConMuchas.map((d) => d.docente))].map(
                  (doc) => (
                    <li key={doc}>
                      {doc} tiene{" "}
                      {cargas.filter((c) => c.docente === doc).length} materias
                      asignadas
                    </li>
                  )
                )}
              </ul>
            </div>
          )}

          {/* Tabla de Asignaciones */}
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-border bg-secondary/30">
              <h3 className="font-semibold text-foreground">
                Asignaciones Actuales ({filteredCargas.length})
              </h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-secondary/10">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Docente
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Materia
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Grado/Sección
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Estudiantes
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Acción
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredCargas.length > 0 ? (
                    filteredCargas.map((carga) => (
                      <tr
                        key={carga.id}
                        className="hover:bg-secondary/50 transition-colors"
                      >
                        <td className="px-6 py-4 text-sm font-medium text-foreground">
                          {carga.docente}
                        </td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">
                          {carga.materia}
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded text-xs font-medium">
                            {carga.grado} {carga.seccion}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">
                          {carga.estudiantes}
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <button
                            onClick={() => handleEliminar(carga.id)}
                            className="p-2 text-destructive hover:bg-destructive/10 rounded-md transition"
                            title="Eliminar"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="px-6 py-8 text-center">
                        <p className="text-muted-foreground">
                          No se encontraron asignaciones
                        </p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="px-6 py-4 border-t border-border bg-secondary/20 text-sm text-muted-foreground">
              Total: {filteredCargas.length} asignaciones activas
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
