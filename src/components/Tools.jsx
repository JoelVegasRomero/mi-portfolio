import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useContent } from '../context/ContentContext';

function SkillBar({ name, level, color, delay }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="group">
      <div className="flex justify-between items-center mb-2">
        <span className="font-mono text-sm" style={{ color: 'var(--text-primary)' }}>
          {name}
        </span>
        <span
          className="font-mono text-xs transition-opacity duration-300"
          style={{ color, opacity: isInView ? 1 : 0 }}
        >
          {level}%
        </span>
      </div>
      <div className="skill-bar" style={{ borderRadius: 2 }}>
        <motion.div
          className="skill-bar-fill"
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: level / 100 } : { scaleX: 0 }}
          transition={{ duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] }}
          style={{ background: `linear-gradient(90deg, ${color}, ${color}88)` }}
        />
      </div>
    </div>
  );
}

function CategoryCard({ categoryKey, category, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      className="glass glass-hover p-8"
      style={{ borderRadius: 2 }}
      aria-label={`Categoría: ${category.label}`}
    >
      {/* Category header */}
      <div className="flex items-center gap-3 mb-8">
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: category.color,
            boxShadow: `0 0 8px ${category.color}`,
            flexShrink: 0,
          }}
          aria-hidden="true"
        />
        <h3
          className="font-mono text-xs uppercase tracking-widest"
          style={{ color: category.color }}
        >
          // {category.label}
        </h3>
      </div>

      {/* Skills */}
      <div className="space-y-5">
        {category.items.map((skill, i) => (
          <SkillBar
            key={skill.name}
            name={skill.name}
            level={skill.level}
            color={category.color}
            delay={index * 0.15 + i * 0.08}
          />
        ))}
      </div>
    </motion.div>
  );
}

export function Tools() {
  const { content } = useContent();
  const { tools } = content;

  return (
    <section
      aria-label="Stack técnico y habilidades"
      style={{ padding: 'var(--section-py) var(--section-px)', borderTop: '1px solid var(--border)' }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--accent-cyan)' }}>
            // 03. Stack
          </span>
          <h2
            className="font-sans font-black uppercase tracking-tighter mt-4 mb-4"
            style={{ fontSize: 'clamp(2.5rem, 7vw, 6rem)', lineHeight: 1.15 }}
          >
            STACK{' '}
            <span style={{ color: 'transparent', WebkitTextStroke: '1px var(--border-accent)' }}>
              TÉCNICO
            </span>
          </h2>
          <p className="mt-4 font-mono text-xs max-w-md" style={{ color: 'var(--text-muted)' }}>
            Herramientas forjadas en producción. Sin frameworks trendy por el simple hecho de existir.
          </p>
        </motion.div>

        {/* Category cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Object.entries(tools).map(([key, category], i) => (
            <CategoryCard key={key} categoryKey={key} category={category} index={i} />
          ))}
        </div>

        {/* Terminal note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-8 p-4 glass"
          style={{ borderRadius: 2, borderLeft: '2px solid var(--accent-cyan)' }}
        >
          <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
            <span style={{ color: 'var(--accent-cyan)' }}>$</span>{' '}
            <span style={{ color: 'var(--accent-green)' }}>note:</span>{' '}
            Los porcentajes representan confianza operacional en proyectos reales, no autoevaluación subjetiva.
          </p>
        </motion.div>
      </div>
    </section>
  );
}