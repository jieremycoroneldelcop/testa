import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import {
  ChevronRight,
  Plus,
  Trash2,
  Edit,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

interface GradoEstudio {
  id: number;
  grado: string;
  seccion: string;
  estudiantes: number;
  docente?: string;
}

const GRADOS_DISPONIBLES = ["1ro", "2do", "3ro", "4to", "5to", "6to"];
const SECCIONES = ["A", "B", "C"];

export default function AdminGrados() {
  const [grados, setGrados] = useState<GradoEstudio[]>([
    {
      id: 1,
      grado: "1ro",
      seccion: "A",
      estudiantes: 28,
      docente: "María González",
    },
    {
      id: 2,
      grado: "1ro",
      seccion: "B",
      estudiantes: 30,
      docente: "Pedro García",
    },
    {
      id: 3,
      grado: "2do",
      seccion: "A",
      estudiantes: 29,
      docente: "Ana Rodríguez",
    },
    {
      id: 4,
      grado: "2do",
      seccion: "B",
      estudiantes: 27,
      docente: "Juan Pérez",
    },
    {
      id: 5,
      grado: "3ro",
      seccion: "A",
      estudiantes: 28,
      docente: "Roberto Martínez",
    },
    {
      id: 6,
      grado: "3ro",
      seccion: "B",
      estudiantes: 25,
      docente: "Laura Fernández",
    },
    {
      id: 7,
      grado: "4to",
      seccion: "A",
      estudiantes: 26,
      docente: "Carlos López",
    },
    {
      id: 8,
      grado: "4to",
      seccion: "B",
      estudiantes: 24,
      docente: "Sofía Martínez",
    },
    {
      id: 9,
      grado: "5to",
      seccion: "A",
      estudiantes: 23,
      docente: "Daniel García",
    },
    {
      id: 10,
      grado: "5to",
      seccion: "B",
      estudiantes: 22,
      docente: "Patricia López",
    },
    {
      id: 11,
      grado: "6to",
      seccion: "A",
      estudiantes: 20,
      docente: "Fernando Pérez",
    },
  ]);

  const [nuevoGrado, setNuevoGrado] = useState("");
  const [nuevaSeccion, setNuevaSeccion] = useState("");
  const [nuevoEstudiantes, setNuevoEstudiantes] = useState("25");
  const [nuevoDocente, setNuevoDocente] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [filterGrado, setFilterGrado] = useState("");

  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const filteredGrados = grados.filter(
    (g) => !filterGrado || g.grado === filterGrado,
  );

  const handleAgregarGrado = () => {
    if (!nuevoGrado || !nuevaSeccion) {
      setMessage({
        type: "error",
        text: "Por favor selecciona Grado y Sección",
      });
      setTimeout(() => setMessage(null), 3000);
      return;
    }

    const existe = grados.some(
      (g) => g.grado === nuevoGrado && g.seccion === nuevaSeccion,
    );
    if (existe && !editingId) {
      setMessage({
        type: "error",
        text: "Este grado y sección ya existen",
      });
      setTimeout(() => setMessage(null), 3000);
      return;
    }

    if (editingId) {
      setGrados(
        grados.map((g) =>
          g.id === editingId
            ? {
                ...g,
                grado: nuevoGrado,
                seccion: nuevaSeccion,
                estudiantes: parseInt(nuevoEstudiantes) || 25,
                docente: nuevoDocente,
              }
            : g,
        ),
      );
      setMessage({
        type: "success",
        text: `Grado "${nuevoGrado} ${nuevaSeccion}" actualizado exitosamente`,
      });
      setEditingId(null);
    } else {
      const nuevoG: GradoEstudio = {
        id: Math.max(...grados.map((g) => g.id), 0) + 1,
        grado: nuevoGrado,
        seccion: nuevaSeccion,
        estudiantes: parseInt(nuevoEstudiantes) || 25,
        docente: nuevoDocente,
      };

      setGrados([...grados, nuevoG]);
      setMessage({
        type: "success",
        text: `Grado "${nuevoGrado} ${nuevaSeccion}" agregado exitosamente`,
      });
    }

    setNuevoGrado("");
    setNuevaSeccion("");
    setNuevoEstudiantes("25");
    setNuevoDocente("");
    setTimeout(() => setMessage(null), 3000);
  };

  const handleEditar = (grado: GradoEstudio) => {
    setNuevoGrado(grado.grado);
    setNuevaSeccion(grado.seccion);
    setNuevoEstudiantes(grado.estudiantes.toString());
    setNuevoDocente(grado.docente || "");
    setEditingId(grado.id);
  };

  const handleCancellar = () => {
    setNuevoGrado("");
    setNuevaSeccion("");
    setNuevoEstudiantes("25");
    setNuevoDocente("");
    setEditingId(null);
  };

  const handleEliminarGrado = (id: number) => {
    if (confirm("¿Estás seguro de que deseas eliminar este grado?")) {
      setGrados(grados.filter((g) => g.id !== id));
      setMessage({
        type: "success",
        text: "Grado eliminado exitosamente",
      });
      setTimeout(() => setMessage(null), 2000);
    }
  };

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
              Gestión de Grados de Estudio
            </h1>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <span>Inicio</span>
            <ChevronRight className="w-4 h-4" />
            <span>Grados</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 space-y-6 max-w-5xl">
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

          {/* Formulario */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">
              {editingId ? "Editar Grado" : "Agregar Nuevo Grado"}
            </h2>

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Grado *
                  </label>
                  <select
                    value={nuevoGrado}
                    onChange={(e) => setNuevoGrado(e.target.value)}
                    className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="">Selecciona grado</option>
                    {GRADOS_DISPONIBLES.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Sección *
                  </label>
                  <select
                    value={nuevaSeccion}
                    onChange={(e) => setNuevaSeccion(e.target.value)}
                    className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="">Selecciona sección</option>
                    {SECCIONES.map((s) => (
                      <option key={s} value={s}>
                        Sección {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Cantidad de Estudiantes
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="50"
                    value={nuevoEstudiantes}
                    onChange={(e) => setNuevoEstudiantes(e.target.value)}
                    className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Docente Asignado
                  </label>
                  <input
                    type="text"
                    placeholder="Nombre del docente"
                    value={nuevoDocente}
                    onChange={(e) => setNuevoDocente(e.target.value)}
                    className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleAgregarGrado}
                  className="flex items-center gap-2 px-6 py-2.5 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition font-medium"
                >
                  <Plus className="w-5 h-5" />
                  {editingId ? "Actualizar" : "Agregar"} Grado
                </button>

                {editingId && (
                  <button
                    onClick={handleCancellar}
                    className="px-6 py-2.5 border border-input rounded-md text-foreground hover:bg-secondary transition"
                  >
                    Cancelar
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Filtro */}
          <div className="bg-card border border-border rounded-lg p-4">
            <label className="block text-sm font-medium text-foreground mb-2">
              Filtrar por Grado
            </label>
            <select
              value={filterGrado}
              onChange={(e) => setFilterGrado(e.target.value)}
              className="w-full max-w-xs px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">Todos los grados</option>
              {GRADOS_DISPONIBLES.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          {/* Tabla de Grados */}
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-border bg-secondary/30">
              <h3 className="font-semibold text-foreground">
                Grados Registrados ({filteredGrados.length})
              </h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-secondary/10">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Grado
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Sección
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                      Estudiantes
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Docente Asignado
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Acciones
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredGrados.length > 0 ? (
                    filteredGrados.map((grado) => (
                      <tr
                        key={grado.id}
                        className="hover:bg-secondary/50 transition-colors"
                      >
                        <td className="px-6 py-4 text-sm font-bold text-primary">
                          {grado.grado}
                        </td>
                        <td className="px-6 py-4 text-sm font-semibold text-foreground">
                          <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded text-xs">
                            Sección {grado.seccion}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-center text-sm font-medium">
                          <span className="inline-block px-3 py-1 bg-success/20 text-success rounded-full text-xs">
                            {grado.estudiantes} alumnos
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">
                          {grado.docente || "—"}
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleEditar(grado)}
                              className="p-2 text-primary hover:bg-primary/10 rounded-md transition"
                              title="Editar"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleEliminarGrado(grado.id)}
                              className="p-2 text-destructive hover:bg-destructive/10 rounded-md transition"
                              title="Eliminar"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="px-6 py-8 text-center">
                        <p className="text-muted-foreground">
                          No se encontraron grados
                        </p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="px-6 py-4 border-t border-border bg-secondary/20 text-sm text-muted-foreground">
              Total: {filteredGrados.length} grados
            </div>
          </div>

          {/* Resumen por Grado */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Resumen por Grado
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {GRADOS_DISPONIBLES.map((grado) => {
                const secciones = grados.filter((g) => g.grado === grado);
                const totalEstudiantes = secciones.reduce(
                  (sum, g) => sum + g.estudiantes,
                  0,
                );
                return (
                  <div
                    key={grado}
                    className="bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 rounded-lg p-4 text-center"
                  >
                    <p className="text-2xl font-bold text-primary mb-2">
                      {grado}
                    </p>
                    <p className="text-sm text-muted-foreground mb-1">
                      {secciones.length} sección
                      {secciones.length !== 1 ? "es" : ""}
                    </p>
                    <p className="text-xs text-foreground font-medium">
                      {totalEstudiantes} estudiantes
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
