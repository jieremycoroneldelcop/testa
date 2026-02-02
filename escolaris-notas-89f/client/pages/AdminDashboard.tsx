import { useState } from "react";
import { ChevronRight, Users, BookOpen, BarChart3, TrendingUp, TrendingDown } from "lucide-react";
import Sidebar from "@/components/Sidebar";

interface SummaryCard {
  title: string;
  value: number;
  change: number;
  icon: React.ReactNode;
  color: "blue" | "green" | "purple";
}

interface Activity {
  id: number;
  timestamp: string;
  action: string;
  user: string;
  details: string;
}

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const summaryCards: SummaryCard[] = [
    {
      title: "Total Estudiantes",
      value: 342,
      change: 12,
      icon: <Users className="w-8 h-8" />,
      color: "blue",
    },
    {
      title: "Total Docentes",
      value: 28,
      change: 2,
      icon: <BookOpen className="w-8 h-8" />,
      color: "green",
    },
    {
      title: "Materias Activas",
      value: 15,
      change: -1,
      icon: <BarChart3 className="w-8 h-8" />,
      color: "purple",
    },
  ];

  const activities: Activity[] = [
    {
      id: 1,
      timestamp: "2024-01-15 14:30",
      action: "Cargó notas",
      user: "Juan Pérez",
      details: "Matemática - 3ro A (28 estudiantes)",
    },
    {
      id: 2,
      timestamp: "2024-01-15 13:45",
      action: "Registró estudiante",
      user: "Admin Sistema",
      details: "Carlos López - 1ro B",
    },
    {
      id: 3,
      timestamp: "2024-01-15 12:20",
      action: "Actualizó docente",
      user: "Admin Sistema",
      details: "María González - Cambio de materia",
    },
    {
      id: 4,
      timestamp: "2024-01-15 11:15",
      action: "Asignó carga",
      user: "Admin Sistema",
      details: "Inglés - 5to C a Roberto Martínez",
    },
    {
      id: 5,
      timestamp: "2024-01-15 10:00",
      action: "Cargó notas",
      user: "Pedro García",
      details: "Historia - 4to B (30 estudiantes)",
    },
    {
      id: 6,
      timestamp: "2024-01-14 16:30",
      action: "Registró estudiante",
      user: "Admin Sistema",
      details: "Laura Fernández - 2do A",
    },
    {
      id: 7,
      timestamp: "2024-01-14 15:45",
      action: "Cargó notas",
      user: "Ana Rodríguez",
      details: "Física - 5to A (25 estudiantes)",
    },
    {
      id: 8,
      timestamp: "2024-01-14 14:20",
      action: "Cambió estado estudiante",
      user: "Admin Sistema",
      details: "Daniel López - Retirado",
    },
  ];

  const handleLogout = () => {
    localStorage.clear();
  };

  const getColorClasses = (color: string) => {
    const colors: Record<string, string> = {
      blue: "bg-blue-50 text-blue-700 border-blue-200",
      green: "bg-green-50 text-green-700 border-green-200",
      purple: "bg-purple-50 text-purple-700 border-purple-200",
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <Sidebar
        userName="Dr. Ramón García"
        userRole="admin"
        onLogout={handleLogout}
      />

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-card border-b border-border p-6 md:p-8">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-3xl font-bold text-foreground">Panel de Control</h1>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <span>Inicio</span>
            <ChevronRight className="w-4 h-4" />
            <span>Dashboard</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 space-y-8">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {summaryCards.map((card, index) => (
              <div
                key={index}
                className={`border rounded-lg p-6 ${getColorClasses(card.color)}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-sm font-medium opacity-75">{card.title}</p>
                    <p className="text-4xl font-bold mt-2">{card.value}</p>
                  </div>
                  <div className="opacity-50">{card.icon}</div>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  {card.change > 0 ? (
                    <>
                      <TrendingUp className="w-4 h-4" />
                      <span>+{card.change} vs mes anterior</span>
                    </>
                  ) : (
                    <>
                      <TrendingDown className="w-4 h-4" />
                      <span>{card.change} vs mes anterior</span>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Recent Activity */}
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-border bg-secondary/30">
              <h2 className="text-lg font-semibold text-foreground">
                Actividad Reciente
              </h2>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-secondary/20">
                    <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                      Fecha/Hora
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                      Acción
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                      Usuario
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                      Detalles
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {activities.map((activity) => (
                    <tr
                      key={activity.id}
                      className="hover:bg-secondary/50 transition-colors"
                    >
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {activity.timestamp}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium">
                          {activity.action}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-foreground">
                        {activity.user}
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {activity.details}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination info */}
            <div className="px-6 py-4 border-t border-border bg-secondary/20 text-sm text-muted-foreground">
              Mostrando 8 de 47 registros
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
