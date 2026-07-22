import { useState, useEffect } from 'react';
import { AuthProvider } from '@/context/AuthContext';
import { useAuth } from '@/hooks/useAuth';
import LandingPage from '@/pages/LandingPage';
import AuthPage from '@/pages/AuthPage';
import Dashboard from '@/pages/Dashboard';
import type { Page } from '@/types';

function AppContent() {
  const { user, signOut } = useAuth();
  const [page, setPage] = useState<Page>('landing');

  useEffect(() => {
    if (user && page !== 'dashboard') {
      setPage('dashboard');
    }
    if (!user && page === 'dashboard') {
      setPage('landing');
    }
  }, [user, page]);

  if (page === 'landing') {
    return (
      <LandingPage
        onGetStarted={() => setPage('auth')}
        onWatchDemo={() => setPage('auth')}
      />
    );
  }

  if (page === 'auth') {
    return (
      <AuthPage
        onSuccess={() => setPage('dashboard')}
        onBack={() => setPage('landing')}
      />
    );
  }

  return <Dashboard onSignOut={signOut} />;
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
