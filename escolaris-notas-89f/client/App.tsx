import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import AdminDocentes from "./pages/AdminDocentes";
import AdminEstudiantes from "./pages/AdminEstudiantes";
import AdminCarga from "./pages/AdminCarga";
import AdminMaterias from "./pages/AdminMaterias";
import AdminGrados from "./pages/AdminGrados";
import AdminConfiguracion from "./pages/AdminConfiguracion";
import DocenteMisClases from "./pages/DocenteMisClases";
import DocenteRegistroNotas from "./pages/DocenteRegistroNotas";
import HistorialNotas from "./pages/HistorialNotas";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Authentication */}
            <Route path="/" element={<Login />} />

            {/* Admin Routes */}
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/docentes" element={<AdminDocentes />} />
            <Route path="/admin/estudiantes" element={<AdminEstudiantes />} />
            <Route path="/admin/carga" element={<AdminCarga />} />
            <Route path="/admin/materias" element={<AdminMaterias />} />
            <Route path="/admin/grados" element={<AdminGrados />} />
            <Route
              path="/admin/configuracion"
              element={<AdminConfiguracion />}
            />

            {/* Teacher Routes */}
            <Route path="/docente/dashboard" element={<DocenteMisClases />} />
            <Route path="/docente/notas" element={<DocenteRegistroNotas />} />

            {/* Shared Routes */}
            <Route path="/historial-notas" element={<HistorialNotas />} />

            {/* 404 - Must be last */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}
