import Sidebar from "@/components/Sidebar";
import { ChevronRight, FileQuestion } from "lucide-react";

interface PlaceholderPageProps {
  title: string;
  description: string;
  userRole: "admin" | "docente";
}

export default function PlaceholderPage({
  title,
  description,
  userRole,
}: PlaceholderPageProps) {
  const handleLogout = () => {
    localStorage.clear();
  };

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <Sidebar
        userName={userRole === "admin" ? "Dr. Ramón García" : "Juan Pérez"}
        userRole={userRole}
        onLogout={handleLogout}
      />

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-card border-b border-border p-6 md:p-8">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-3xl font-bold text-foreground">{title}</h1>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <span>Inicio</span>
            <ChevronRight className="w-4 h-4" />
            <span>{title}</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8">
          <div className="bg-card border border-border rounded-lg p-8 flex flex-col items-center justify-center min-h-[400px]">
            <FileQuestion className="w-16 h-16 text-muted-foreground mb-4 opacity-50" />
            <h2 className="text-2xl font-bold text-foreground mb-2">
              {title}
            </h2>
            <p className="text-muted-foreground text-center max-w-md mb-6">
              {description}
            </p>
            <div className="bg-secondary/50 border border-secondary p-4 rounded-lg text-sm text-muted-foreground text-center max-w-md">
              <p className="font-medium mb-2">¿Quieres completar esta página?</p>
              <p>Continúa describiendo qué contenido necesita esta sección y la IA lo implementará.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
