import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "./components/ThemeProvider";
import { Provider } from "react-redux";
import { store } from "./store";
import { useAppSelector, useAppDispatch } from "./store";
import { selectAuth, selectUser, selectAuthLoading, logout } from "./store/slices/authSlice";
import { getCurrentUser } from "./store/slices/authSlice";
import { selectIsCheckedIn, selectCurrentRecord } from "./store/slices/attendanceSlice";
import { selectAdminStats, selectGeofenceSettings } from "./store/slices/adminSlice";
import { Header } from "./components/Header";
import { LoginPage } from "./components/LoginPage";
import { EmployeeHome } from "./components/EmployeeHome";
import { AdminDashboard } from "./components/AdminDashboard";
import { MobileTabBar } from "./components/MobileTabBar";
import NotFound from "@/pages/not-found";
import { useEffect } from "react";

function AttendanceApp() {
  const user = useAppSelector(selectUser);
  const isLoading = useAppSelector(selectAuthLoading);
  const isCheckedIn = useAppSelector(selectIsCheckedIn);
  const currentRecord = useAppSelector(selectCurrentRecord);
  const adminStats = useAppSelector(selectAdminStats);
  const geofenceSettings = useAppSelector(selectGeofenceSettings);
  const dispatch = useAppDispatch();
  const [location, setLocation] = useLocation();

  const handleLogout = () => {
    dispatch(logout());
  };

  const getCurrentTab = () => {
    if (location === "/" || location === "") return "home";
    if (location === "/admin") return "dashboard";
    if (location === "/history") return "history";
    if (location === "/profile") return "profile";
    if (location === "/settings") return "settings";
    return "home";
  };

  // Initialize auth on app startup
  useEffect(() => {
    // Check if user has stored auth token
    const token = localStorage.getItem('token');
    if (token && !user) {
      dispatch(getCurrentUser());
    }
  }, [dispatch, user]);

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
          <LoginPage />
        </Route>
        <Route>
          <LoginPage />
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
          <Route path="/">
            {user.role === "staff" ? (
              <EmployeeHome 
                user={{
                  name: user.name,
                  lastCheckIn: currentRecord?.checkInTime || undefined,
                  lastCheckOut: currentRecord?.checkOutTime || undefined,
                  isCheckedIn: isCheckedIn,
                  todayHours: currentRecord?.totalHours || undefined
                }}
                isOnline={true}
                currentLocation="Office"
                geofenceStatus="inside"
              />
            ) : (
              <AdminDashboard 
                stats={adminStats || {
                  totalEmployees: 0,
                  checkedInToday: 0,
                  pendingApprovals: 0,
                  avgHoursThisWeek: 0
                }}
                geofence={geofenceSettings?.[0] || {
                  latitude: 0,
                  longitude: 0,
                  radius: 100,
                  address: "Not configured"
                }}
              />
            )}
          </Route>
          
          <Route path="/admin">
            {user.role === "admin" ? (
              <AdminDashboard 
                stats={adminStats || {
                  totalEmployees: 0,
                  checkedInToday: 0,
                  pendingApprovals: 0,
                  avgHoursThisWeek: 0
                }}
                geofence={geofenceSettings?.[0] || {
                  latitude: 0,
                  longitude: 0,
                  radius: 100,
                  address: "Not configured"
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
      <Provider store={store}>
        <ThemeProvider>
          <TooltipProvider>
            <AttendanceApp />
            <Toaster />
          </TooltipProvider>
        </ThemeProvider>
      </Provider>
    </QueryClientProvider>
  );
}

export default App;
