import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Redirect, Route, Router, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import CaseIA from "./pages/CaseIA";

const basePath = import.meta.env.BASE_URL !== "/" ? import.meta.env.BASE_URL.replace(/\/$/, "") : undefined;

function AppRouter() {
  return (
    <Router base={basePath}>
      <Switch>
      <Route path="/" component={Home} />
      <Route path="/case-ia" component={CaseIA} />
      {/* Links antigos de cases que saíram do site */}
      <Route path="/case-portfolio"><Redirect to="/" replace /></Route>
      <Route path="/case-okrs"><Redirect to="/" replace /></Route>
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
    </Router>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <AppRouter />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
