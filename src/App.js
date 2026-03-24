import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import OwnerDashboard from './pages/owner/OwnerDashboard';
import AssigneeDashboard from './pages/assignee/AssigneeDashboard';
import ProtectedRoute from './components/common/ProtectedRoute';
import './styles/global.css';

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/owner/dashboard"
            element={
              <ProtectedRoute allowedRole={0}>
                <OwnerDashboard />
              </ProtectedRoute>
            }
          />
          <Route path="/assignee/dashboard"
            element={
              <ProtectedRoute allowedRole={1}>
                <AssigneeDashboard />
              </ProtectedRoute>
            }
          />
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
