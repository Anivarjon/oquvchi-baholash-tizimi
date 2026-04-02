import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index";
import WorkTypeSelect from "./pages/WorkTypeSelect";
import SubjectSelect from "./pages/SubjectSelect";
import GradeSelect from "./pages/GradeSelect";
import UploadAnswer from "./pages/UploadAnswer";
import ResultPage from "./pages/ResultPage";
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
          <Route path="/ish-turi" element={<WorkTypeSelect />} />
          <Route path="/fan-tanlash/:workType" element={<SubjectSelect />} />
          <Route path="/sinf-tanlash/:workType/:subject" element={<GradeSelect />} />
          <Route path="/yuklash/:workType/:subject/:grade" element={<UploadAnswer />} />
          <Route path="/natija" element={<ResultPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
