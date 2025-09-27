import { useState, useEffect } from "react";
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "./components/ThemeProvider";
import { Header } from "./components/Header";
import { LoginPage } from "./components/LoginPage";
import { EmployeeHome } from "./components/EmployeeHome";
import { AdminDashboard } from "./components/AdminDashboard";
import { MobileTabBar } from "./components/MobileTabBar";
import NotFound from "@/pages/not-found";

// Mock user data - todo: remove mock functionality
interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "staff";
  avatar?: string;
}

// Mock authentication state - todo: remove mock functionality
const mockUsers: Record<string, User> = {
  "admin@company.com": {
    id: "1",
    name: "Admin User",
    email: "admin@company.com",
    role: "admin",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face"
  },
  "john@company.com": {
    id: "2", 
    name: "John Doe",
    email: "john@company.com",
    role: "staff",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face"
  }
};

function AttendanceApp() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [location, setLocation] = useLocation();

  // Mock employee state - todo: remove mock functionality
  const [employeeState, setEmployeeState] = useState({
    isCheckedIn: false,
    lastCheckIn: undefined as string | undefined,
    lastCheckOut: "Yesterday, 5:30 PM",
    todayHours: "0h 0m"
  });

  // Mock admin data - todo: remove mock functionality
  const adminStats = {
    totalEmployees: 42,
    checkedInToday: 38,
    pendingApprovals: 3,
    avgHoursThisWeek: 41.2
  };

  const geofenceSettings = {
    latitude: 37.7749,
    longitude: -122.4194,
    radius: 100,
    address: "Main Office Building, San Francisco"
  };

  const handleLogin = async (email: string, password: string) => {
    setIsLoading(true);
    console.log(`Login attempt: ${email}`);
    
    // Mock authentication - todo: remove mock functionality
    setTimeout(() => {
      const foundUser = mockUsers[email];
      if (foundUser) {
        setUser(foundUser);
        setLocation(foundUser.role === "admin" ? "/admin" : "/");
        console.log(`Logged in as: ${foundUser.name} (${foundUser.role})`);
      } else {
        console.error("Invalid credentials");
      }
      setIsLoading(false);
    }, 1500);
  };

  const handleLogout = () => {
    console.log("User logged out");
    setUser(null);
    setLocation("/login");
  };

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
    if (!user && location !== "/login") {
      setLocation("/login");
    }
  }, [user, location, setLocation]);

  if (!user) {
    return (
      <Switch>
        <Route path="/login">
          <LoginPage onLogin={handleLogin} isLoading={isLoading} />
        </Route>
        <Route>
          <LoginPage onLogin={handleLogin} isLoading={isLoading} />
        </Route>
      </Switch>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header 
        user={user} 
        onLogout={handleLogout}
        onSettings={() => console.log("Settings clicked")}
      />
      
      <main className="container mx-auto px-4 py-6 pb-20 md:pb-6">
        <Switch>
          <Route path="/" exact>
            {user.role === "staff" ? (
              <EmployeeHome
                user={{
                  name: user.name,
                  ...employeeState
                }}
                isOnline={true}
                currentLocation="Office Building A, San Francisco"
                geofenceStatus="inside"
              />
            ) : (
              <AdminDashboard
                stats={adminStats}
                geofence={geofenceSettings}
                onUpdateGeofence={(settings) => {
                  console.log("Updated geofence:", settings);
                }}
                onViewReports={() => {
                  console.log("View reports clicked");
                }}
                onManageUsers={() => {
                  console.log("Manage users clicked");
                }}
              />
            )}
          </Route>
          
          <Route path="/admin">
            {user.role === "admin" ? (
              <AdminDashboard
                stats={adminStats}
                geofence={geofenceSettings}
                onUpdateGeofence={(settings) => {
                  console.log("Updated geofence:", settings);
                }}
                onViewReports={() => {
                  console.log("View reports clicked");
                }}
                onManageUsers={() => {
                  console.log("Manage users clicked");
                }}
              />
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
          <AttendanceApp />
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
