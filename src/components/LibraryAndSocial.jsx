import React from 'react';
import { motion } from 'framer-motion';
import { useContent } from '../context/ContentContext';
import { ExternalLink, Star } from 'lucide-react';
import { FaYoutube } from 'react-icons/fa';

function BookCard({ book, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      className="glass glass-hover group p-5"
      style={{ borderRadius: 2 }}
      aria-label={`Libro: ${book.title} de ${book.author}`}
    >
      <div className="flex items-start justify-between mb-2">
        <span
          className="font-mono text-xs px-2 py-0.5 uppercase"
          style={{
            border: '1px solid var(--border)',
            color: 'var(--accent-cyan)',
            borderRadius: 2,
          }}
        >
          {book.type}
        </span>
        <div className="flex gap-0.5" aria-label={`Valoración: ${book.rating} de 5`}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={10}
              fill={i < book.rating ? 'var(--accent-cyan)' : 'transparent'}
              stroke={i < book.rating ? 'var(--accent-cyan)' : 'var(--text-muted)'}
            />
          ))}
        </div>
      </div>
      <h4
        className="font-sans font-semibold mt-3 mb-1 tracking-tight"
        style={{ color: 'var(--text-primary)', fontSize: '1rem' }}
      >
        {book.title}
      </h4>
      <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
        {book.author}
      </p>
    </motion.div>
  );
}

function VideoCard({ video, index }) {
  return (
    <motion.a
      href={video.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ x: 6 }}
      className="group flex items-center gap-4 p-4 glass glass-hover"
      style={{ borderRadius: 2, textDecoration: 'none' }}
      aria-label={`Ver video: ${video.title}`}
    >
      <div
        className="flex-shrink-0 w-10 h-10 flex items-center justify-center"
        style={{
          border: '1px solid var(--border)',
          borderRadius: 2,
          color: '#ff4444',
        }}
        aria-hidden="true"
      >
        <FaYoutube size={16} />
      </div>
      <div className="flex-grow min-w-0">
        <h4
          className="font-sans text-sm font-medium truncate"
          style={{ color: 'var(--text-primary)' }}
        >
          {video.title}
        </h4>
        <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
          Watch on Channel →
        </span>
      </div>
      <ExternalLink
        size={12}
        className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
        style={{ color: 'var(--accent-cyan)' }}
        aria-hidden="true"
      />
    </motion.a>
  );
}

export function LibraryAndSocial() {
  const { content } = useContent();
  const { books, videos } = content;

  return (
    <section
      aria-label="Biblioteca y contenido"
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
            // 04. References
          </span>
          <h2
            className="font-sans font-black uppercase tracking-tighter mt-4 mb-8"
            style={{ fontSize: 'clamp(2.5rem, 7vw, 6rem)', lineHeight: 1.15 }}
          >
            BIBLIOTECA
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* BOOKS */}
          <div>
            <div
              className="flex items-center gap-3 mb-6"
              style={{ paddingBottom: '1rem', borderBottom: '1px solid var(--border)' }}
            >
              <h3 className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--text-secondary)' }}>
                // Libros Recomendados
              </h3>
              <span
                className="font-mono text-xs px-2 py-0.5"
                style={{ background: 'rgba(0,212,255,0.08)', border: '1px solid var(--border-accent)', color: 'var(--accent-cyan)', borderRadius: 2 }}
              >
                {books.length}
              </span>
            </div>
            <div className="space-y-3" role="list" aria-label="Lista de libros recomendados">
              {books.map((book, i) => (
                <div key={book.id} role="listitem">
                  <BookCard book={book} index={i} />
                </div>
              ))}
            </div>
          </div>

          {/* VIDEOS */}
          <div>
            <div
              className="flex items-center gap-3 mb-6"
              style={{ paddingBottom: '1rem', borderBottom: '1px solid var(--border)' }}
            >
              <h3 className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--text-secondary)' }}>
                // Contenido / YouTube
              </h3>
              <span
                className="font-mono text-xs px-2 py-0.5"
                style={{ background: 'rgba(255,68,68,0.08)', border: '1px solid rgba(255,68,68,0.2)', color: '#ff4444', borderRadius: 2 }}
              >
                {videos.length}
              </span>
            </div>
            <div className="space-y-3" role="list" aria-label="Lista de videos de YouTube">
              {videos.map((video, i) => (
                <div key={video.id} role="listitem">
                  <VideoCard video={video} index={i} />
                </div>
              ))}
            </div>

            {/* CTA YouTube */}
            <motion.a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-6 flex items-center justify-center gap-2 py-3 font-mono text-xs uppercase tracking-widest transition-all duration-300"
              style={{
                border: '1px solid var(--border)',
                color: 'var(--text-muted)',
                textDecoration: 'none',
                borderRadius: 2,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#ff4444';
                e.currentTarget.style.color = '#ff4444';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border)';
                e.currentTarget.style.color = 'var(--text-muted)';
              }}
              aria-label="Ver canal de YouTube"
            >
              <FaYoutube size={14} aria-hidden="true" />
              Ver Canal Completo
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}