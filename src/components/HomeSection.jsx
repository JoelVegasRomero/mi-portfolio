import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useContent } from '../context/ContentContext';

const ROLES = ['Data Engineer', 'AI Architect', 'System Thinker', 'Pipeline Builder'];

function TerminalLine({ text, delay = 0, color = 'var(--accent-green)' }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);
  return (
    <div
      className="font-mono text-xs flex items-center gap-2"
      style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.3s', color }}
    >
      <span style={{ color: 'var(--accent-cyan)' }}>$</span>
      <span>{text}</span>
      {visible && text.endsWith('...') && (
        <span style={{ animation: 'blink 1s step-end infinite', color: 'var(--accent-cyan)' }}>█</span>
      )}
    </div>
  );
}

function MatrixCanvas() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    const cols = Math.floor(canvas.width / 20);
    const drops = Array(cols).fill(1);
    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノ';
    let raf;
    function draw() {
      ctx.fillStyle = 'rgba(5,5,5,0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = 'rgba(0,212,255,0.15)';
      ctx.font = '14px JetBrains Mono, monospace';
      drops.forEach((y, i) => {
        const char = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(char, i * 20, y * 20);
        if (y * 20 > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      });
      raf = requestAnimationFrame(draw);
    }
    draw();
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 0.35 }}
      aria-hidden="true"
    />
  );
}

export function HomeSection() {
  const { content } = useContent();
  const { personalInfo } = content;
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayRole, setDisplayRole] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[roleIndex];
    let timeout;
    if (!isDeleting && displayRole.length < current.length) {
      timeout = setTimeout(() => setDisplayRole(current.slice(0, displayRole.length + 1)), 80);
    } else if (!isDeleting && displayRole.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayRole.length > 0) {
      timeout = setTimeout(() => setDisplayRole(displayRole.slice(0, -1)), 40);
    } else if (isDeleting && displayRole.length === 0) {
      setIsDeleting(false);
      setRoleIndex((i) => (i + 1) % ROLES.length);
    }
    return () => clearTimeout(timeout);
  }, [displayRole, isDeleting, roleIndex]);

  const socials = [
    { name: 'GitHub', url: personalInfo.github, label: 'Perfil de GitHub' },
    { name: 'LinkedIn', url: personalInfo.linkedin, label: 'Perfil de LinkedIn' },
    { name: 'Email', url: `mailto:${personalInfo.email}`, label: 'Enviar email' },
  ];

  return (
    <section
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ padding: '0 var(--section-px)' }}
      aria-label="Sección principal"
    >
      {/* Matrix background */}
      <MatrixCanvas />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 20% 50%, rgba(0,212,255,0.05) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(57,255,20,0.04) 0%, transparent 50%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto w-full">
        {/* Terminal header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 space-y-1"
        >
          <TerminalLine text="ssh joel@system.local -p 2026" delay={0} />
          <TerminalLine text="Autenticación exitosa. Bienvenido." delay={400} />
          <TerminalLine text="Cargando portfolio..." delay={800} />
        </motion.div>

        {/* Main name */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <h1
            className="font-sans font-black uppercase tracking-tighter"
            style={{
              fontSize: 'clamp(3.5rem, 11vw, 10rem)',
              lineHeight: 1.1,
            }}
          >
            <span style={{ color: 'var(--text-primary)' }}>JOEL</span>
            <br />
            <span
              style={{
                color: 'transparent',
                WebkitTextStroke: '1px rgba(255,255,255,0.15)',
                fontSize: '0.85em',
              }}
            >
              VEGAS
            </span>
            <br />
            <span
              style={{
                color: 'var(--accent-cyan)',
                fontSize: '0.45em',
                fontWeight: 400,
                letterSpacing: '0.05em',
                fontFamily: 'var(--font-mono)',
              }}
            >
              ROMERO
            </span>
          </h1>
        </motion.div>

        {/* Role typewriter */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.6, duration: 0.5 }}
          className="mt-10 flex items-center gap-4"
          aria-live="polite"
          aria-label={`Rol actual: ${ROLES[roleIndex]}`}
        >
          <span className="font-mono text-sm" style={{ color: 'var(--accent-cyan)' }}>
            &gt;_
          </span>
          <span
            className="font-mono font-medium"
            style={{ fontSize: 'clamp(1rem, 2.5vw, 1.5rem)', color: 'var(--accent-green)' }}
          >
            {displayRole}
            <span style={{ animation: 'blink 1s step-end infinite', color: 'var(--accent-cyan)' }}>█</span>
          </span>
        </motion.div>

        {/* Tagline + socials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.6 }}
          className="mt-16 flex flex-col md:flex-row gap-10 md:items-end justify-between"
        >
          <p
            className="max-w-md leading-relaxed"
            style={{
              color: 'var(--text-secondary)',
              fontSize: 'clamp(0.9rem, 1.5vw, 1.1rem)',
            }}
          >
            {personalInfo.tagline}
          </p>

          <div
            className="flex gap-6"
            style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem' }}
          >
            {socials.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target={link.name !== 'Email' ? '_blank' : undefined}
                rel="noopener noreferrer"
                aria-label={link.label}
                className="font-mono text-xs uppercase tracking-widest transition-all duration-300"
                style={{ color: 'var(--text-muted)' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'var(--accent-cyan)';
                  e.currentTarget.style.letterSpacing = '0.2em';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'var(--text-muted)';
                  e.currentTarget.style.letterSpacing = '0.1em';
                }}
              >
                [{link.name}]
              </a>
            ))}
            
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.4, duration: 0.6 }}
          className="mt-12 grid grid-cols-3 gap-4 max-w-sm"
          aria-label="Estadísticas"
        >
          {[
            { value: '21', label: 'años' },
            { value: '4+', label: 'proyectos' },
            { value: '3+', label: 'años exp.' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                className="font-mono font-bold"
                style={{ fontSize: '1.5rem', color: 'var(--accent-cyan)' }}
              >
                {stat.value}
              </div>
              <div className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="font-mono text-xs tracking-widest" style={{ color: 'var(--text-muted)' }}>
          SCROLL
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          style={{ width: 1, height: 32, background: 'linear-gradient(to bottom, var(--accent-cyan), transparent)' }}
        />
      </motion.div>
    </section>
  );
}