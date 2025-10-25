import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Problem from "./pages/Problem";
import Objectives from "./pages/Objectives";
import Methodology from "./pages/Methodology";
import Results from "./pages/Results";
import Demo from "./pages/Demo";
import Impact from "./pages/Impact";
import Team from "./pages/Team";
import Docs from "./pages/Docs";
import NotFoundUpdated from "./pages/NotFoundUpdated";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/problem" element={<Problem />} />
              <Route path="/objectives" element={<Objectives />} />
              <Route path="/methodology" element={<Methodology />} />
              <Route path="/results" element={<Results />} />
              <Route path="/demo" element={<Demo />} />
              <Route path="/impact" element={<Impact />} />
              <Route path="/team" element={<Team />} />
              <Route path="/docs" element={<Docs />} />
              {/* Catch-all 404 route */}
              <Route path="*" element={<NotFoundUpdated />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
