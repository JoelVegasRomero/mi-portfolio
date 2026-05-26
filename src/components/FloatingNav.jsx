import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSun, FiMoon, FiDownload, FiMenu, FiX } from 'react-icons/fi';

const SECTIONS = [
  { id: 'Home',         label: 'Home' },
  { id: 'Sobre Mi',     label: 'Sobre mí' },
  { id: 'Experiencia',  label: 'Experiencia' },
  { id: 'Proyectos',    label: 'Proyectos' },
  { id: 'Herramientas', label: 'Stack' },
  { id: 'Biblioteca',   label: 'Biblioteca' },
  { id: 'Contacto',     label: 'Contacto' },
];

export default function FloatingNav({ activeSection, onSelect, darkMode, onToggleDark }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [visible, setVisible]       = useState(true);
  const [lastY,   setLastY]         = useState(0);
  const [isMobile, setIsMobile]     = useState(() => window.innerWidth < 1080);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setVisible(y < lastY || y < 80);
      setLastY(y);
    };
    const onResize = () => setIsMobile(window.innerWidth < 1080);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [lastY]);

  const dk = darkMode;

  const iconBtn = {
    borderRadius: '50%', flexShrink: 0,
    border: dk ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)',
    background: 'transparent',
    color: dk ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)',
    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
    transition: 'color 0.15s, border-color 0.15s',
  };

  /* ── MOBILE ── */
  if (isMobile) {
    return (
      <>
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: visible ? 0 : 80, opacity: visible ? 1 : 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 32 }}
          style={{
            position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 100,
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '13px 20px',
            background: dk ? 'rgba(8,8,8,0.92)' : 'rgba(250,250,250,0.92)',
            backdropFilter: 'blur(20px)',
            borderTop: dk ? '1px solid rgba(255,255,255,0.07)' : '1px solid rgba(0,0,0,0.07)',
          }}
        >
          <span style={{
            fontFamily: 'monospace', fontSize: 11, fontWeight: 700,
            letterSpacing: '0.2em', textTransform: 'uppercase',
            color: dk ? 'rgba(255,255,255,0.88)' : '#000',
          }}>
            JOEL.SYS
          </span>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={onToggleDark} style={{ ...iconBtn, width: 36, height: 36 }}
              aria-label={dk ? 'Modo claro' : 'Modo oscuro'}>
              {dk ? <FiSun size={14} /> : <FiMoon size={14} />}
            </button>
            <button onClick={() => setMobileOpen(true)} style={{ ...iconBtn, width: 36, height: 36 }}
              aria-label="Abrir menú">
              <FiMenu size={15} />
            </button>
          </div>
        </motion.div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              style={{
                position: 'fixed', inset: 0, zIndex: 200,
                background: dk ? 'rgba(5,5,5,0.97)' : 'rgba(250,250,250,0.97)',
                backdropFilter: 'blur(20px)',
                display: 'flex', flexDirection: 'column', justifyContent: 'center',
                padding: '0 2rem',
              }}
            >
              <button onClick={() => setMobileOpen(false)} aria-label="Cerrar"
                style={{ ...iconBtn, position: 'absolute', top: 20, right: 20, width: 40, height: 40 }}>
                <FiX size={18} />
              </button>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <p style={{
                  fontFamily: 'monospace', fontSize: 10, letterSpacing: '0.25em',
                  textTransform: 'uppercase', marginBottom: 20,
                  color: dk ? 'rgba(255,255,255,0.25)' : 'rgba(0,0,0,0.25)',
                }}>// nav</p>
                {SECTIONS.map((s, i) => {
                  const active = activeSection === s.id;
                  return (
                    <motion.button key={s.id}
                      initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.035 + 0.05 }}
                      onClick={() => { onSelect(s.id); setMobileOpen(false); }}
                      style={{
                        textAlign: 'left', fontFamily: 'sans-serif', fontWeight: 900,
                        fontSize: 'clamp(2rem, 9vw, 3.5rem)', lineHeight: 1.1,
                        textTransform: 'uppercase', letterSpacing: '-0.02em',
                        color: active
                          ? dk ? '#fff' : '#000'
                          : dk ? 'rgba(255,255,255,0.13)' : 'rgba(0,0,0,0.13)',
                        background: 'none', border: 'none', cursor: 'pointer', padding: '3px 0',
                      }}
                    >{s.label}</motion.button>
                  );
                })}
                <motion.a href="/cv.pdf" download
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  transition={{ delay: SECTIONS.length * 0.035 + 0.1 }}
                  style={{
                    marginTop: 20, display: 'inline-flex', alignItems: 'center', gap: 8,
                    fontFamily: 'monospace', fontSize: 11, letterSpacing: '0.15em',
                    textTransform: 'uppercase', textDecoration: 'none',
                    color: dk ? 'rgba(255,255,255,0.32)' : 'rgba(0,0,0,0.32)', padding: '8px 0',
                  }}
                ><FiDownload size={13} /> Descargar CV</motion.a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </>
    );
  }

  /* ── DESKTOP PILL NAV ── */
  return (
    <motion.nav
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: visible ? 0 : 80, opacity: visible ? 1 : 0 }}
      transition={{ type: 'spring', stiffness: 320, damping: 32 }}
      aria-label="Navegación principal"
      style={{
        position: 'fixed',
        bottom: 28,
        left: 0,
        right: 0,
        marginLeft: 'auto',
        marginRight: 'auto',
        width: 'fit-content',
        maxWidth: 'calc(100vw - 32px)',
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        padding: '5px 6px',
        background: dk ? 'rgba(12,12,12,0.82)' : 'rgba(245,245,245,0.88)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        border: dk ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.09)',
        borderRadius: 999,
        boxShadow: dk
          ? '0 2px 24px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.04)'
          : '0 2px 24px rgba(0,0,0,0.08)',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
      }}
    >
      {SECTIONS.map((s) => {
        const active = activeSection === s.id;
        return (
          <button key={s.id} onClick={() => onSelect(s.id)}
            aria-current={active ? 'page' : undefined}
            style={{
              position: 'relative', padding: '7px 14px', borderRadius: 999,
              border: 'none', background: 'transparent',
              color: active
                ? dk ? 'rgba(255,255,255,0.92)' : 'rgba(0,0,0,0.9)'
                : dk ? 'rgba(255,255,255,0.36)' : 'rgba(0,0,0,0.36)',
              fontFamily: 'monospace', fontSize: 11,
              letterSpacing: '0.11em', textTransform: 'uppercase',
              whiteSpace: 'nowrap', cursor: 'pointer',
              fontWeight: active ? 600 : 400, transition: 'color 0.15s',
            }}
            onMouseEnter={(e) => {
              if (!active) e.currentTarget.style.color = dk ? 'rgba(255,255,255,0.72)' : 'rgba(0,0,0,0.72)';
            }}
            onMouseLeave={(e) => {
              if (!active) e.currentTarget.style.color = dk ? 'rgba(255,255,255,0.36)' : 'rgba(0,0,0,0.36)';
            }}
          >
            {active && (
              <motion.span layoutId="pill"
                style={{
                  position: 'absolute', inset: 0, borderRadius: 999,
                  background: dk ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.07)',
                  border: dk ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)',
                }}
                transition={{ type: 'spring', stiffness: 420, damping: 36 }}
              />
            )}
            <span style={{ position: 'relative', zIndex: 1 }}>{s.label}</span>
          </button>
        );
      })}

      <div style={{
        width: 1, height: 16, margin: '0 5px', flexShrink: 0,
        background: dk ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
      }} />

      <a href="/cv.pdf" download
        style={{
          display: 'flex', alignItems: 'center', gap: 5,
          padding: '7px 13px', borderRadius: 999,
          border: dk ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)',
          color: dk ? 'rgba(255,255,255,0.42)' : 'rgba(0,0,0,0.42)',
          fontFamily: 'monospace', fontSize: 11, letterSpacing: '0.11em',
          textTransform: 'uppercase', textDecoration: 'none', whiteSpace: 'nowrap',
          transition: 'color 0.15s, border-color 0.15s',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.color = dk ? 'rgba(255,255,255,0.85)' : 'rgba(0,0,0,0.85)';
          e.currentTarget.style.borderColor = dk ? 'rgba(255,255,255,0.28)' : 'rgba(0,0,0,0.28)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = dk ? 'rgba(255,255,255,0.42)' : 'rgba(0,0,0,0.42)';
          e.currentTarget.style.borderColor = dk ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)';
        }}
      >
        <FiDownload size={11} /> CV
      </a>

      <button onClick={onToggleDark} aria-label={dk ? 'Modo claro' : 'Modo oscuro'}
        style={{ ...iconBtn, width: 34, height: 34, marginLeft: 2 }}
        onMouseEnter={(e) => {
          e.currentTarget.style.color = dk ? 'rgba(255,255,255,0.85)' : 'rgba(0,0,0,0.85)';
          e.currentTarget.style.borderColor = dk ? 'rgba(255,255,255,0.28)' : 'rgba(0,0,0,0.28)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = dk ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)';
          e.currentTarget.style.borderColor = dk ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)';
        }}
      >
        {dk ? <FiSun size={13} /> : <FiMoon size={13} />}
      </button>
    </motion.nav>
  );
}