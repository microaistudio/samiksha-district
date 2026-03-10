/**
 * Samiksha Dashboard - Main App Entry
 * Updated with CMO Portal and Solution Architecture routes
 */
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ConfigProvider, App as AntdApp } from 'antd';
import { AuthProvider, useAuth } from './hooks/useAuth';
import AppLayout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Grievances from './pages/Grievances';
import Education from './pages/Education';
import Health from './pages/Health';
import Weather from './pages/Weather';
import MapView from './pages/MapView';
import UploadData from './pages/UploadData';
import Reports from './pages/Reports';
import SolutionArchitecture from './pages/SolutionArchitecture';
// CMO Portal imports
import CMOLayout from './components/cmo/CMOLayout';
import CMODashboard from './pages/cmo/CMODashboard';
import DistrictComparison from './pages/cmo/DistrictComparison';
import StateAlerts from './pages/cmo/StateAlerts';
import './App.css';

// Protected Route wrapper
function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div className="app-loading">Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

// Theme configuration
const theme = {
  token: {
    colorPrimary: '#667eea',
    colorLink: '#667eea',
    borderRadius: 8,
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  },
};

function AppRoutes() {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route
        path="/login"
        element={
          isAuthenticated ? <Navigate to="/" replace /> : <Login />
        }
      />

      {/* District Dashboard (DC View) */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="education" element={<Education />} />
        <Route path="grievances" element={<Grievances />} />
        <Route path="health" element={<Health />} />
        <Route path="weather" element={<Weather />} />
        <Route path="map" element={<MapView />} />
        <Route path="upload" element={<UploadData />} />
        <Route path="reports" element={<Reports />} />
        <Route path="architecture" element={<SolutionArchitecture />} />
      </Route>

      {/* CMO Portal (State Level View) */}
      <Route
        path="/cmo"
        element={
          <ProtectedRoute>
            <CMOLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<CMODashboard />} />
        <Route path="comparison" element={<DistrictComparison />} />
        <Route path="reports" element={<Reports />} />
        <Route path="architecture" element={<SolutionArchitecture />} />
        <Route path="alerts" element={<StateAlerts />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <ConfigProvider theme={theme}>
      <AntdApp>
        <BrowserRouter>
          <AuthProvider>
            <AppRoutes />
          </AuthProvider>
        </BrowserRouter>
      </AntdApp>
    </ConfigProvider>
  );
}

