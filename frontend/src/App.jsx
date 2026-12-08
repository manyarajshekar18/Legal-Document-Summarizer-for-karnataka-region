import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { AnalysisProvider } from "./context/AnalysisContext";

import DashboardLayout from "./layouts/DashboardLayout";

import Login from "./pages/Login";
import Register from "./pages/Register";

import Dashboard from "./pages/Dashboard";
import Upload from "./pages/Upload";
import Summary from "./pages/Summary";
import Information from "./pages/Information";
import Clauses from "./pages/Clauses";
import RiskAnalysis from "./pages/RiskAnalysis";
import Assistant from "./pages/Assistant";
import Comparison from "./pages/Comparison";
import LegalRAG from "./pages/LegalRAG";
import GovernmentExplainer from "./pages/GovernmentExplainer";
import Notifications from "./pages/Notifications";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <AnalysisProvider>
      <BrowserRouter>
        <Routes>

          {/* =========================
              LOGIN
          ========================= */}

          <Route path="/" element={<Login />} />

          {/* =========================
              REGISTER
          ========================= */}

          <Route path="/register" element={<Register />} />

          {/* =========================
              PROTECTED APPLICATION
          ========================= */}

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />

            <Route
              path="upload"
              element={<Upload />}
            />

            <Route
              path="summary"
              element={<Summary />}
            />

            <Route
              path="information"
              element={<Information />}
            />

            <Route
              path="clauses"
              element={<Clauses />}
            />

            <Route
              path="risks"
              element={<RiskAnalysis />}
            />

            <Route
              path="assistant"
              element={<Assistant />}
            />

            <Route path="comparison" element={<Comparison />} />
            <Route path="legal-rag" element={<LegalRAG />} />
            <Route path="government-explainer" element={<GovernmentExplainer />} />
            <Route path="notifications" element={<Notifications />} />

          </Route>

          {/* =========================
              FALLBACK
          ========================= */}

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />

        </Routes>
      </BrowserRouter>
    </AnalysisProvider>
  );
}

export default App;