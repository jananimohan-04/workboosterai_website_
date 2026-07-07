import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Platforms from "./pages/Platforms";
import Industries from "./pages/Industries";
import AIConsulting from "./pages/solutions/AIConsulting";
import CustomAISolutions from "./pages/solutions/CustomAISolutions";
import DedicatedAITeams from "./pages/solutions/DedicatedAITeams";

import Contact from "./pages/Contact";
import OurStory from "./pages/OurStory";
import TermsAndConditions from "./pages/TermsAndConditions";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Careers from "./pages/Careers";
import CareersAdmin from "./pages/CareersAdmin";
import AutomationOpportunities from "./pages/AutomationOpportunities";
import AutomationOpportunitiesAdmin from "./pages/AutomationOpportunitiesAdmin";
import NotFound from "./pages/NotFound";

import ScrollToAnchor from "./components/ScrollToAnchor";

const queryClient = new QueryClient();

const AppLayout = () => {
  const location = useLocation();
  const isLandingPage = location.pathname.startsWith("/automation-opportunities");

  return (
    <div className="flex flex-col min-h-screen">
      {!isLandingPage && <Navigation />}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/solutions/ai-consulting" element={<AIConsulting />} />
          <Route path="/solutions/custom-ai-solutions" element={<CustomAISolutions />} />
          <Route path="/solutions/dedicated-ai-engineering" element={<DedicatedAITeams />} />
          <Route path="/platforms" element={<Platforms />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/about" element={<OurStory />} />

          <Route path="/contact" element={<Contact />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/careers-admin" element={<CareersAdmin />} />
          <Route path="/automation-opportunities" element={<AutomationOpportunities />} />
          <Route path="/automation-opportunities-admin" element={<AutomationOpportunitiesAdmin />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!isLandingPage && <Footer />}
    </div>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <ScrollToAnchor />
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <AppLayout />
      </TooltipProvider>
    </BrowserRouter>
  </QueryClientProvider>
);

export default App;
