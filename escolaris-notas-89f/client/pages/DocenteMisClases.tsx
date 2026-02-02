import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import { ChevronRight, BookOpen, Users } from "lucide-react";

interface Clase {
  id: number;
  materia: string;
  grado: string;
  seccion: string;
  estudiantes: number;
  horasSemana: number;
}

// Cargas académicas asignadas a docentes
const CARGAS_ACADEMICAS = [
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
    docente: "Juan Pérez",
    materia: "Matemática",
    grado: "4to",
    seccion: "B",
    estudiantes: 30,
  },
  {
    id: 3,
    docente: "María González",
    materia: "Lenguaje",
    grado: "2do",
    seccion: "B",
    estudiantes: 30,
  },
  {
    id: 4,
    docente: "María González",
    materia: "Lenguaje",
    grado: "3ro",
    seccion: "A",
    estudiantes: 28,
  },
  {
    id: 5,
    docente: "Pedro García",
    materia: "Ciencias Naturales",
    grado: "4to",
    seccion: "C",
    estudiantes: 25,
  },
  {
    id: 6,
    docente: "Ana Rodríguez",
    materia: "Inglés",
    grado: "5to",
    seccion: "A",
    estudiantes: 27,
  },
  {
    id: 7,
    docente: "Ana Rodríguez",
    materia: "Inglés",
    grado: "6to",
    seccion: "B",
    estudiantes: 26,
  },
  {
    id: 8,
    docente: "Roberto Martínez",
    materia: "Educación Física",
    grado: "1ro",
    seccion: "B",
    estudiantes: 29,
  },
];

// Información de materias
const INFO_MATERIAS: { [key: string]: { horas: number; descripcion: string } } =
  {
    Matemática: { horas: 5, descripcion: "Números, álgebra y geometría" },
    Lenguaje: { horas: 4, descripcion: "Lectura, escritura y comunicación" },
    "Ciencias Naturales": {
      horas: 3,
      descripcion: "Biología, química y física",
    },
    Inglés: { horas: 3, descripcion: "Idioma extranjero" },
    "Educación Física": {
      horas: 2,
      descripcion: "Deportes y actividad física",
    },
  };

export default function DocenteMisClases() {
  // Simular profesor actual (en producción vendría de localStorage o contexto)
  const docenteActual = localStorage.getItem("userName") || "Juan Pérez";

  // Obtener solo las clases del docente actual
  const misClases: Clase[] = CARGAS_ACADEMICAS.filter(
    (carga) => carga.docente === docenteActual,
  ).map((carga) => ({
    id: carga.id,
    materia: carga.materia,
    grado: carga.grado,
    seccion: carga.seccion,
    estudiantes: carga.estudiantes,
    horasSemana: INFO_MATERIAS[carga.materia]?.horas || 0,
  }));

  const handleLogout = () => {
    localStorage.clear();
  };

  // Agrupar por materia para estadísticas
  const materiasPorGrado = misClases.reduce(
    (acc, clase) => {
      const key = `${clase.materia}-${clase.grado}`;
      if (!acc[key]) {
        acc[key] = [];
      }
      acc[key].push(clase);
      return acc;
    },
    {} as { [key: string]: Clase[] },
  );

  const totalEstudiantes = misClases.reduce(
    (sum, clase) => sum + clase.estudiantes,
    0,
  );
  const totalClases = misClases.length;

  return (
    <div className="flex h-screen bg-background">
      <Sidebar
        userName={docenteActual}
        userRole="docente"
        onLogout={handleLogout}
      />

      <main className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-card border-b border-border p-6 md:p-8">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-3xl font-bold text-foreground">Mis Clases</h1>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <span>Inicio</span>
            <ChevronRight className="w-4 h-4" />
            <span>Mis Clases</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Total Clases */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm font-medium">
                    Total Clases
                  </p>
                  <p className="text-3xl font-bold text-foreground mt-2">
                    {totalClases}
                  </p>
                </div>
                <div className="p-4 bg-primary/10 rounded-lg">
                  <BookOpen className="w-8 h-8 text-primary" />
                </div>
              </div>
            </div>

            {/* Total Estudiantes */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm font-medium">
                    Total Estudiantes
                  </p>
                  <p className="text-3xl font-bold text-foreground mt-2">
                    {totalEstudiantes}
                  </p>
                </div>
                <div className="p-4 bg-success/10 rounded-lg">
                  <Users className="w-8 h-8 text-success" />
                </div>
              </div>
            </div>

            {/* Materias Únicas */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm font-medium">
                    Materias Únicas
                  </p>
                  <p className="text-3xl font-bold text-foreground mt-2">
                    {new Set(misClases.map((c) => c.materia)).size}
                  </p>
                </div>
                <div className="p-4 bg-purple-500/10 rounded-lg">
                  <BookOpen className="w-8 h-8 text-purple-500" />
                </div>
              </div>
            </div>
          </div>

          {/* Clases Table */}
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-border bg-secondary/30">
              <h3 className="font-semibold text-foreground">
                Mis Clases Asignadas ({misClases.length})
              </h3>
            </div>

            {misClases.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border bg-secondary/10">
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
                        Horas por Semana
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {misClases.map((clase) => (
                      <tr
                        key={clase.id}
                        className="hover:bg-secondary/50 transition-colors"
                      >
                        <td className="px-6 py-4 text-sm font-medium text-foreground">
                          <div>
                            <p className="font-semibold">{clase.materia}</p>
                            <p className="text-xs text-muted-foreground">
                              {INFO_MATERIAS[clase.materia]?.descripcion}
                            </p>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded text-xs font-medium">
                            {clase.grado} {clase.seccion}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4" />
                            {clase.estudiantes} estudiantes
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm font-medium text-foreground">
                          {clase.horasSemana} h/semana
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="px-6 py-8 text-center">
                <p className="text-muted-foreground">
                  No tienes clases asignadas en este momento
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
