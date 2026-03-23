import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Conteudos from "./pages/Conteudos";
import Trilhas from "./pages/Trilhas";
import AoVivo from "./pages/AoVivo";
import Desafios from "./pages/Desafios";
import ProfilePage from "./pages/Profile";
import EditProfile from "./pages/EditProfile";
import Modulo from "./pages/Modulo";
import Networking from "./pages/Networking";
import NetworkingProfile from "./pages/NetworkingProfile";
import Insumos from "./pages/Insumos";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/conteudos" element={<Conteudos />} />
          <Route path="/trilhas" element={<Trilhas />} />
          <Route path="/ao-vivo" element={<AoVivo />} />
          <Route path="/desafios" element={<Desafios />} />
          <Route path="/insumos" element={<Insumos />} />
          <Route path="/networking" element={<Networking />} />
          <Route path="/networking/:username" element={<NetworkingProfile />} />
          <Route path="/modulo/:moduloId" element={<Modulo />} />
          <Route path="/perfil" element={<ProfilePage />} />
          <Route path="/perfil/editar" element={<EditProfile />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
