import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import {
  ChevronRight,
  Download,
  RotateCcw,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

interface NotaEstudiante {
  id: number;
  estudiante: string;
  materia: string;
  grado: string;
  lapso1: number;
  lapso2: number;
  lapso3: number;
  promedio: number;
  estado: "aprobado" | "reprobado";
}

const AÑOS_ESCOLARES = ["2024-2025", "2023-2024", "2022-2023", "2021-2022"];

const GRADOS = ["1ro", "2do", "3ro", "4to", "5to", "6to"];

const ESTUDIANTES = [
  "Carlos López",
  "Laura Fernández",
  "Daniel García",
  "Patricia Martínez",
  "José Martínez",
  "Sofia Rodríguez",
];

const MATERIAS = ["Matemática", "Lenguaje", "Ciencias Naturales", "Inglés"];

const generarNotasAleatorias = (): NotaEstudiante[] => {
  const notas: NotaEstudiante[] = [];
  let id = 1;

  for (const grado of GRADOS) {
    for (const estudiante of ESTUDIANTES.slice(0, 3)) {
      for (const materia of MATERIAS) {
        const lapso1 = Math.floor(Math.random() * 20) + 1;
        const lapso2 = Math.floor(Math.random() * 20) + 1;
        const lapso3 = Math.floor(Math.random() * 20) + 1;
        const promedio = Math.round(((lapso1 + lapso2 + lapso3) / 3) * 10) / 10;

        notas.push({
          id,
          estudiante,
          materia,
          grado,
          lapso1,
          lapso2,
          lapso3,
          promedio,
          estado: promedio >= 10 ? "aprobado" : "reprobado",
        });
        id++;
      }
    }
  }

  return notas;
};

export default function HistorialNotas() {
  const [notas] = useState<NotaEstudiante[]>(generarNotasAleatorias());
  const [año, setAño] = useState("2024-2025");
  const [estudiante, setEstudiante] = useState("");
  const [materia, setMateria] = useState("");
  const [grado, setGrado] = useState("");

  const filteredNotas = notas.filter((nota) => {
    const matchEstudiante = !estudiante || nota.estudiante === estudiante;
    const matchMateria = !materia || nota.materia === materia;
    const matchGrado = !grado || nota.grado === grado;
    return matchEstudiante && matchMateria && matchGrado;
  });

  const handleExportPDF = () => {
    alert(
      `Exportando a PDF - Año: ${año}\n${filteredNotas.length} registros incluidos`,
    );
  };

  const handleExportExcel = () => {
    alert(
      `Exportando a Excel - Año: ${año}\n${filteredNotas.length} registros incluidos`,
    );
  };

  const handleLimpiarFiltros = () => {
    setEstudiante("");
    setMateria("");
    setGrado("");
  };

  const estadisticas = {
    total: filteredNotas.length,
    aprobados: filteredNotas.filter((n) => n.estado === "aprobado").length,
    reprobados: filteredNotas.filter((n) => n.estado === "reprobado").length,
    promedio:
      filteredNotas.length > 0
        ? (
            filteredNotas.reduce((sum, n) => sum + n.promedio, 0) /
            filteredNotas.length
          ).toFixed(2)
        : "0.00",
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
              Historial de Notas
            </h1>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <span>Inicio</span>
            <ChevronRight className="w-4 h-4" />
            <span>Historial de Notas</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 space-y-6">
          {/* Filtros */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Filtros
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {/* Año Escolar */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Año Escolar
                </label>
                <select
                  value={año}
                  onChange={(e) => setAño(e.target.value)}
                  className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {AÑOS_ESCOLARES.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
              </div>

              {/* Grado */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Grado de Estudio
                </label>
                <select
                  value={grado}
                  onChange={(e) => setGrado(e.target.value)}
                  className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Todos</option>
                  {GRADOS.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>

              {/* Estudiante */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Estudiante
                </label>
                <select
                  value={estudiante}
                  onChange={(e) => setEstudiante(e.target.value)}
                  className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Todos</option>
                  {ESTUDIANTES.map((est) => (
                    <option key={est} value={est}>
                      {est}
                    </option>
                  ))}
                </select>
              </div>

              {/* Materia */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Materia
                </label>
                <select
                  value={materia}
                  onChange={(e) => setMateria(e.target.value)}
                  className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Todas</option>
                  {MATERIAS.map((mat) => (
                    <option key={mat} value={mat}>
                      {mat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Botón Limpiar */}
              <div className="flex items-end">
                <button
                  onClick={handleLimpiarFiltros}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 border border-input rounded-md text-foreground hover:bg-secondary transition"
                >
                  <RotateCcw className="w-4 h-4" />
                  Limpiar
                </button>
              </div>
            </div>
          </div>

          {/* Estadísticas */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-card border border-border rounded-lg p-4">
              <p className="text-sm text-muted-foreground mb-2">Total Notas</p>
              <p className="text-2xl font-bold text-foreground">
                {estadisticas.total}
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-4">
              <p className="text-sm text-muted-foreground mb-2">Aprobados</p>
              <p className="text-2xl font-bold text-success">
                {estadisticas.aprobados}
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-4">
              <p className="text-sm text-muted-foreground mb-2">Reprobados</p>
              <p className="text-2xl font-bold text-destructive">
                {estadisticas.reprobados}
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-4">
              <p className="text-sm text-muted-foreground mb-2">
                Promedio General
              </p>
              <p className="text-2xl font-bold text-primary">
                {estadisticas.promedio}
              </p>
            </div>
          </div>

          {/* Botones Exportación */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleExportPDF}
              className="flex items-center justify-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition font-medium"
            >
              <Download className="w-5 h-5" />
              Descargar PDF
            </button>
            <button
              onClick={handleExportExcel}
              className="flex items-center justify-center gap-2 px-4 py-2.5 border border-input rounded-md text-foreground hover:bg-secondary transition font-medium"
            >
              <Download className="w-5 h-5" />
              Descargar Excel
            </button>
          </div>

          {/* Tabla de Notas */}
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-border bg-secondary/30">
              <h3 className="font-semibold text-foreground">
                Resultados ({filteredNotas.length})
              </h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-secondary/10">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Estudiante
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Grado
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Materia
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                      L1
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                      L2
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                      L3
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                      Promedio
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Estado
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredNotas.length > 0 ? (
                    filteredNotas.map((nota) => (
                      <tr
                        key={nota.id}
                        className="hover:bg-secondary/50 transition-colors"
                      >
                        <td className="px-6 py-4 text-sm font-medium text-foreground">
                          {nota.estudiante}
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <span className="inline-block px-2 py-1 bg-primary/10 text-primary rounded text-xs font-medium">
                            {nota.grado}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">
                          {nota.materia}
                        </td>
                        <td className="px-6 py-4 text-center text-sm font-medium">
                          <span
                            className={
                              nota.lapso1 >= 10
                                ? "text-success"
                                : "text-destructive"
                            }
                          >
                            {nota.lapso1}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-center text-sm font-medium">
                          <span
                            className={
                              nota.lapso2 >= 10
                                ? "text-success"
                                : "text-destructive"
                            }
                          >
                            {nota.lapso2}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-center text-sm font-medium">
                          <span
                            className={
                              nota.lapso3 >= 10
                                ? "text-success"
                                : "text-destructive"
                            }
                          >
                            {nota.lapso3}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span
                            className={`inline-block font-bold px-3 py-1 rounded ${
                              nota.promedio >= 10
                                ? "bg-success/20 text-success"
                                : "bg-destructive/20 text-destructive"
                            }`}
                          >
                            {nota.promedio}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <div className="flex items-center gap-2">
                            {nota.estado === "aprobado" ? (
                              <>
                                <TrendingUp className="w-4 h-4 text-success" />
                                <span className="text-success font-medium">
                                  Aprobado
                                </span>
                              </>
                            ) : (
                              <>
                                <TrendingDown className="w-4 h-4 text-destructive" />
                                <span className="text-destructive font-medium">
                                  Reprobado
                                </span>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={8} className="px-6 py-8 text-center">
                        <p className="text-muted-foreground">
                          No se encontraron resultados
                        </p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="px-6 py-4 border-t border-border bg-secondary/20 text-sm text-muted-foreground">
              Total registros: {filteredNotas.length}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
