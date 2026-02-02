import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import { ChevronRight, Save, AlertCircle, CheckCircle } from "lucide-react";

interface NotaEstudiante {
  id: number;
  nombre: string;
  cedula: string;
  lapso1: number | null;
  lapso2: number | null;
  lapso3: number | null;
  promedio: number | null;
}

interface ClaseMateria {
  id: number;
  docente: string;
  materia: string;
  grado: string;
  seccion: string;
  estudiantes: number;
}

// Cargas académicas asignadas
const CARGAS_ACADEMICAS: ClaseMateria[] = [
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

// Nombres de estudiantes por grado/sección
const ESTUDIANTES_POR_GRADO: { [key: string]: string[] } = {
  "3ro-A": [
    "Carlos Rodríguez",
    "María García",
    "Juan López",
    "Ana Martínez",
    "Pedro Pérez",
    "Sofía Torres",
    "Diego Sánchez",
    "Laura Fernández",
    "Miguel Hernández",
    "Elena Díaz",
    "Ricardo Guzmán",
    "Catalina Romero",
    "Andrés Vega",
    "Paola Medina",
    "Felipe Rojas",
    "Valentina Castillo",
    "Fernando Cabrera",
    "Isabel Paredes",
    "Sergio Vásquez",
    "Daniela Navarro",
  ],
  "4to-B": [
    "Marcos González",
    "Valeria López",
    "Óscar Ramírez",
    "Camila Morales",
    "Javier Flores",
    "Rosario Jiménez",
    "Cristian Salazar",
    "Andrea Núñez",
    "Roberto Vargas",
    "Olivia Castro",
    "Alberto Reyes",
    "Silvia Mendoza",
    "Raúl Montoya",
    "Mariana Córdoba",
    "Ernesto Vite",
    "Victoria Bravo",
    "Gustavo Murillo",
    "Patricia Avendaño",
    "Hugo Cevallos",
    "Susana Rivera",
    "Maximiliano Téllez",
    "Fernanda Quiroga",
    "Leopoldo Fuentes",
    "Beatriz Escobedo",
    "Aníbal Ponce",
    "Geraldine Quintero",
    "Cipriano Blanco",
    "Ingrid Quispe",
    "Demetrio Jara",
    "Valentina Urbina",
  ],
  "2do-B": [
    "Antonio García",
    "Claudia López",
    "Benito Martínez",
    "Dolores Pérez",
    "Eusebio Rodríguez",
    "Faustina Torres",
    "Gómez Sánchez",
    "Herminia Fernández",
    "Ignacio Hernández",
    "Josefa Díaz",
  ],
  "3ro-A-LEN": [
    "Isabel Moreno",
    "Julio Soto",
    "Karina Zambrano",
    "Lamberto Amezcua",
    "Magdalena Briones",
    "Narciso Covarrubias",
    "Ónix Delgado",
    "Pascual Enríquez",
  ],
  "5to-A": [
    "Quinto García",
    "Ramona López",
    "Santiago Martínez",
    "Teresa Pérez",
    "Ubaldo Rodríguez",
    "Violeta Torres",
    "Waldemar Sánchez",
    "Xiomara Fernández",
  ],
  "6to-B": [
    "Yadira García",
    "Zenaida López",
    "Aurelio Martínez",
    "Baldomera Pérez",
    "Casimiro Rodríguez",
    "Delia Torres",
  ],
  "4to-C": [
    "Eustaquio García",
    "Fidelma López",
    "Gorgonio Martínez",
    "Hermenegildo Pérez",
    "Ileana Rodríguez",
  ],
  "1ro-B": [
    "Jacintha García",
    "Keziah López",
    "Laudemio Martínez",
    "Marcela Pérez",
    "Nemesio Rodríguez",
  ],
};

function generateEstudiantes(grado: string, seccion: string): NotaEstudiante[] {
  const key = `${grado}-${seccion}`;
  const nombres = ESTUDIANTES_POR_GRADO[key] || [];

  return nombres.slice(0, 28).map((nombre, index) => ({
    id: index + 1,
    nombre,
    cedula: `E-${index + 1}`.padStart(10, "0"),
    lapso1: null,
    lapso2: null,
    lapso3: null,
    promedio: null,
  }));
}

function calcularPromedio(
  l1: number | null,
  l2: number | null,
  l3: number | null,
): number | null {
  if (l1 === null || l2 === null || l3 === null) return null;
  return Math.round(((l1 + l2 + l3) / 3) * 10) / 10;
}

export default function DocenteRegistroNotas() {
  const docenteActual = localStorage.getItem("userName") || "Juan Pérez";

  // Obtener clases del docente actual
  const misClases = CARGAS_ACADEMICAS.filter(
    (c) => c.docente === docenteActual,
  );

  const [claseSeleccionada, setClaseSeleccionada] =
    useState<ClaseMateria | null>(misClases.length > 0 ? misClases[0] : null);

  const [estudiantes, setEstudiantes] = useState<NotaEstudiante[]>(
    claseSeleccionada
      ? generateEstudiantes(claseSeleccionada.grado, claseSeleccionada.seccion)
      : [],
  );

  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleClaseChange = (claseId: number) => {
    const clase = misClases.find((c) => c.id === claseId);
    if (clase) {
      setClaseSeleccionada(clase);
      setEstudiantes(generateEstudiantes(clase.grado, clase.seccion));
      setMessage(null);
    }
  };

  const handleNotaChange = (
    estudianteId: number,
    lapso: "lapso1" | "lapso2" | "lapso3",
    valor: string,
  ) => {
    const nota =
      valor === "" ? null : Math.min(20, Math.max(0, parseFloat(valor) || 0));

    setEstudiantes(
      estudiantes.map((est) => {
        if (est.id === estudianteId) {
          const updated = { ...est, [lapso]: nota };
          updated.promedio = calcularPromedio(
            updated.lapso1,
            updated.lapso2,
            updated.lapso3,
          );
          return updated;
        }
        return est;
      }),
    );
  };

  const handleGuardar = () => {
    const estudiantesConNotas = estudiantes.filter(
      (e) => e.lapso1 !== null || e.lapso2 !== null || e.lapso3 !== null,
    );

    if (estudiantesConNotas.length === 0) {
      setMessage({
        type: "error",
        text: "Debes ingresar al menos una nota antes de guardar",
      });
      setTimeout(() => setMessage(null), 3000);
      return;
    }

    setMessage({
      type: "success",
      text: `Notas guardadas exitosamente (${estudiantesConNotas.length} estudiantes)`,
    });
    setTimeout(() => setMessage(null), 3000);
  };

  const getPromedioColor = (promedio: number | null) => {
    if (promedio === null) return "text-muted-foreground";
    if (promedio >= 10) return "text-success font-semibold";
    return "text-destructive font-semibold";
  };

  const handleLogout = () => {
    localStorage.clear();
  };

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
            <h1 className="text-3xl font-bold text-foreground">
              Registro de Notas
            </h1>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <span>Inicio</span>
            <ChevronRight className="w-4 h-4" />
            <span>Registro de Notas</span>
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

          {misClases.length > 0 ? (
            <>
              {/* Selector de Clase */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">
                  Selecciona la clase
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {misClases.map((clase) => (
                    <button
                      key={clase.id}
                      onClick={() => handleClaseChange(clase.id)}
                      className={`p-4 rounded-lg border-2 transition text-left ${
                        claseSeleccionada?.id === clase.id
                          ? "border-primary bg-primary/10"
                          : "border-border bg-secondary/30 hover:border-primary/50"
                      }`}
                    >
                      <p className="font-semibold text-foreground">
                        {clase.materia}
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {clase.grado} {clase.seccion}
                      </p>
                      <p className="text-xs text-muted-foreground mt-2">
                        {clase.estudiantes} estudiantes
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Tabla de Notas */}
              <div className="bg-card border border-border rounded-lg overflow-hidden">
                <div className="px-6 py-4 border-b border-border bg-secondary/30">
                  <h3 className="font-semibold text-foreground">
                    {claseSeleccionada?.materia} - {claseSeleccionada?.grado}{" "}
                    {claseSeleccionada?.seccion}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {estudiantes.length} estudiantes
                  </p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border bg-secondary/10">
                        <th className="px-6 py-4 text-left text-sm font-semibold text-foreground sticky left-0 bg-secondary/10 z-10">
                          Estudiante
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
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {estudiantes.map((estudiante) => (
                        <tr
                          key={estudiante.id}
                          className="hover:bg-secondary/50 transition-colors"
                        >
                          <td className="px-6 py-4 text-sm font-medium text-foreground sticky left-0 bg-background z-10 hover:bg-secondary/50">
                            <div>
                              <p>{estudiante.nombre}</p>
                              <p className="text-xs text-muted-foreground">
                                {estudiante.cedula}
                              </p>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm text-center">
                            <input
                              type="number"
                              min="0"
                              max="20"
                              step="0.5"
                              value={
                                estudiante.lapso1 === null
                                  ? ""
                                  : estudiante.lapso1
                              }
                              onChange={(e) =>
                                handleNotaChange(
                                  estudiante.id,
                                  "lapso1",
                                  e.target.value,
                                )
                              }
                              className="w-16 px-2 py-2 border border-input rounded-md bg-background text-foreground text-center focus:outline-none focus:ring-2 focus:ring-primary"
                              placeholder="-"
                            />
                          </td>
                          <td className="px-6 py-4 text-sm text-center">
                            <input
                              type="number"
                              min="0"
                              max="20"
                              step="0.5"
                              value={
                                estudiante.lapso2 === null
                                  ? ""
                                  : estudiante.lapso2
                              }
                              onChange={(e) =>
                                handleNotaChange(
                                  estudiante.id,
                                  "lapso2",
                                  e.target.value,
                                )
                              }
                              className="w-16 px-2 py-2 border border-input rounded-md bg-background text-foreground text-center focus:outline-none focus:ring-2 focus:ring-primary"
                              placeholder="-"
                            />
                          </td>
                          <td className="px-6 py-4 text-sm text-center">
                            <input
                              type="number"
                              min="0"
                              max="20"
                              step="0.5"
                              value={
                                estudiante.lapso3 === null
                                  ? ""
                                  : estudiante.lapso3
                              }
                              onChange={(e) =>
                                handleNotaChange(
                                  estudiante.id,
                                  "lapso3",
                                  e.target.value,
                                )
                              }
                              className="w-16 px-2 py-2 border border-input rounded-md bg-background text-foreground text-center focus:outline-none focus:ring-2 focus:ring-primary"
                              placeholder="-"
                            />
                          </td>
                          <td
                            className={`px-6 py-4 text-sm text-center ${getPromedioColor(
                              estudiante.promedio,
                            )}`}
                          >
                            {estudiante.promedio !== null
                              ? estudiante.promedio
                              : "-"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="px-6 py-4 border-t border-border bg-secondary/20">
                  <button
                    onClick={handleGuardar}
                    className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition font-medium"
                  >
                    <Save className="w-5 h-5" />
                    Guardar Notas
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="bg-card border border-border rounded-lg p-8 text-center">
              <p className="text-muted-foreground">
                No tienes clases asignadas en este momento
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
