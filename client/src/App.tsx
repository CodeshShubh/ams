import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "./components/ThemeProvider";
import { AuthProvider, useAuthContext } from "./contexts/AuthContext";
import { Header } from "./components/Header";
import { LoginPage } from "./components/LoginPage";
import { EmployeeHome } from "./components/EmployeeHome";
import { AdminDashboard } from "./components/AdminDashboard";
import { MobileTabBar } from "./components/MobileTabBar";
import NotFound from "@/pages/not-found";
import { useEffect } from "react";

function AttendanceApp() {
  const { user, isLoading, login, logout, isAuthenticating } = useAuthContext();
  const [location, setLocation] = useLocation();

  const getCurrentTab = () => {
    if (location === "/" || location === "") return "home";
    if (location === "/admin") return "dashboard";
    if (location === "/history") return "history";
    if (location === "/profile") return "profile";
    if (location === "/settings") return "settings";
    return "home";
  };

  // Auto-redirect logic
  useEffect(() => {
    if (!isLoading && !user && location !== "/login") {
      setLocation("/login");
    }
  }, [user, location, setLocation, isLoading]);

  // Show loading spinner while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <Switch>
        <Route path="/login">
          <LoginPage onLogin={login} isLoading={isAuthenticating} />
        </Route>
        <Route>
          <LoginPage onLogin={login} isLoading={isAuthenticating} />
        </Route>
      </Switch>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header 
        user={user} 
        onLogout={logout}
        onSettings={() => console.log("Settings clicked")}
      />
      
      <main className="container mx-auto px-4 py-6 pb-20 md:pb-6">
        <Switch>
          <Route path="/" exact>
            {user.role === "staff" ? (
              <EmployeeHome />
            ) : (
              <AdminDashboard />
            )}
          </Route>
          
          <Route path="/admin">
            {user.role === "admin" ? (
              <AdminDashboard />
            ) : (
              <div className="text-center py-12">
                <h2 className="text-2xl font-bold text-muted-foreground">Access Denied</h2>
                <p className="text-muted-foreground mt-2">You don't have permission to view this page.</p>
              </div>
            )}
          </Route>
          
          <Route path="/history">
            <div className="text-center py-12">
              <h2 className="text-2xl font-bold">Attendance History</h2>
              <p className="text-muted-foreground mt-2">Detailed history view coming soon.</p>
            </div>
          </Route>
          
          <Route path="/profile">
            <div className="text-center py-12">
              <h2 className="text-2xl font-bold">Profile Settings</h2>
              <p className="text-muted-foreground mt-2">Profile management coming soon.</p>
            </div>
          </Route>
          
          <Route component={NotFound} />
        </Switch>
      </main>

      <MobileTabBar activeTab={getCurrentTab()} userRole={user.role} />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <AuthProvider>
            <AttendanceApp />
            <Toaster />
          </AuthProvider>
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
