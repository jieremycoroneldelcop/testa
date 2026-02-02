import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  LayoutDashboard,
  Users,
  BookOpen,
  BarChart3,
  Settings,
  LogOut,
  ChevronDown,
  Layers,
  GraduationCap,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  icon: React.ReactNode;
  label: string;
  href: string;
}

interface SidebarProps {
  userName: string;
  userRole: "admin" | "docente";
  onLogout: () => void;
}

export default function Sidebar({
  userName,
  userRole,
  onLogout,
}: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const adminNavItems: NavItem[] = [
    {
      icon: <LayoutDashboard className="w-5 h-5" />,
      label: "Dashboard",
      href: "/admin/dashboard",
    },
    {
      icon: <Users className="w-5 h-5" />,
      label: "Gestión de Docentes",
      href: "/admin/docentes",
    },
    {
      icon: <BookOpen className="w-5 h-5" />,
      label: "Gestión de Estudiantes",
      href: "/admin/estudiantes",
    },
    {
      icon: <BarChart3 className="w-5 h-5" />,
      label: "Carga Académica",
      href: "/admin/carga",
    },
    {
      icon: <Layers className="w-5 h-5" />,
      label: "Gestión de Materias",
      href: "/admin/materias",
    },
    {
      icon: <GraduationCap className="w-5 h-5" />,
      label: "Gestión de Grados",
      href: "/admin/grados",
    },
    {
      icon: <BarChart3 className="w-5 h-5" />,
      label: "Historial de Notas",
      href: "/historial-notas",
    },
    {
      icon: <Settings className="w-5 h-5" />,
      label: "Configuración",
      href: "/admin/configuracion",
    },
  ];

  const docenteNavItems: NavItem[] = [
    {
      icon: <BookOpen className="w-5 h-5" />,
      label: "Mis Clases",
      href: "/docente/dashboard",
    },
    {
      icon: <BarChart3 className="w-5 h-5" />,
      label: "Registro de Notas",
      href: "/docente/notas",
    },
  ];

  const navItems = userRole === "admin" ? adminNavItems : docenteNavItems;

  const isActive = (href: string) => location.pathname === href;

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 md:hidden p-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Sidebar Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 h-screen w-64 bg-sidebar text-sidebar-foreground z-40 transform transition-transform duration-300 md:translate-x-0 md:relative md:z-auto",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b border-sidebar-border">
            <div className="text-white mb-2">
              <h1 className="text-2xl font-bold">Escolaris</h1>
              <p className="text-sm text-sidebar-accent">
                {userRole === "admin" ? "Panel Admin" : "Panel Docente"}
              </p>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                  isActive(item.href)
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent/30",
                )}
              >
                {item.icon}
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Footer */}
          <div className="border-t border-sidebar-border p-4 space-y-3">
            <div className="px-4 py-3 bg-sidebar-accent/20 rounded-lg">
              <p className="text-xs text-sidebar-accent uppercase font-semibold">
                Usuario
              </p>
              <p className="text-sm font-medium truncate">{userName}</p>
            </div>
            <button
              onClick={() => {
                onLogout();
                window.location.href = "/";
              }}
              className="w-full flex items-center gap-3 px-4 py-2 text-sm font-medium text-sidebar-foreground hover:bg-destructive hover:text-destructive-foreground rounded-lg transition-colors"
            >
              <LogOut className="w-5 h-5" />
              Cerrar Sesión
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
