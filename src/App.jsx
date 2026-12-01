import { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Breadcrumbs from '@/components/Breadcrumbs';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Navbar from '@/components/Navbar';
import SplashScreen from '@/components/SplashScreen';
import { useContacts } from '@/context/ContactsContext';
import AboutPage from '@/pages/AboutPage';
import ContactDetailPage from '@/pages/ContactDetailPage';
import HomePage from '@/pages/HomePage';
import NotFoundPage from '@/pages/NotFoundPage';
import SearchPage from '@/pages/SearchPage';
import { initializeApp } from '@/utils/initializer';

export default function App() {
  const [isInitializing, setIsInitializing] = useState(true);
  const { error, loadContacts, clearError } = useContacts();
  const location = useLocation();

  useEffect(() => {
    let isMounted = true;
    initializeApp(3000).then((result) => {
      if (isMounted) setIsInitializing(result);
    });
    return () => { isMounted = false; };
  }, []);

  if (isInitializing && error) {
    return (
      <SplashScreen
        error={error}
        onRetry={() => { clearError(); loadContacts().catch(() => {}); }}
      />
    );
  }

  if (isInitializing) {
    return <SplashScreen isLoading />;
  }

  return (
    <div className="app-shell">
      <div className="app-container">
        <Header />
        <Navbar />
        <Breadcrumbs />
        {error && (
          <div className="global-error" role="status">
            <span>La agenda no pudo sincronizarse con la API.</span>
            <button className="text-button" type="button" onClick={() => loadContacts().catch(() => {})}>Reintentar</button>
          </div>
        )}
        <main className="main-content">
          <div key={`${location.pathname}${location.search}`} className="page-transition">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/contact/:id" element={<ContactDetailPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
}
