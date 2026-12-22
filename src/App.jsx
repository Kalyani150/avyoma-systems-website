import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollManager from './components/ScrollManager';
import PageTransition from './components/PageTransition';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import BossOverview from './pages/BossOverview';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import { useReveal } from './hooks/useReveal';

export default function App() {
  const location = useLocation();
  useReveal();
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <ScrollManager />
      <PageTransition />
      <Navbar />
      <main id="main" key={location.pathname} className="page-transition">
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/boss" element={<BossOverview />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
