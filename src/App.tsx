import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Loader from './components/Loader';
import Home from './pages/Home';
import Travel from './pages/Travel';
import About from './pages/About';
import Pricing from './pages/Pricing';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import GenericLanding from './pages/GenericLanding';
import {
  SignUp,
  SignIn,
  PasswordReset,
  AccountGeneral,
  ErrorPage,
} from './pages/AuthPages';

function PageWrapper({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  return (
    <motion.div
      key={location.pathname}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  );
}

function AppRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageWrapper>
              <Home />
            </PageWrapper>
          }
        />
        <Route
          path="/travel"
          element={
            <PageWrapper>
              <Travel />
            </PageWrapper>
          }
        />
        <Route
          path="/about"
          element={
            <PageWrapper>
              <About />
            </PageWrapper>
          }
        />
        <Route
          path="/pricing"
          element={
            <PageWrapper>
              <Pricing />
            </PageWrapper>
          }
        />
        <Route
          path="/blog"
          element={
            <PageWrapper>
              <Blog />
            </PageWrapper>
          }
        />
        <Route
          path="/contact"
          element={
            <PageWrapper>
              <Contact />
            </PageWrapper>
          }
        />
        <Route path="/saas" element={<PageWrapper><GenericLanding page="saas" /></PageWrapper>} />
        <Route path="/startup" element={<PageWrapper><GenericLanding page="startup" /></PageWrapper>} />
        <Route path="/enterprise" element={<PageWrapper><GenericLanding page="enterprise" /></PageWrapper>} />
        <Route path="/e-learning" element={<PageWrapper><GenericLanding page="e-learning" /></PageWrapper>} />
        <Route path="/real-estate" element={<PageWrapper><GenericLanding page="real-estate" /></PageWrapper>} />
        <Route path="/logistics" element={<PageWrapper><GenericLanding page="logistics" /></PageWrapper>} />
        <Route path="/agency" element={<PageWrapper><GenericLanding page="agency" /></PageWrapper>} />
        <Route path="/signup" element={<PageWrapper><SignUp /></PageWrapper>} />
        <Route path="/signin" element={<PageWrapper><SignIn /></PageWrapper>} />
        <Route path="/password-reset" element={<PageWrapper><PasswordReset /></PageWrapper>} />
        <Route path="/account" element={<PageWrapper><AccountGeneral /></PageWrapper>} />
        <Route path="/error" element={<PageWrapper><ErrorPage /></PageWrapper>} />
        <Route path="*" element={<PageWrapper><ErrorPage /></PageWrapper>} />
      </Routes>
    </AnimatePresence>
  );
}

function AppContent() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <Loader onComplete={() => setLoading(false)} />}
      <div className={`transition-opacity duration-500 ${loading ? 'opacity-0' : 'opacity-100'}`}>
        <Navbar />
        <AppRoutes />
        <Footer />
      </div>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
