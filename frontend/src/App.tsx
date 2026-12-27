import { Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/auth-provider";
import SignUpPage from "@/pages/sign-up-page";
import LoginPage from "./pages/login-page";
import { DashboardPage } from "./pages/dashboard-page";
import { Toaster } from "@/components/ui/sonner";
import { AnalyticsPage } from "./pages/analytics-page";
import { ProtectedRoute } from "./components/protected-route";
import { NotFoundPage } from "./pages/not-found-page";

function App() {
  return (
    <AuthProvider>
      <Toaster />
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<SignUpPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;
