import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import {
  ChevronRight,
  Search,
  Plus,
  Edit,
  Trash2,
  RotateCcw,
} from "lucide-react";

interface Estudiante {
  id: number;
  nombre: string;
  apellido: string;
  cedula: string;
  fechaNacimiento: string;
  grado: string;
  seccion: string;
  representante: string;
  telefonoRepresentante: string;
  correoRepresentante: string;
  estado: "activo" | "retirado" | "graduado";
}

interface FormData {
  nombre: string;
  apellido: string;
  cedula: string;
  fechaNacimiento: string;
  grado: string;
  seccion: string;
  representante: string;
  telefonoRepresentante: string;
  correoRepresentante: string;
  estado: "activo" | "retirado" | "graduado";
}

const GRADOS = ["1ro", "2do", "3ro", "4to", "5to", "6to"];
const SECCIONES = ["A", "B", "C"];

export default function AdminEstudiantes() {
  const [estudiantes, setEstudiantes] = useState<Estudiante[]>([
    {
      id: 1,
      nombre: "Carlos",
      apellido: "López",
      cedula: "V-11111111",
      fechaNacimiento: "2008-05-15",
      grado: "3ro",
      seccion: "A",
      representante: "José López",
      telefonoRepresentante: "0412-1234567",
      correoRepresentante: "jose.lopez@email.com",
      estado: "activo",
    },
    {
      id: 2,
      nombre: "Laura",
      apellido: "Fernández",
      cedula: "V-22222222",
      fechaNacimiento: "2009-03-22",
      grado: "2do",
      seccion: "B",
      representante: "María Fernández",
      telefonoRepresentante: "0414-7654321",
      correoRepresentante: "maria.fernandez@email.com",
      estado: "activo",
    },
    {
      id: 3,
      nombre: "Daniel",
      apellido: "García",
      cedula: "V-33333333",
      fechaNacimiento: "2007-08-10",
      grado: "4to",
      seccion: "C",
      representante: "Roberto García",
      telefonoRepresentante: "0416-1112233",
      correoRepresentante: "roberto.garcia@email.com",
      estado: "activo",
    },
    {
      id: 4,
      nombre: "Patricia",
      apellido: "Martínez",
      cedula: "V-44444444",
      fechaNacimiento: "2008-11-05",
      grado: "3ro",
      seccion: "A",
      representante: "Ana Martínez",
      telefonoRepresentante: "0424-4445555",
      correoRepresentante: "ana.martinez@email.com",
      estado: "graduado",
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterGrado, setFilterGrado] = useState("");
  const [filterSeccion, setFilterSeccion] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState<FormData>({
    nombre: "",
    apellido: "",
    cedula: "",
    fechaNacimiento: "",
    grado: "",
    seccion: "",
    representante: "",
    telefonoRepresentante: "",
    correoRepresentante: "",
    estado: "activo",
  });

  const filteredEstudiantes = estudiantes.filter((est) => {
    const matchSearch =
      est.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      est.apellido.toLowerCase().includes(searchTerm.toLowerCase()) ||
      est.cedula.toLowerCase().includes(searchTerm.toLowerCase());

    const matchGrado = !filterGrado || est.grado === filterGrado;
    const matchSeccion = !filterSeccion || est.seccion === filterSeccion;

    return matchSearch && matchGrado && matchSeccion;
  });

  const handleOpenModal = (estudiante?: Estudiante) => {
    if (estudiante) {
      setEditingId(estudiante.id);
      setFormData({
        nombre: estudiante.nombre,
        apellido: estudiante.apellido,
        cedula: estudiante.cedula,
        fechaNacimiento: estudiante.fechaNacimiento,
        grado: estudiante.grado,
        seccion: estudiante.seccion,
        representante: estudiante.representante,
        telefonoRepresentante: estudiante.telefonoRepresentante,
        correoRepresentante: estudiante.correoRepresentante,
        estado: estudiante.estado,
      });
    } else {
      setEditingId(null);
      setFormData({
        nombre: "",
        apellido: "",
        cedula: "",
        fechaNacimiento: "",
        grado: "",
        seccion: "",
        representante: "",
        telefonoRepresentante: "",
        correoRepresentante: "",
        estado: "activo",
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setFormData({
      nombre: "",
      apellido: "",
      cedula: "",
      fechaNacimiento: "",
      grado: "",
      seccion: "",
      representante: "",
      telefonoRepresentante: "",
      correoRepresentante: "",
      estado: "activo",
    });
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.nombre ||
      !formData.apellido ||
      !formData.cedula ||
      !formData.grado ||
      !formData.seccion
    ) {
      alert("Por favor completa todos los campos requeridos");
      return;
    }

    if (editingId) {
      setEstudiantes(
        estudiantes.map((est) =>
          est.id === editingId ? { ...est, ...formData } : est
        )
      );
    } else {
      const newEstudiante: Estudiante = {
        id: Math.max(...estudiantes.map((e) => e.id), 0) + 1,
        ...formData,
      };
      setEstudiantes([...estudiantes, newEstudiante]);
    }

    handleCloseModal();
  };

  const handleDelete = (id: number) => {
    if (confirm("¿Estás seguro de que deseas eliminar este estudiante?")) {
      setEstudiantes(estudiantes.filter((est) => est.id !== id));
    }
  };

  const handleClearFilters = () => {
    setSearchTerm("");
    setFilterGrado("");
    setFilterSeccion("");
  };

  const getEstadoColor = (estado: string) => {
    switch (estado) {
      case "activo":
        return "bg-success/20 text-success";
      case "graduado":
        return "bg-green-50 text-green-700 border border-green-200";
      case "retirado":
        return "bg-destructive/20 text-destructive";
      default:
        return "bg-muted text-muted-foreground";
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
              Gestión de Estudiantes
            </h1>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <span>Inicio</span>
            <ChevronRight className="w-4 h-4" />
            <span>Estudiantes</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8">
          {/* Filtros */}
          <div className="bg-card border border-border rounded-lg p-6 mb-6">
            <h3 className="font-semibold text-foreground mb-4">Filtros</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Grado */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Grado
                </label>
                <select
                  value={filterGrado}
                  onChange={(e) => setFilterGrado(e.target.value)}
                  className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Todos</option>
                  {GRADOS.map((grado) => (
                    <option key={grado} value={grado}>
                      {grado}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sección */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Sección
                </label>
                <select
                  value={filterSeccion}
                  onChange={(e) => setFilterSeccion(e.target.value)}
                  className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Todas</option>
                  {SECCIONES.map((seccion) => (
                    <option key={seccion} value={seccion}>
                      {seccion}
                    </option>
                  ))}
                </select>
              </div>

              {/* Búsqueda */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Buscar
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Cédula o nombre..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              {/* Botones */}
              <div className="flex gap-2 items-end">
                <button
                  onClick={handleClearFilters}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 border border-input rounded-md text-foreground hover:bg-secondary transition"
                >
                  <RotateCcw className="w-4 h-4" />
                  Limpiar
                </button>
              </div>
            </div>
          </div>

          {/* Toolbar */}
          <div className="flex justify-end mb-6">
            <button
              onClick={() => handleOpenModal()}
              className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition font-medium"
            >
              <Plus className="w-5 h-5" />
              Nuevo Estudiante
            </button>
          </div>

          {/* Table */}
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-secondary/30">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Cédula
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Nombre Completo
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Fecha de Nacimiento
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Grado/Sección
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Estado
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Acciones
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredEstudiantes.length > 0 ? (
                    filteredEstudiantes.map((estudiante) => (
                      <tr
                        key={estudiante.id}
                        className="hover:bg-secondary/50 transition-colors"
                      >
                        <td className="px-6 py-4 text-sm font-mono text-foreground">
                          {estudiante.cedula}
                        </td>
                        <td className="px-6 py-4 text-sm font-medium text-foreground">
                          {estudiante.nombre} {estudiante.apellido}
                        </td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">
                          {new Date(
                            estudiante.fechaNacimiento
                          ).toLocaleDateString("es-ES")}
                        </td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">
                          <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded text-xs font-medium">
                            {estudiante.grado} {estudiante.seccion}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getEstadoColor(
                              estudiante.estado
                            )}`}
                          >
                            {estudiante.estado === "activo" && "Activo"}
                            {estudiante.estado === "retirado" && "Retirado"}
                            {estudiante.estado === "graduado" && "Graduado"}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleOpenModal(estudiante)}
                              className="p-2 text-primary hover:bg-primary/10 rounded-md transition"
                              title="Editar"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDelete(estudiante.id)}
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
                      <td colSpan={6} className="px-6 py-8 text-center">
                        <p className="text-muted-foreground">
                          No se encontraron estudiantes
                        </p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="px-6 py-4 border-t border-border bg-secondary/20 text-sm text-muted-foreground">
              Mostrando {filteredEstudiantes.length} de {estudiantes.length}{" "}
              estudiantes
            </div>
          </div>
        </div>
      </main>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-card border-b border-border px-6 py-4">
              <h2 className="text-xl font-bold text-foreground">
                {editingId ? "Editar Estudiante" : "Nuevo Estudiante"}
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* Nombre */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Nombre *
                </label>
                <input
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleInputChange}
                  placeholder="Carlos"
                  className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Apellido */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Apellido *
                </label>
                <input
                  type="text"
                  name="apellido"
                  value={formData.apellido}
                  onChange={handleInputChange}
                  placeholder="López"
                  className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Cédula */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Cédula *
                </label>
                <input
                  type="text"
                  name="cedula"
                  value={formData.cedula}
                  onChange={handleInputChange}
                  placeholder="V-11111111"
                  className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Fecha de Nacimiento */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Fecha de Nacimiento *
                </label>
                <input
                  type="date"
                  name="fechaNacimiento"
                  value={formData.fechaNacimiento}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Grado */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Grado *
                </label>
                <select
                  name="grado"
                  value={formData.grado}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Selecciona grado</option>
                  {GRADOS.map((grado) => (
                    <option key={grado} value={grado}>
                      {grado}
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
                  name="seccion"
                  value={formData.seccion}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Selecciona sección</option>
                  {SECCIONES.map((seccion) => (
                    <option key={seccion} value={seccion}>
                      {seccion}
                    </option>
                  ))}
                </select>
              </div>

              {/* Representante */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Representante
                </label>
                <input
                  type="text"
                  name="representante"
                  value={formData.representante}
                  onChange={handleInputChange}
                  placeholder="Nombre del representante"
                  className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Teléfono Representante */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Teléfono Representante
                </label>
                <input
                  type="tel"
                  name="telefonoRepresentante"
                  value={formData.telefonoRepresentante}
                  onChange={handleInputChange}
                  placeholder="0412-1234567"
                  className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Correo Representante */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Correo Representante
                </label>
                <input
                  type="email"
                  name="correoRepresentante"
                  value={formData.correoRepresentante}
                  onChange={handleInputChange}
                  placeholder="correo@email.com"
                  className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Estado */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Estado
                </label>
                <select
                  name="estado"
                  value={formData.estado}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="activo">Activo</option>
                  <option value="retirado">Retirado</option>
                  <option value="graduado">Graduado</option>
                </select>
              </div>

              {/* Botones */}
              <div className="flex gap-3 pt-4 border-t border-border">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="flex-1 px-4 py-2.5 border border-input rounded-md text-foreground hover:bg-secondary transition"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2.5 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition font-medium"
                >
                  {editingId ? "Actualizar" : "Guardar"} Estudiante
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
