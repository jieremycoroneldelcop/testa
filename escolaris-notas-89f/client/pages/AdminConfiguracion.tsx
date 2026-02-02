import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import {
  ChevronRight,
  Save,
  AlertCircle,
  CheckCircle,
  Plus,
  Trash2,
} from "lucide-react";

interface AñoEscolar {
  id: number;
  año: string;
  estado: "activo" | "inactivo";
  fechaInicio: string;
  fechaFin: string;
}

interface Lapso {
  id: number;
  nombre: string;
  semanas: number;
  activo: boolean;
}

export default function AdminConfiguracion() {
  const [años, setAños] = useState<AñoEscolar[]>([
    {
      id: 1,
      año: "2024-2025",
      estado: "activo",
      fechaInicio: "2024-09-16",
      fechaFin: "2025-07-31",
    },
    {
      id: 2,
      año: "2023-2024",
      estado: "inactivo",
      fechaInicio: "2023-09-18",
      fechaFin: "2024-07-31",
    },
  ]);

  const [lapsos, setLapsos] = useState<Lapso[]>([
    { id: 1, nombre: "Lapso 1", semanas: 12, activo: true },
    { id: 2, nombre: "Lapso 2", semanas: 12, activo: true },
    { id: 3, nombre: "Lapso 3", semanas: 12, activo: true },
  ]);

  const [nuevoAño, setNuevoAño] = useState("");
  const [nuevoLapso, setNuevoLapso] = useState("");
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [config, setConfig] = useState({
    nombreInstitucion: "Instituto Educativo Escolaris",
    telefonoInstitucion: "+58 212-1234567",
    correoInstitucion: "contacto@escolaris.edu",
    direccion: "Avenida Principal, Caracas, Venezuela",
    notificacionesPorEmail: true,
    notificacionesPorSMS: false,
    mostrarPromediosIntermedio: true,
    permitirEditarNotasAntiguas: false,
    minCalificacion: 0,
    maxCalificacion: 20,
    calificacionAprobada: 10,
  });

  const handleConfigChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setConfig((prev) => ({
      ...prev,
      [name]:
        type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleGuardarConfig = () => {
    setMessage({
      type: "success",
      text: "Configuración guardada exitosamente",
    });
    setTimeout(() => setMessage(null), 3000);
  };

  const handleAgregarAño = () => {
    if (!nuevoAño) {
      setMessage({
        type: "error",
        text: "Por favor ingresa el año escolar",
      });
      setTimeout(() => setMessage(null), 3000);
      return;
    }

    const existe = años.some((a) => a.año === nuevoAño);
    if (existe) {
      setMessage({
        type: "error",
        text: "Este año escolar ya existe",
      });
      setTimeout(() => setMessage(null), 3000);
      return;
    }

    const nuevoRegistro: AñoEscolar = {
      id: Math.max(...años.map((a) => a.id), 0) + 1,
      año: nuevoAño,
      estado: "inactivo",
      fechaInicio: "",
      fechaFin: "",
    };

    setAños([...años, nuevoRegistro]);
    setNuevoAño("");
    setMessage({
      type: "success",
      text: "Año escolar agregado",
    });
    setTimeout(() => setMessage(null), 3000);
  };

  const handleEliminarAño = (id: number) => {
    if (confirm("¿Eliminar este año escolar?")) {
      setAños(años.filter((a) => a.id !== id));
      setMessage({
        type: "success",
        text: "Año escolar eliminado",
      });
      setTimeout(() => setMessage(null), 2000);
    }
  };

  const handleActivarAño = (id: number) => {
    setAños(
      años.map((a) => ({
        ...a,
        estado: a.id === id ? "activo" : "inactivo",
      }))
    );
    setMessage({
      type: "success",
      text: "Año escolar actualizado",
    });
    setTimeout(() => setMessage(null), 2000);
  };

  const handleAgregarLapso = () => {
    if (!nuevoLapso) {
      setMessage({
        type: "error",
        text: "Por favor ingresa el nombre del lapso",
      });
      setTimeout(() => setMessage(null), 3000);
      return;
    }

    const nuevoRegistro: Lapso = {
      id: Math.max(...lapsos.map((l) => l.id), 0) + 1,
      nombre: nuevoLapso,
      semanas: 12,
      activo: true,
    };

    setLapsos([...lapsos, nuevoRegistro]);
    setNuevoLapso("");
    setMessage({
      type: "success",
      text: "Lapso agregado",
    });
    setTimeout(() => setMessage(null), 3000);
  };

  const handleEliminarLapso = (id: number) => {
    if (lapsos.length <= 1) {
      setMessage({
        type: "error",
        text: "Debe haber al menos un lapso",
      });
      setTimeout(() => setMessage(null), 3000);
      return;
    }

    if (confirm("¿Eliminar este lapso?")) {
      setLapsos(lapsos.filter((l) => l.id !== id));
      setMessage({
        type: "success",
        text: "Lapso eliminado",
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
              Configuración del Sistema
            </h1>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <span>Inicio</span>
            <ChevronRight className="w-4 h-4" />
            <span>Configuración</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 space-y-6 max-w-4xl">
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

          {/* Configuración General */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Información de la Institución
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Nombre de la Institución
                </label>
                <input
                  type="text"
                  name="nombreInstitucion"
                  value={config.nombreInstitucion}
                  onChange={handleConfigChange}
                  className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Teléfono
                  </label>
                  <input
                    type="tel"
                    name="telefonoInstitucion"
                    value={config.telefonoInstitucion}
                    onChange={handleConfigChange}
                    className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Correo Electrónico
                  </label>
                  <input
                    type="email"
                    name="correoInstitucion"
                    value={config.correoInstitucion}
                    onChange={handleConfigChange}
                    className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Dirección
                </label>
                <input
                  type="text"
                  name="direccion"
                  value={config.direccion}
                  onChange={handleConfigChange}
                  className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
          </div>

          {/* Escala de Calificación */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Escala de Calificación
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Calificación Mínima
                </label>
                <input
                  type="number"
                  name="minCalificacion"
                  value={config.minCalificacion}
                  onChange={handleConfigChange}
                  className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Calificación Máxima
                </label>
                <input
                  type="number"
                  name="maxCalificacion"
                  value={config.maxCalificacion}
                  onChange={handleConfigChange}
                  className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Calificación Aprobada
                </label>
                <input
                  type="number"
                  name="calificacionAprobada"
                  value={config.calificacionAprobada}
                  onChange={handleConfigChange}
                  className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
          </div>

          {/* Notificaciones */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Notificaciones
            </h2>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="notifEmail"
                  name="notificacionesPorEmail"
                  checked={config.notificacionesPorEmail}
                  onChange={handleConfigChange}
                  className="w-4 h-4 text-primary rounded focus:ring-2 focus:ring-primary cursor-pointer"
                />
                <label
                  htmlFor="notifEmail"
                  className="text-sm font-medium text-foreground cursor-pointer"
                >
                  Enviar notificaciones por correo electrónico
                </label>
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="notifSMS"
                  name="notificacionesPorSMS"
                  checked={config.notificacionesPorSMS}
                  onChange={handleConfigChange}
                  className="w-4 h-4 text-primary rounded focus:ring-2 focus:ring-primary cursor-pointer"
                />
                <label
                  htmlFor="notifSMS"
                  className="text-sm font-medium text-foreground cursor-pointer"
                >
                  Enviar notificaciones por SMS
                </label>
              </div>
            </div>
          </div>

          {/* Opciones de Sistema */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Opciones del Sistema
            </h2>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="mostrarPromedios"
                  name="mostrarPromediosIntermedio"
                  checked={config.mostrarPromediosIntermedio}
                  onChange={handleConfigChange}
                  className="w-4 h-4 text-primary rounded focus:ring-2 focus:ring-primary cursor-pointer"
                />
                <label
                  htmlFor="mostrarPromedios"
                  className="text-sm font-medium text-foreground cursor-pointer"
                >
                  Mostrar promedios intermedios a estudiantes
                </label>
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="editarAntiguos"
                  name="permitirEditarNotasAntiguas"
                  checked={config.permitirEditarNotasAntiguas}
                  onChange={handleConfigChange}
                  className="w-4 h-4 text-primary rounded focus:ring-2 focus:ring-primary cursor-pointer"
                />
                <label
                  htmlFor="editarAntiguos"
                  className="text-sm font-medium text-foreground cursor-pointer"
                >
                  Permitir editar notas de años anteriores
                </label>
              </div>
            </div>
          </div>

          {/* Botón Guardar Configuración General */}
          <button
            onClick={handleGuardarConfig}
            className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition font-medium"
          >
            <Save className="w-5 h-5" />
            Guardar Configuración
          </button>

          {/* Años Escolares */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Años Escolares
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
              <input
                type="text"
                placeholder="ej: 2025-2026"
                value={nuevoAño}
                onChange={(e) => setNuevoAño(e.target.value)}
                className="px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                onClick={handleAgregarAño}
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition font-medium"
              >
                <Plus className="w-5 h-5" />
                Agregar Año
              </button>
            </div>

            <div className="space-y-3">
              {años.map((año) => (
                <div
                  key={año.id}
                  className="flex items-center justify-between p-4 border border-border rounded-lg bg-secondary/20"
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="añoActual"
                      checked={año.estado === "activo"}
                      onChange={() => handleActivarAño(año.id)}
                      className="w-4 h-4 text-primary cursor-pointer"
                    />
                    <div>
                      <p className="font-medium text-foreground">{año.año}</p>
                      <p className="text-xs text-muted-foreground">
                        {año.estado === "activo" ? "Año Activo" : "Inactivo"}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => handleEliminarAño(año.id)}
                    className="p-2 text-destructive hover:bg-destructive/10 rounded transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Lapsos */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Lapsos de Evaluación
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
              <input
                type="text"
                placeholder="ej: Lapso 4"
                value={nuevoLapso}
                onChange={(e) => setNuevoLapso(e.target.value)}
                className="px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                onClick={handleAgregarLapso}
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition font-medium"
              >
                <Plus className="w-5 h-5" />
                Agregar Lapso
              </button>
            </div>

            <div className="space-y-3">
              {lapsos.map((lapso) => (
                <div
                  key={lapso.id}
                  className="flex items-center justify-between p-4 border border-border rounded-lg bg-secondary/20"
                >
                  <div>
                    <p className="font-medium text-foreground">{lapso.nombre}</p>
                    <p className="text-xs text-muted-foreground">
                      {lapso.semanas} semanas
                    </p>
                  </div>

                  <button
                    onClick={() => handleEliminarLapso(lapso.id)}
                    className="p-2 text-destructive hover:bg-destructive/10 rounded transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
