import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import AuthPage from './pages/AuthPage';
import OnboardingPage from './pages/OnboardingPage';
import DashboardPage from './pages/DashboardPage';
import ProgressPage from './pages/ProgressPage';
import AchievementsPage from './pages/AchievementsPage';
import ProfilePage from './pages/ProfilePage';
import NavBar from './components/layout/NavBar';
import { useAuth } from './hooks/useAuth';

function ShellLoader() {
  return (
    <div className="auth-page">
      <div className="auth-panel">
        <h2>Loading system</h2>
        <p className="subtle">Restoring your session and progress.</p>
      </div>
    </div>
  );
}

function App() {
  const { isAuthed, isOnboarded, isReady } = useAuth();
  const location = useLocation();
  const showNav = isAuthed && isOnboarded && !['/auth', '/onboarding'].includes(location.pathname);

  if (!isReady) return <ShellLoader />;

  return (
    <>
      <Routes>
        <Route path="/auth" element={!isAuthed ? <AuthPage /> : <Navigate to={isOnboarded ? '/dashboard' : '/onboarding'} replace />} />
        <Route path="/onboarding" element={isAuthed ? <OnboardingPage /> : <Navigate to="/auth" replace />} />
        <Route path="/dashboard" element={isAuthed && isOnboarded ? <DashboardPage /> : <Navigate to="/auth" replace />} />
        <Route path="/progress" element={isAuthed && isOnboarded ? <ProgressPage /> : <Navigate to="/auth" replace />} />
        <Route path="/achievements" element={isAuthed && isOnboarded ? <AchievementsPage /> : <Navigate to="/auth" replace />} />
        <Route path="/profile" element={isAuthed && isOnboarded ? <ProfilePage /> : <Navigate to="/auth" replace />} />
        <Route path="*" element={<Navigate to={isAuthed ? (isOnboarded ? '/dashboard' : '/onboarding') : '/auth'} replace />} />
      </Routes>
      {showNav && <NavBar />}
    </>
  );
}

export default App;
