import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import { ChevronRight, Search, Plus, Edit, Trash2, Eye, EyeOff } from "lucide-react";

interface Docente {
  id: number;
  nombre: string;
  apellido: string;
  usuario: string;
  correo: string;
  estado: "activo" | "inactivo";
  cedula: string;
}

interface FormData {
  nombre: string;
  apellido: string;
  cedula: string;
  correo: string;
  usuario: string;
  contraseña: string;
  estado: boolean;
}

export default function AdminDocentes() {
  const [docentes, setDocentes] = useState<Docente[]>([
    {
      id: 1,
      nombre: "Juan",
      apellido: "Pérez",
      usuario: "jperez",
      correo: "juan.perez@escuela.edu",
      estado: "activo",
      cedula: "V-12345678",
    },
    {
      id: 2,
      nombre: "María",
      apellido: "González",
      usuario: "mgonzalez",
      correo: "maria.gonzalez@escuela.edu",
      estado: "activo",
      cedula: "V-87654321",
    },
    {
      id: 3,
      nombre: "Pedro",
      apellido: "García",
      usuario: "pgarcia",
      correo: "pedro.garcia@escuela.edu",
      estado: "activo",
      cedula: "V-11223344",
    },
    {
      id: 4,
      nombre: "Ana",
      apellido: "Rodríguez",
      usuario: "arodriguez",
      correo: "ana.rodriguez@escuela.edu",
      estado: "inactivo",
      cedula: "V-55667788",
    },
    {
      id: 5,
      nombre: "Roberto",
      apellido: "Martínez",
      usuario: "rmartinez",
      correo: "roberto.martinez@escuela.edu",
      estado: "activo",
      cedula: "V-99887766",
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    nombre: "",
    apellido: "",
    cedula: "",
    correo: "",
    usuario: "",
    contraseña: "",
    estado: true,
  });

  const filteredDocentes = docentes.filter(
    (doc) =>
      doc.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.apellido.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.usuario.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.correo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenModal = (docente?: Docente) => {
    if (docente) {
      setEditingId(docente.id);
      setFormData({
        nombre: docente.nombre,
        apellido: docente.apellido,
        cedula: docente.cedula,
        correo: docente.correo,
        usuario: docente.usuario,
        contraseña: "",
        estado: docente.estado === "activo",
      });
    } else {
      setEditingId(null);
      setFormData({
        nombre: "",
        apellido: "",
        cedula: "",
        correo: "",
        usuario: "",
        contraseña: generatePassword(),
        estado: true,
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
      correo: "",
      usuario: "",
      contraseña: "",
      estado: true,
    });
  };

  const generatePassword = () => {
    return Math.random().toString(36).substring(2, 10).toUpperCase();
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.nombre || !formData.apellido || !formData.cedula || !formData.correo) {
      alert("Por favor completa todos los campos requeridos");
      return;
    }

    if (editingId) {
      setDocentes(
        docentes.map((doc) =>
          doc.id === editingId
            ? {
                ...doc,
                nombre: formData.nombre,
                apellido: formData.apellido,
                cedula: formData.cedula,
                correo: formData.correo,
                usuario: formData.usuario,
                estado: formData.estado ? "activo" : "inactivo",
              }
            : doc
        )
      );
    } else {
      const newDocente: Docente = {
        id: Math.max(...docentes.map((d) => d.id), 0) + 1,
        nombre: formData.nombre,
        apellido: formData.apellido,
        cedula: formData.cedula,
        correo: formData.correo,
        usuario: formData.usuario,
        estado: formData.estado ? "activo" : "inactivo",
      };
      setDocentes([...docentes, newDocente]);
    }

    handleCloseModal();
  };

  const handleDelete = (id: number) => {
    if (confirm("¿Estás seguro de que deseas eliminar este docente?")) {
      setDocentes(docentes.filter((doc) => doc.id !== id));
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
              Gestión de Docentes
            </h1>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <span>Inicio</span>
            <ChevronRight className="w-4 h-4" />
            <span>Docentes</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Buscar por nombre, usuario o correo..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <button
              onClick={() => handleOpenModal()}
              className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition font-medium"
            >
              <Plus className="w-5 h-5" />
              Nuevo Docente
            </button>
          </div>

          {/* Table */}
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-secondary/30">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Nombre
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Apellido
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Usuario
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Correo Electrónico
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
                  {filteredDocentes.length > 0 ? (
                    filteredDocentes.map((docente) => (
                      <tr
                        key={docente.id}
                        className="hover:bg-secondary/50 transition-colors"
                      >
                        <td className="px-6 py-4 text-sm font-medium text-foreground">
                          {docente.nombre}
                        </td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">
                          {docente.apellido}
                        </td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">
                          {docente.usuario}
                        </td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">
                          {docente.correo}
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                              docente.estado === "activo"
                                ? "bg-success/20 text-success"
                                : "bg-muted text-muted-foreground"
                            }`}
                          >
                            {docente.estado === "activo"
                              ? "Activo"
                              : "Inactivo"}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleOpenModal(docente)}
                              className="p-2 text-primary hover:bg-primary/10 rounded-md transition"
                              title="Editar"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDelete(docente.id)}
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
                          No se encontraron docentes
                        </p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="px-6 py-4 border-t border-border bg-secondary/20 text-sm text-muted-foreground">
              Mostrando {filteredDocentes.length} de {docentes.length} docentes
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
                {editingId ? "Editar Docente" : "Nuevo Docente"}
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
                  placeholder="Juan"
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
                  placeholder="Pérez"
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
                  placeholder="V-12345678"
                  className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Correo */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Correo Electrónico *
                </label>
                <input
                  type="email"
                  name="correo"
                  value={formData.correo}
                  onChange={handleInputChange}
                  placeholder="correo@escuela.edu"
                  className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Usuario */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Usuario
                </label>
                <input
                  type="text"
                  name="usuario"
                  value={formData.usuario}
                  onChange={handleInputChange}
                  placeholder="jperez"
                  className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Contraseña */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Contraseña Temporal
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="contraseña"
                    value={formData.contraseña}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-muted-foreground hover:text-foreground transition"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setFormData((prev) => ({
                      ...prev,
                      contraseña: generatePassword(),
                    }))
                  }
                  className="mt-2 text-sm text-primary hover:underline"
                >
                  Generar contraseña
                </button>
              </div>

              {/* Estado */}
              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="estado"
                  name="estado"
                  checked={formData.estado}
                  onChange={handleInputChange}
                  className="w-4 h-4 text-primary rounded focus:ring-2 focus:ring-primary cursor-pointer"
                />
                <label
                  htmlFor="estado"
                  className="text-sm font-medium text-foreground cursor-pointer"
                >
                  Activo
                </label>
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
                  {editingId ? "Actualizar" : "Guardar"} Docente
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
