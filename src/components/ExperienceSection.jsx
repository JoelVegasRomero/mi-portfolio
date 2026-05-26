import React, { useState } from 'react';
import { motion } from 'framer-motion';

const JOBS = [
  {
    role: "Data Engineer",
    company: "ITeC",
    date: "2025 — Present",
    type: "FULL TIME",
    desc: "Diseño y ejecución de procesos ETL complejos sobre infraestructura Azure. Desarrollo de Agentes de Copilot para automatización de flujos de trabajo internos.",
    tech: ["Python", "SQL", "Azure", "Copilot"],
    stats: [
      { label: "Pipelines ETL", value: 6 },
      { label: "Agentes Copilot", value: 2 },
      { label: "Clouds", value: 1 },
    ],
    techColors: {
      Python: "#3B82F6",
      SQL:    "#10B981",
      Azure:  "#6366F1",
      Copilot:"#00d4ff",
    },
  },
  {
    role: "Becario Desarrollo",
    company: "GPA Innova",
    date: "2024 — 2025",
    type: "INTERNSHIP",
    desc: "Automatización de análisis de datos y procesamiento de archivos CSV mediante scripts Python. Reducción del tiempo de procesamiento manual.",
    tech: ["Python"],
    stats: [
      { label: "Archivos automatizados", value: 3 },
      { label: "Lenguajes", value: 1 },
    ],
    techColors: {
      Python: "#3B82F6",
    },
  },
];

const BAR_COLORS = ["#00d4ff", "#6366F1", "#10B981", "#F59E0B"];

export function ExperienceSection() {
  const [active, setActive] = useState(0);
  const job = JOBS[active];

  return (
    <section
      className="min-h-screen px-6 py-24"
      style={{ maxWidth: 1100, margin: '0 auto' }}
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ marginBottom: 56 }}
      >
        <p style={{
          fontFamily: 'monospace', fontSize: 11, letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--accent-cyan)', marginBottom: 12,
        }}>
          // experiencia_laboral
        </p>
        <h2 style={{
          fontFamily: 'sans-serif', fontWeight: 900,
          fontSize: 'clamp(2.5rem, 6vw, 5rem)',
          lineHeight: 1, letterSpacing: '-0.03em',
          color: 'var(--text-primary)',
        }}>
          Trayectoria
        </h2>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: 32, alignItems: 'start' }}>

        {/* LEFT — timeline selector */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {JOBS.map((j, i) => {
            const isActive = active === i;
            return (
              <motion.button
                key={i}
                onClick={() => setActive(i)}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 + 0.2 }}
                style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'flex-start',
                  padding: '20px 24px',
                  background: isActive ? 'var(--bg-card)' : 'transparent',
                  border: isActive
                    ? '1px solid var(--border)'
                    : '1px solid transparent',
                  borderRadius: 12,
                  cursor: 'pointer',
                  textAlign: 'left',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'background 0.2s, border-color 0.2s',
                  marginBottom: 8,
                }}
              >
                {isActive && (
                  <motion.div
                    layoutId="job-bg"
                    style={{
                      position: 'absolute', left: 0, top: 0, bottom: 0,
                      width: 3, background: 'var(--accent-cyan)',
                      borderRadius: '2px 0 0 2px',
                    }}
                  />
                )}
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                  <span style={{
                    fontFamily: 'monospace', fontSize: 9, letterSpacing: '0.2em',
                    textTransform: 'uppercase', padding: '2px 8px',
                    background: isActive ? 'rgba(0,212,255,0.1)' : 'var(--bg-card)',
                    border: isActive ? '1px solid rgba(0,212,255,0.25)' : '1px solid var(--border)',
                    borderRadius: 4,
                    color: isActive ? 'var(--accent-cyan)' : 'var(--text-muted)',
                  }}>
                    {j.type}
                  </span>
                  <span style={{
                    fontFamily: 'monospace', fontSize: 10,
                    color: 'var(--text-muted)', letterSpacing: '0.05em',
                  }}>
                    {j.date}
                  </span>
                </div>
                <p style={{
                  fontFamily: 'sans-serif', fontWeight: 800, fontSize: 18,
                  color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                  margin: 0, letterSpacing: '-0.01em',
                }}>
                  {j.role}
                </p>
                <p style={{
                  fontFamily: 'monospace', fontSize: 11, marginTop: 4,
                  color: isActive ? 'var(--accent-cyan)' : 'var(--text-muted)',
                  letterSpacing: '0.08em',
                }}>
                  {j.company}
                </p>
              </motion.button>
            );
          })}
        </div>

        {/* RIGHT — detail panel */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
          style={{ display: 'flex', flexDirection: 'column', gap: 24 }}
        >
          {/* Description card */}
          <div style={{
            padding: '28px 32px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 16,
          }}>
            <p style={{
              fontFamily: 'sans-serif', fontSize: 15, lineHeight: 1.75,
              color: 'var(--text-secondary)', margin: 0,
            }}>
              {job.desc}
            </p>
          </div>

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${job.stats.length}, 1fr)`, gap: 12 }}>
            {job.stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                style={{
                  padding: '20px 16px',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: 12,
                  textAlign: 'center',
                }}
              >
                <p style={{
                  fontFamily: 'monospace', fontWeight: 700,
                  fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                  color: 'var(--accent-cyan)', margin: 0, lineHeight: 1,
                }}>
                  {stat.value}
                </p>
                <p style={{
                  fontFamily: 'monospace', fontSize: 9, letterSpacing: '0.15em',
                  textTransform: 'uppercase', color: 'var(--text-muted)',
                  margin: '8px 0 0',
                }}>
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Tech stack bar chart */}
          <div style={{
            padding: '24px 28px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 16,
          }}>
            <p style={{
              fontFamily: 'monospace', fontSize: 9, letterSpacing: '0.2em',
              textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 20,
            }}>
              // tech_stack
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {job.tech.map((t, i) => {
                const widths = { Python: 95, SQL: 85, Azure: 80, Copilot: 70 };
                const w = widths[t] || 75;
                const color = job.techColors[t] || BAR_COLORS[i % BAR_COLORS.length];
                return (
                  <div key={t}>
                    <div style={{
                      display: 'flex', justifyContent: 'space-between',
                      marginBottom: 6,
                    }}>
                      <span style={{
                        fontFamily: 'monospace', fontSize: 11,
                        color: 'var(--text-secondary)', letterSpacing: '0.08em',
                      }}>{t}</span>
                      <span style={{
                        fontFamily: 'monospace', fontSize: 11,
                        color: 'var(--text-muted)',
                      }}>{w}%</span>
                    </div>
                    <div style={{
                      height: 4, background: 'var(--border)',
                      borderRadius: 99, overflow: 'hidden',
                    }}>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${w}%` }}
                        transition={{ duration: 0.7, delay: i * 0.1, ease: [0.19, 1, 0.22, 1] }}
                        style={{
                          height: '100%', borderRadius: 99,
                          background: color,
                          boxShadow: `0 0 8px ${color}55`,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tech pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {job.tech.map((t) => (
              <span key={t} style={{
                fontFamily: 'monospace', fontSize: 10, letterSpacing: '0.12em',
                textTransform: 'uppercase', padding: '6px 14px',
                background: 'var(--bg-card)',
                border: `1px solid ${job.techColors[t] || 'var(--border)'}33`,
                color: job.techColors[t] || 'var(--text-secondary)',
                borderRadius: 99,
              }}>
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}