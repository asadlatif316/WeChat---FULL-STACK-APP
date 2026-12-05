import { Navigate, Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { Home, Login, Register } from './pages';
import { useAuthStore } from './store/useAuthStore';
import { useEffect, useState } from 'react';
import { PageLoader } from './components';
function App() {
  const { checkAuth, user, isCheckingAuth } = useAuthStore();
  const [showStartup, setShowStartup] = useState(true);
  useEffect(() => {
    const timer = window.setTimeout(() => setShowStartup(false), window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 650);
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => {
    checkAuth()
  }, [checkAuth])
  if (showStartup || isCheckingAuth) return <PageLoader />;
  return (
    <>
      <Routes>
        <Route
          path='/'
          element={user ? <Home /> : <Navigate to={'/login'} />}
        />
        <Route
          path='/login'
          element={!user ? <Login /> : <Navigate to={'/'} />}
        />
        <Route
          path='/register'
          element={!user ? <Register /> : <Navigate to={'/'} />}
        />
      </Routes>
      <Toaster />
    </>
  );
}

export default App;
