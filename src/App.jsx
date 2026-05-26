import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSun, FiMoon, FiMenu, FiX, FiTerminal } from 'react-icons/fi';

import SmoothScroll from './components/SmoothScroll';
import { HomeSection } from './components/HomeSection';
import { AboutMe } from './components/AboutMe';
import { ProjectSection } from './components/ProjectSection';
import { Tools } from './components/Tools';
import { LibraryAndSocial } from './components/LibraryAndSocial';
import ContactSection from './components/ContactSection';
import { AdminPanel, AdminLogin } from './components/AdminPanel';
import { ContentProvider } from './context/ContentContext';
import { ExperienceSection } from './components/ExperienceSection'; // Asegúrate de importar esto
import FloatingNav from './components/FloatingNav';
const SECTIONS = [
  { id: 'Home', label: 'Home' },
  { id: 'Sobre Mi', label: 'Sobre Mí' },
  { id: 'Experiencia', label: 'Experiencia' }, // <--- AÑADIDO
  { id: 'Proyectos', label: 'Proyectos' },
  { id: 'Herramientas', label: 'Stack' },
  { id: 'Biblioteca', label: 'Biblioteca' },
  { id: 'Contacto', label: 'Contacto' },
];

function NavBar({ activeSection, onSelect, darkMode, onToggleDark }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-6 py-6 pointer-events-none">
        <div className="max-w-6xl mx-auto flex items-center justify-between pointer-events-auto">
          {/* Logo Area */}
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 flex items-center justify-center transition-colors"
              style={{
                background: 'var(--bg-card)',
                backdropFilter: 'blur(12px)',
                border: '1px solid var(--border)',
                borderRadius: 4,
              }}
            >
              <FiTerminal size={16} style={{ color: 'var(--accent-cyan)' }} />
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="font-mono text-sm font-bold tracking-widest leading-none" style={{ color: 'var(--text-primary)' }}>
                JOEL.SYS
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.2em]" style={{ color: 'var(--text-muted)' }}>
                v2.0.26
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav
            className="hidden md:flex items-center gap-2 px-3 py-2 transition-colors"
            style={{
              background: 'var(--bg-card)',
              backdropFilter: 'blur(16px)',
              border: '1px solid var(--border)',
              borderRadius: 100,
              boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
            }}
            aria-label="Navegación principal desktop"
          >
            {SECTIONS.map((section) => {
              const isActive = activeSection === section.id;
              return (
                <button
                  key={section.id}
                  onClick={() => onSelect(section.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className="relative px-5 py-2 font-mono text-xs uppercase tracking-widest transition-all duration-300"
                  style={{
                    borderRadius: 100,
                    background: isActive ? 'var(--accent-cyan)' : 'transparent',
                    color: isActive ? '#000' : 'var(--text-secondary)',
                    boxShadow: isActive ? '0 0 15px rgba(0, 212, 255, 0.4)' : 'none',
                    fontWeight: isActive ? 700 : 400,
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) e.currentTarget.style.color = 'var(--text-primary)';
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) e.currentTarget.style.color = 'var(--text-secondary)';
                  }}
                >
                  {section.label}
                </button>
              );
            })}
          </nav>

          {/* Actions (Dark Mode + Hamburger) */}
          <div className="flex items-center gap-3">
            <button
              onClick={onToggleDark}
              className="w-10 h-10 flex items-center justify-center transition-colors duration-300"
              style={{
                background: 'var(--bg-card)',
                backdropFilter: 'blur(12px)',
                border: '1px solid var(--border)',
                borderRadius: '50%',
                color: 'var(--text-secondary)',
              }}
              aria-label={darkMode ? 'Activar modo claro' : 'Activar modo oscuro'}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--accent-cyan)';
                e.currentTarget.style.color = 'var(--accent-cyan)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border)';
                e.currentTarget.style.color = 'var(--text-secondary)';
              }}
            >
              {darkMode ? <FiSun size={15} /> : <FiMoon size={15} />}
            </button>

            <button
              onClick={() => setIsOpen(true)}
              className="md:hidden w-10 h-10 flex items-center justify-center transition-colors duration-300"
              style={{
                background: 'var(--bg-card)',
                backdropFilter: 'blur(12px)',
                border: '1px solid var(--border)',
                borderRadius: '50%',
                color: 'var(--text-secondary)',
              }}
              aria-label="Abrir menú"
            >
              <FiMenu size={16} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] flex flex-col justify-center px-8"
            style={{
              background: 'rgba(5, 5, 5, 0.95)',
              backdropFilter: 'blur(16px)',
            }}
          >
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-8 right-6 w-12 h-12 flex items-center justify-center"
              style={{
                border: '1px solid var(--border)',
                borderRadius: '50%',
                color: 'var(--text-primary)',
              }}
              aria-label="Cerrar menú"
            >
              <FiX size={20} />
            </button>

            <div className="flex flex-col gap-6 max-w-sm mx-auto w-full">
              <span className="font-mono text-xs uppercase tracking-widest mb-4" style={{ color: 'var(--accent-cyan)' }}>
                // Navegación
              </span>
              {SECTIONS.map((section, i) => {
                const isActive = activeSection === section.id;
                return (
                  <motion.button
                    key={section.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 + 0.1 }}
                    onClick={() => {
                      onSelect(section.id);
                      setIsOpen(false);
                    }}
                    className="text-left font-sans font-black uppercase tracking-tighter"
                    style={{
                      fontSize: 'clamp(2.5rem, 10vw, 4rem)',
                      lineHeight: 1,
                      color: isActive ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                      WebkitTextStroke: isActive ? 'none' : '1px var(--border-accent)',
                    }}
                  >
                    {section.label}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function AppInner() {
  // 1. ESTADOS: Declarados primero
  const [activeSection, setActiveSection] = useState('Home');
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('portfolio-theme');
      if (stored) return stored === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return true;
  });
  const [adminState, setAdminState] = useState('closed');

  // 2. EFECTOS Y LOGICA
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('portfolio-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('portfolio-theme', 'light');
    }
  }, [darkMode]);

  const handleKeyDown = useCallback((e) => {
    if (e.ctrlKey && e.shiftKey && e.key === 'A') {
      e.preventDefault();
      setAdminState((s) => (s === 'closed' ? 'login' : 'closed'));
    }
    if (e.key === 'Escape' && adminState !== 'closed') {
      setAdminState('closed');
    }
  }, [adminState]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // 3. RENDERIZADO
  return (
    <SmoothScroll>
      <div className="min-h-screen transition-colors duration-500" style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
        
     
        <main id="main-content">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
            >
              {activeSection === 'Home' && <HomeSection />}
              {activeSection === 'Sobre Mi' && <AboutMe />}
              {activeSection === 'Experiencia' && <ExperienceSection />}
              {activeSection === 'Proyectos' && <ProjectSection />}
              {activeSection === 'Herramientas' && <Tools />}
              {activeSection === 'Biblioteca' && <LibraryAndSocial />}
              {activeSection === 'Contacto' && <ContactSection />}
            </motion.div>
          </AnimatePresence>
          <FloatingNav
            activeSection={activeSection}
            onSelect={setActiveSection}
            darkMode={darkMode}
            onToggleDark={() => setDarkMode((d) => !d)}
          />

        </main>

        {/* Signature + Admin Panel (sin cambios) */}
        <div className="fixed right-6 top-1/2 -translate-y-1/2 hidden lg:block pointer-events-none select-none">
           <p className="font-mono text-xs rotate-90 origin-right whitespace-nowrap" style={{ color: 'var(--text-muted)', letterSpacing: '0.4em', fontSize: '0.6rem' }}>
            ENGINEERED BY JOEL // 2026
           </p>
        </div>

        <AnimatePresence>
          {adminState === 'login' && <AdminLogin onSuccess={() => setAdminState('open')} onClose={() => setAdminState('closed')} />}
          {adminState === 'open' && <AdminPanel onClose={() => setAdminState('closed')} />}
        </AnimatePresence>
      </div>
    </SmoothScroll>
  );
  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <SmoothScroll>
      <div
        className="min-h-screen transition-colors duration-500"
        style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)' }}
      >
        <NavBar
          activeSection={activeSection}
          onSelect={setActiveSection}
          darkMode={darkMode}
          onToggleDark={() => setDarkMode((d) => !d)}
        />

        {/* Main content */}
        <main id="main-content">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
            >
              {activeSection === 'Home' && <HomeSection />}
              {activeSection === 'Sobre Mi' && <AboutMe />}
              {activeSection === 'Proyectos' && <ProjectSection />}
              {activeSection === 'Herramientas' && <Tools />}
              {activeSection === 'Biblioteca' && <LibraryAndSocial />}
              {activeSection === 'Contacto' && <ContactSection />}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Side signature */}
        <div
          className="fixed right-6 top-1/2 -translate-y-1/2 hidden lg:block pointer-events-none select-none"
          aria-hidden="true"
        >
          <p
            className="font-mono text-xs rotate-90 origin-right whitespace-nowrap"
            style={{
              color: 'var(--text-muted)',
              letterSpacing: '0.4em',
              fontSize: '0.6rem',
            }}
          >
            ENGINEERED BY JOEL // 2026
          </p>
        </div>

        {/* Admin panel with login */}
        <AnimatePresence>
          {adminState === 'login' && (
            <AdminLogin
              onSuccess={() => setAdminState('open')}
              onClose={() => setAdminState('closed')}
            />
          )}
          {adminState === 'open' && (
            <AdminPanel onClose={() => setAdminState('closed')} />
          )}
        </AnimatePresence>
      </div>
    </SmoothScroll>
  );
}

  


export default function App() {
  return (
    <ContentProvider>
      <AppInner />
    </ContentProvider>
  );
}