import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useContent } from '../context/ContentContext';

function StatCard({ value, label, delay }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ delay, duration: 0.5 }}
      className="glass glass-hover p-4 text-center"
      style={{ borderRadius: 2 }}
    >
      <div className="font-mono font-bold text-2xl" style={{ color: 'var(--accent-cyan)' }}>
        {value}
      </div>
      <div className="font-mono text-xs uppercase tracking-widest mt-1" style={{ color: 'var(--text-muted)' }}>
        {label}
      </div>
    </motion.div>
  );
}

function IdolCard({ idol, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="glass glass-hover p-5"
      style={{ borderRadius: 2 }}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="font-sans font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
            {idol.name}
          </h4>
          <span className="font-mono text-xs" style={{ color: 'var(--accent-cyan)' }}>
            // {idol.from}
          </span>
        </div>
        <span
          className="font-mono text-xs px-2 py-0.5"
          style={{ border: '1px solid var(--border)', color: 'var(--text-muted)' }}
        >
          {idol.trait}
        </span>
      </div>
      <p className="font-mono text-xs italic" style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
        "{idol.quote}"
      </p>
    </motion.div>
  );
}

export function AboutMe() {
  const { content } = useContent();
  const { personalInfo, idols } = content;

  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true });

  return (
    <section
      aria-label="Sobre mí"
      style={{ padding: 'var(--section-py) var(--section-px)', borderTop: '1px solid var(--border)' }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className="mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isHeaderInView ? { opacity: 1 } : {}}
            className="font-mono text-xs uppercase tracking-widest"
            style={{ color: 'var(--accent-cyan)' }}
          >
            // 01. Kernel / Sobre Mí
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-sans font-black uppercase tracking-tighter mt-4 mb-8"
            style={{ fontSize: 'clamp(2.5rem, 7vw, 6rem)', lineHeight: 1.15 }}
          >
            QUIÉN
            <br />
            <span style={{ color: 'transparent', WebkitTextStroke: '1px var(--border-accent)' }}>SOY YO</span>
          </motion.h2>
        </div>

        {/* Bio + stats */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <p
              className="font-sans leading-relaxed mb-8"
              style={{
                fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)',
                color: 'var(--text-secondary)',
                maxWidth: '65ch',
              }}
            >
              Ingeniero enfocado en la{' '}
              <span style={{ color: 'var(--accent-cyan)', fontStyle: 'italic' }}>pureza del dato</span> y la
              eficiencia algorítmica. Mi enfoque combina patrones de diseño clásicos con arquitecturas modernas de
              IA. Creo que el{' '}
              <span style={{ color: 'var(--accent-green)' }}>código limpio</span> no es un lujo, es una
              necesidad.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <h3
                  className="font-mono text-xs uppercase tracking-widest mb-4"
                  style={{ color: 'var(--accent-cyan)' }}
                >
                  // Principios
                </h3>
                <ul className="space-y-2">
                  {personalInfo.principles.map((p) => (
                    <li key={p} className="flex items-center gap-2 font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
                      <span style={{ color: 'var(--accent-green)' }}>▹</span> {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3
                  className="font-mono text-xs uppercase tracking-widest mb-4"
                  style={{ color: 'var(--accent-cyan)' }}
                >
                  // Actualmente
                </h3>
                <ul className="space-y-2">
                  {personalInfo.currently.map((c) => (
                    <li key={c} className="flex items-center gap-2 font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
                      <span style={{ color: 'var(--accent-green)' }}>▹</span> {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 lg:grid-cols-1 gap-3 content-start"
          >
            <StatCard value={`${personalInfo.age}`} label="años" delay={0} />
            <StatCard value="3+" label="años exp." delay={0.1} />
            <StatCard value="4+" label="proyectos" delay={0.2} />
            <StatCard value="España" label="ubicación" delay={0.3} />
          </motion.div>
        </div>

        {/* Divider */}
        <div
          className="flex items-center gap-4 mb-12"
          style={{ borderTop: '1px solid var(--border)', paddingTop: '3rem' }}
        >
          <span className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--accent-cyan)' }}>
            // Influencias
          </span>
          <div style={{ flex: 1, height: 1, background: 'var(--border)' }} aria-hidden="true" />
        </div>

        {/* Idols grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" role="list" aria-label="Ídolos e influencias">
          {idols.map((idol, i) => (
            <div key={idol.name} role="listitem">
              <IdolCard idol={idol} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}