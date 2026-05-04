import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import LandingPage from './pages/LandingPage';
import GalleryPage from './pages/GalleryPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import CustomRequestPage from './pages/CustomRequestPage';
import ProductDetailPage from './pages/ProductDetailPage';

type Page = 'landing' | 'gallery' | 'about' | 'contact' | 'custom' | 'detail';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [pageParams, setPageParams] = useState<any>(null);

  const navigate = (page: string, params?: any) => {
    setCurrentPage(page as Page);
    setPageParams(params || null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onNavigate={navigate} />;
      case 'gallery':
        return <GalleryPage onNavigate={navigate} />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'custom':
        return <CustomRequestPage />;
      case 'detail':
        return <ProductDetailPage productId={pageParams?.id} onNavigate={navigate} />;
      default:
        return <LandingPage onNavigate={navigate} />;
    }
  };

  return (
    <div className="bg-[#FAF9F6] text-[#1A1A1A] font-sans selection:bg-[#E5D3B3] min-h-screen flex flex-col overflow-x-hidden">
      <Navbar onNavigate={navigate} currentPage={currentPage} />
      
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage + (pageParams?.id || '')}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}

