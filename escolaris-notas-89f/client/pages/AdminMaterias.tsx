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

interface Materia {
  id: number;
  nombre: string;
  codigo: string;
  horasSemana: number;
  descripcion?: string;
}

export default function AdminMaterias() {
  const [materias, setMaterias] = useState<Materia[]>([
    {
      id: 1,
      nombre: "Matemática",
      codigo: "MAT01",
      horasSemana: 5,
      descripcion: "Números, álgebra y geometría",
    },
    {
      id: 2,
      nombre: "Lenguaje",
      codigo: "LEN01",
      horasSemana: 4,
      descripcion: "Lectura, escritura y comunicación",
    },
    {
      id: 3,
      nombre: "Ciencias Naturales",
      codigo: "CN01",
      horasSemana: 3,
      descripcion: "Biología, química y física",
    },
    {
      id: 4,
      nombre: "Ciencias Sociales",
      codigo: "CS01",
      horasSemana: 3,
      descripcion: "Historia, geografía y sociedad",
    },
    {
      id: 5,
      nombre: "Inglés",
      codigo: "ING01",
      horasSemana: 3,
      descripcion: "Idioma extranjero",
    },
    {
      id: 6,
      nombre: "Educación Física",
      codigo: "EF01",
      horasSemana: 2,
      descripcion: "Deportes y actividad física",
    },
  ]);

  const [nuevoMateria, setNuevoMateria] = useState("");
  const [nuevoCodigo, setNuevoCodigo] = useState("");
  const [nuevasHoras, setNuevasHoras] = useState("3");
  const [nuevaDescripcion, setNuevaDescripcion] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const filteredMaterias = materias.filter(
    (mat) =>
      mat.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      mat.codigo.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const handleAgregarMateria = () => {
    if (!nuevoMateria || !nuevoCodigo) {
      setMessage({
        type: "error",
        text: "Por favor completa Nombre y Código de la materia",
      });
      setTimeout(() => setMessage(null), 3000);
      return;
    }

    const existe = materias.some((m) => m.codigo === nuevoCodigo);
    if (existe && !editingId) {
      setMessage({
        type: "error",
        text: "Este código de materia ya existe",
      });
      setTimeout(() => setMessage(null), 3000);
      return;
    }

    if (editingId) {
      setMaterias(
        materias.map((m) =>
          m.id === editingId
            ? {
                ...m,
                nombre: nuevoMateria,
                codigo: nuevoCodigo,
                horasSemana: parseInt(nuevasHoras) || 3,
                descripcion: nuevaDescripcion,
              }
            : m,
        ),
      );
      setMessage({
        type: "success",
        text: `Materia "${nuevoMateria}" actualizada exitosamente`,
      });
      setEditingId(null);
    } else {
      const nuevaMat: Materia = {
        id: Math.max(...materias.map((m) => m.id), 0) + 1,
        nombre: nuevoMateria,
        codigo: nuevoCodigo,
        horasSemana: parseInt(nuevasHoras) || 3,
        descripcion: nuevaDescripcion,
      };

      setMaterias([...materias, nuevaMat]);
      setMessage({
        type: "success",
        text: `Materia "${nuevoMateria}" agregada exitosamente`,
      });
    }

    setNuevoMateria("");
    setNuevoCodigo("");
    setNuevasHoras("3");
    setNuevaDescripcion("");
    setTimeout(() => setMessage(null), 3000);
  };

  const handleEditar = (materia: Materia) => {
    setNuevoMateria(materia.nombre);
    setNuevoCodigo(materia.codigo);
    setNuevasHoras(materia.horasSemana.toString());
    setNuevaDescripcion(materia.descripcion || "");
    setEditingId(materia.id);
  };

  const handleCancellar = () => {
    setNuevoMateria("");
    setNuevoCodigo("");
    setNuevasHoras("3");
    setNuevaDescripcion("");
    setEditingId(null);
  };

  const handleEliminarMateria = (id: number) => {
    if (confirm("¿Estás seguro de que deseas eliminar esta materia?")) {
      setMaterias(materias.filter((m) => m.id !== id));
      setMessage({
        type: "success",
        text: "Materia eliminada exitosamente",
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
              Gestión de Materias
            </h1>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <span>Inicio</span>
            <ChevronRight className="w-4 h-4" />
            <span>Materias</span>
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
              {editingId ? "Editar Materia" : "Agregar Nueva Materia"}
            </h2>

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Nombre de Materia *
                  </label>
                  <input
                    type="text"
                    placeholder="Ej: Matemática"
                    value={nuevoMateria}
                    onChange={(e) => setNuevoMateria(e.target.value)}
                    className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Código *
                  </label>
                  <input
                    type="text"
                    placeholder="Ej: MAT01"
                    value={nuevoCodigo}
                    onChange={(e) => setNuevoCodigo(e.target.value)}
                    className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Horas por Semana
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={nuevasHoras}
                    onChange={(e) => setNuevasHoras(e.target.value)}
                    className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Descripción
                </label>
                <textarea
                  placeholder="Descripción breve de la materia"
                  value={nuevaDescripcion}
                  onChange={(e) => setNuevaDescripcion(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleAgregarMateria}
                  className="flex items-center gap-2 px-6 py-2.5 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition font-medium"
                >
                  <Plus className="w-5 h-5" />
                  {editingId ? "Actualizar" : "Agregar"} Materia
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

          {/* Búsqueda */}
          <div className="bg-card border border-border rounded-lg p-4">
            <input
              type="text"
              placeholder="Buscar materia por nombre o código..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Tabla de Materias */}
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-border bg-secondary/30">
              <h3 className="font-semibold text-foreground">
                Materias Registradas ({filteredMaterias.length})
              </h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-secondary/10">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Nombre
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Código
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                      Horas/Semana
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Descripción
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Acciones
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredMaterias.length > 0 ? (
                    filteredMaterias.map((materia) => (
                      <tr
                        key={materia.id}
                        className="hover:bg-secondary/50 transition-colors"
                      >
                        <td className="px-6 py-4 text-sm font-medium text-foreground">
                          {materia.nombre}
                        </td>
                        <td className="px-6 py-4 text-sm font-mono text-muted-foreground">
                          {materia.codigo}
                        </td>
                        <td className="px-6 py-4 text-center text-sm text-muted-foreground">
                          <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded text-xs font-medium">
                            {materia.horasSemana}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-muted-foreground max-w-xs truncate">
                          {materia.descripcion || "—"}
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleEditar(materia)}
                              className="p-2 text-primary hover:bg-primary/10 rounded-md transition"
                              title="Editar"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleEliminarMateria(materia.id)}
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
                          No se encontraron materias
                        </p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="px-6 py-4 border-t border-border bg-secondary/20 text-sm text-muted-foreground">
              Total: {filteredMaterias.length} materias
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
