import React, { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { useContent } from '../context/ContentContext';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const STATUS_COLORS = {
  production: 'var(--accent-green)',
  wip: '#f59e0b',
  archived: 'var(--text-muted)',
};

const STATUS_LABELS = {
  production: 'EN PRODUCCIÓN',
  wip: 'EN DESARROLLO',
  archived: 'ARCHIVADO',
};

function ProjectCard({ project, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.article
      ref={ref}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="glass glass-hover group relative flex flex-col h-full"
      style={{ padding: '2rem', borderRadius: 2, minHeight: '280px' }}
      aria-label={`Proyecto: ${project.title}`}
    >
      {/* Status + year */}
      <div className="flex items-center justify-between mb-4">
        <span
          className="font-mono text-xs flex items-center gap-1.5"
          style={{ color: STATUS_COLORS[project.status] }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              background: STATUS_COLORS[project.status],
              display: 'inline-block',
              animation: project.status === 'production' ? 'pulse-glow 2s infinite' : 'none',
            }}
          />
          {STATUS_LABELS[project.status]}
        </span>
        <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
          {project.year}
        </span>
      </div>

      {/* Tech tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {project.tech.map((t) => (
          <span
            key={t}
            className="font-mono text-xs px-2 py-0.5"
            style={{
              border: '1px solid var(--border)',
              color: 'var(--accent-cyan)',
              borderRadius: 2,
            }}
          >
            {t}
          </span>
        ))}
      </div>

      {/* Title */}
      <h3
        className="font-sans font-bold mb-3 transition-all duration-300"
        style={{
          fontSize: 'clamp(1.1rem, 2vw, 1.4rem)',
          letterSpacing: '-0.02em',
          color: 'var(--text-primary)',
        }}
      >
        {project.title}
        {project.featured && (
          <span
            className="font-mono text-xs ml-2 px-1.5 py-0.5"
            style={{
              background: 'rgba(0,212,255,0.1)',
              border: '1px solid var(--border-accent)',
              color: 'var(--accent-cyan)',
              verticalAlign: 'middle',
              borderRadius: 2,
            }}
          >
            FEATURED
          </span>
        )}
      </h3>

      {/* Description */}
      <p
        className="text-sm leading-relaxed flex-grow"
        style={{ color: 'var(--text-secondary)' }}
      >
        {project.desc}
      </p>

      {/* Links */}
      <div className="flex gap-3 mt-6 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ver código de ${project.title} en GitHub`}
            className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest transition-colors duration-200"
            style={{ color: 'var(--text-muted)' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-cyan)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
          >
            <FaGithub size={12} aria-hidden="true" />
            Código
          </a>
        )}
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ver demo de ${project.title}`}
            className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest transition-colors duration-200"
            style={{ color: 'var(--text-muted)' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-green)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
          >
            <ExternalLink size={12} aria-hidden="true" />
            Demo
          </a>
        )}
      </div>
    </motion.article>
  );
}

export function ProjectSection() {
  const { content } = useContent();
  const { projects } = content;
  const [filter, setFilter] = useState('All');

  const allTechs = ['All', ...new Set(projects.flatMap((p) => p.tech))];
  const filtered = filter === 'All' ? projects : projects.filter((p) => p.tech.includes(filter));

  return (
    <section
      aria-label="Proyectos"
      style={{ padding: 'var(--section-py) var(--section-px)', borderTop: '1px solid var(--border)' }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <span className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--accent-cyan)' }}>
            // 02. Work
          </span>
          <h2
            className="font-sans font-black uppercase tracking-tighter mt-4 mb-8"
            style={{ fontSize: 'clamp(2.5rem, 7vw, 6rem)', lineHeight: 1.15 }}
          >
            PROYECTOS
          </h2>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-2 mb-8"
          role="group"
          aria-label="Filtros de tecnología"
        >
          {allTechs.map((tech) => (
            <button
              key={tech}
              onClick={() => setFilter(tech)}
              aria-pressed={filter === tech}
              className="font-mono text-xs px-3 py-1.5 uppercase tracking-widest transition-all duration-200"
              style={{
                border: `1px solid ${filter === tech ? 'var(--accent-cyan)' : 'var(--border)'}`,
                color: filter === tech ? 'var(--accent-cyan)' : 'var(--text-muted)',
                background: filter === tech ? 'rgba(0,212,255,0.08)' : 'transparent',
                borderRadius: 2,
                cursor: 'pointer',
              }}
            >
              {tech}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="font-mono text-sm" style={{ color: 'var(--text-muted)' }}>
              // No se encontraron proyectos con este filtro
            </p>
          </div>
        )}
      </div>
    </section>
  );
}