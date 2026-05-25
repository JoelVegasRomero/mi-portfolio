import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useContent } from '../context/ContentContext';
import {
  X, Plus, Trash2, Save, RotateCcw, Lock, Eye, EyeOff, ShieldCheck,
  Code, Briefcase, BookOpen, User, Mail, Settings, ChevronDown, ChevronUp
} from 'lucide-react';

const ADMIN_PASSWORD = 'gilfoyle42'; // Cambiar desde el panel

// ─── MINI COMPONENTS ────────────────────────────────────────────

function AdminInput({ label, value, onChange, type = 'text', placeholder = '' }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
          {label}
        </label>
      )}
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="admin-input"
      />
    </div>
  );
}

function AdminTextarea({ label, value, onChange, rows = 3 }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
          {label}
        </label>
      )}
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        className="admin-input"
        style={{ resize: 'vertical' }}
      />
    </div>
  );
}

function SectionHeader({ icon: Icon, title, isOpen, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className="w-full flex items-center justify-between p-4 transition-colors"
      style={{
        borderBottom: '1px solid var(--border)',
        background: isOpen ? 'rgba(0,212,255,0.04)' : 'transparent',
      }}
    >
      <div className="flex items-center gap-3">
        <Icon size={14} style={{ color: 'var(--accent-cyan)' }} />
        <span className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--text-primary)' }}>
          {title}
        </span>
      </div>
      {isOpen ? (
        <ChevronUp size={14} style={{ color: 'var(--text-muted)' }} />
      ) : (
        <ChevronDown size={14} style={{ color: 'var(--text-muted)' }} />
      )}
    </button>
  );
}

// ─── SECTION EDITORS ────────────────────────────────────────────

function PersonalEditor({ data, onSave }) {
  const [form, setForm] = useState(data);
  const setField = (key) => (val) => setForm((p) => ({ ...p, [key]: val }));
  const setArray = (key) => (val) =>
    setForm((p) => ({ ...p, [key]: val.split('\n').filter(Boolean) }));

  return (
    <div className="p-5 space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <AdminInput label="Nombre" value={form.name} onChange={setField('name')} />
        <AdminInput label="Título" value={form.title} onChange={setField('title')} />
        <AdminInput label="Email" value={form.email} onChange={setField('email')} type="email" />
        <AdminInput label="Ubicación" value={form.location} onChange={setField('location')} />
        <AdminInput label="GitHub URL" value={form.github} onChange={setField('github')} />
        <AdminInput label="LinkedIn URL" value={form.linkedin} onChange={setField('linkedin')} />
      </div>
      <AdminTextarea label="Tagline" value={form.tagline} onChange={setField('tagline')} rows={2} />
      <AdminTextarea label="Bio" value={form.bio} onChange={setField('bio')} rows={3} />
      <AdminTextarea
        label="Principios (uno por línea)"
        value={form.principles?.join('\n') || ''}
        onChange={setArray('principles')}
        rows={4}
      />
      <AdminTextarea
        label="Actualmente (uno por línea)"
        value={form.currently?.join('\n') || ''}
        onChange={setArray('currently')}
        rows={3}
      />
      <button className="admin-btn admin-btn-primary" onClick={() => onSave(form)}>
        <Save size={12} style={{ display: 'inline', marginRight: 6 }} />
        Guardar Cambios
      </button>
    </div>
  );
}

function ProjectEditor({ projects, onSave }) {
  const [list, setList] = useState(projects);

  const update = (i, key, val) =>
    setList((p) => p.map((item, idx) => (idx === i ? { ...item, [key]: val } : item)));
  const updateTech = (i, val) =>
    update(i, 'tech', val.split(',').map((s) => s.trim()).filter(Boolean));
  const remove = (i) => setList((p) => p.filter((_, idx) => idx !== i));
  const add = () =>
    setList((p) => [
      ...p,
      { id: `p${Date.now()}`, title: 'Nuevo Proyecto', tech: [], desc: '', github: '#', live: null, status: 'wip', year: new Date().getFullYear(), featured: false },
    ]);

  return (
    <div className="p-5 space-y-6">
      {list.map((project, i) => (
        <div key={project.id} className="p-4 space-y-3" style={{ border: '1px solid var(--border)', borderRadius: 2 }}>
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-xs" style={{ color: 'var(--accent-cyan)' }}>
              Proyecto #{i + 1}
            </span>
            <button onClick={() => remove(i)} className="admin-btn" style={{ padding: '0.2rem 0.5rem', color: 'var(--accent-red)' }}>
              <Trash2 size={12} />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <AdminInput label="Título" value={project.title} onChange={(v) => update(i, 'title', v)} />
            <AdminInput label="Año" value={String(project.year)} onChange={(v) => update(i, 'year', Number(v))} type="number" />
            <AdminInput label="GitHub URL" value={project.github || ''} onChange={(v) => update(i, 'github', v)} />
            <AdminInput label="Live URL" value={project.live || ''} onChange={(v) => update(i, 'live', v || null)} />
          </div>
          <AdminInput
            label="Tecnologías (separadas por coma)"
            value={project.tech.join(', ')}
            onChange={(v) => updateTech(i, v)}
          />
          <AdminTextarea label="Descripción" value={project.desc} onChange={(v) => update(i, 'desc', v)} rows={2} />
          <div className="flex gap-4 items-center">
            <div className="flex flex-col gap-1">
              <label className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>Estado</label>
              <select
                value={project.status}
                onChange={(e) => update(i, 'status', e.target.value)}
                className="admin-input"
                style={{ width: 'auto' }}
              >
                <option value="production">Producción</option>
                <option value="wip">En Desarrollo</option>
                <option value="archived">Archivado</option>
              </select>
            </div>
            <label className="flex items-center gap-2 font-mono text-xs" style={{ color: 'var(--text-secondary)', marginTop: 18 }}>
              <input
                type="checkbox"
                checked={project.featured}
                onChange={(e) => update(i, 'featured', e.target.checked)}
              />
              Featured
            </label>
          </div>
        </div>
      ))}
      <div className="flex gap-3">
        <button className="admin-btn" onClick={add}>
          <Plus size={12} style={{ display: 'inline', marginRight: 6 }} />
          Añadir Proyecto
        </button>
        <button className="admin-btn admin-btn-primary" onClick={() => onSave(list)}>
          <Save size={12} style={{ display: 'inline', marginRight: 6 }} />
          Guardar Todo
        </button>
      </div>
    </div>
  );
}

function BookEditor({ books, onSave }) {
  const [list, setList] = useState(books);
  const update = (i, key, val) =>
    setList((p) => p.map((item, idx) => (idx === i ? { ...item, [key]: val } : item)));
  const remove = (i) => setList((p) => p.filter((_, idx) => idx !== i));
  const add = () =>
    setList((p) => [
      ...p,
      { id: `b${Date.now()}`, title: 'Nuevo Libro', author: 'Autor', type: 'Engineering', rating: 5 },
    ]);

  return (
    <div className="p-5 space-y-4">
      {list.map((book, i) => (
        <div key={book.id} className="p-4 space-y-3" style={{ border: '1px solid var(--border)', borderRadius: 2 }}>
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-xs" style={{ color: 'var(--accent-cyan)' }}>Libro #{i + 1}</span>
            <button onClick={() => remove(i)} className="admin-btn" style={{ padding: '0.2rem 0.5rem', color: 'var(--accent-red)' }}>
              <Trash2 size={12} />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <AdminInput label="Título" value={book.title} onChange={(v) => update(i, 'title', v)} />
            <AdminInput label="Autor" value={book.author} onChange={(v) => update(i, 'author', v)} />
            <AdminInput label="Tipo/Categoría" value={book.type} onChange={(v) => update(i, 'type', v)} />
            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>Rating (1-5)</label>
              <input
                type="range" min={1} max={5} value={book.rating}
                onChange={(e) => update(i, 'rating', Number(e.target.value))}
                className="w-full"
              />
              <span className="font-mono text-xs" style={{ color: 'var(--accent-cyan)' }}>{'★'.repeat(book.rating)}</span>
            </div>
          </div>
        </div>
      ))}
      <div className="flex gap-3">
        <button className="admin-btn" onClick={add}>
          <Plus size={12} style={{ display: 'inline', marginRight: 6 }} />
          Añadir Libro
        </button>
        <button className="admin-btn admin-btn-primary" onClick={() => onSave(list)}>
          <Save size={12} style={{ display: 'inline', marginRight: 6 }} />
          Guardar Todo
        </button>
      </div>
    </div>
  );
}

function SkillsEditor({ tools, onSave }) {
  const [data, setData] = useState(tools);

  const updateItem = (catKey, i, key, val) =>
    setData((prev) => ({
      ...prev,
      [catKey]: {
        ...prev[catKey],
        items: prev[catKey].items.map((item, idx) =>
          idx === i ? { ...item, [key]: val } : item
        ),
      },
    }));

  const removeItem = (catKey, i) =>
    setData((prev) => ({
      ...prev,
      [catKey]: {
        ...prev[catKey],
        items: prev[catKey].items.filter((_, idx) => idx !== i),
      },
    }));

  const addItem = (catKey) =>
    setData((prev) => ({
      ...prev,
      [catKey]: {
        ...prev[catKey],
        items: [...prev[catKey].items, { name: 'Nueva Herramienta', level: 70 }],
      },
    }));

  return (
    <div className="p-5 space-y-6">
      {Object.entries(data).map(([catKey, cat]) => (
        <div key={catKey} style={{ border: '1px solid var(--border)', borderRadius: 2 }}>
          <div className="p-3" style={{ borderBottom: '1px solid var(--border)', background: 'rgba(0,212,255,0.04)' }}>
            <span className="font-mono text-xs uppercase tracking-widest" style={{ color: cat.color }}>
              // {cat.label}
            </span>
          </div>
          <div className="p-4 space-y-3">
            {cat.items.map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <input
                  type="text"
                  value={item.name}
                  onChange={(e) => updateItem(catKey, i, 'name', e.target.value)}
                  className="admin-input flex-grow"
                />
                <input
                  type="number"
                  value={item.level}
                  min={0} max={100}
                  onChange={(e) => updateItem(catKey, i, 'level', Number(e.target.value))}
                  className="admin-input"
                  style={{ width: 70 }}
                />
                <span className="font-mono text-xs w-8" style={{ color: 'var(--text-muted)' }}>%</span>
                <button onClick={() => removeItem(catKey, i)} className="admin-btn" style={{ padding: '0.2rem 0.5rem', color: 'var(--accent-red)', flexShrink: 0 }}>
                  <Trash2 size={11} />
                </button>
              </div>
            ))}
            <button className="admin-btn" onClick={() => addItem(catKey)}>
              <Plus size={11} style={{ display: 'inline', marginRight: 4 }} />
              Añadir
            </button>
          </div>
        </div>
      ))}
      <button className="admin-btn admin-btn-primary" onClick={() => onSave(data)}>
        <Save size={12} style={{ display: 'inline', marginRight: 6 }} />
        Guardar Skills
      </button>
    </div>
  );
}

// ─── MAIN ADMIN PANEL ───────────────────────────────────────────

export function AdminPanel({ onClose }) {
  const { content, updateSection, resetAll } = useContent();
  const [openSection, setOpenSection] = useState('personal');
  const [saved, setSaved] = useState(null);

  const handleSave = (section) => (data) => {
    updateSection(section, data);
    setSaved(section);
    setTimeout(() => setSaved(null), 2000);
  };

  const handleResetAll = () => {
    if (window.confirm('¿Resetear todo el contenido a los valores por defecto? Esta acción no se puede deshacer.')) {
      resetAll();
    }
  };

  const toggleSection = (key) => setOpenSection((prev) => (prev === key ? null : key));

  const SECTIONS = [
    { key: 'personalInfo', label: 'Información Personal', icon: User },
    { key: 'projects', label: 'Proyectos', icon: Briefcase },
    { key: 'tools', label: 'Habilidades / Stack', icon: Code },
    { key: 'books', label: 'Biblioteca de Libros', icon: BookOpen },
  ];

  return (
    <div
      className="admin-overlay"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-label="Panel de administración"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="admin-panel"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between p-5"
          style={{ borderBottom: '1px solid var(--border)', background: 'rgba(0,212,255,0.04)' }}
        >
          <div className="flex items-center gap-3">
            <ShieldCheck size={16} style={{ color: 'var(--accent-cyan)' }} />
            <div>
              <h2 className="font-mono text-sm uppercase tracking-widest" style={{ color: 'var(--accent-cyan)' }}>
                Admin Panel
              </h2>
              <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                Joel Vegas Romero — Portfolio CMS
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleResetAll}
              className="admin-btn flex items-center gap-1.5"
              style={{ color: 'var(--accent-red)', borderColor: 'var(--accent-red)' }}
              title="Resetear todo a valores por defecto"
            >
              <RotateCcw size={11} />
              Reset
            </button>
            <button
              onClick={onClose}
              className="admin-btn"
              aria-label="Cerrar panel de administración"
            >
              <X size={14} />
            </button>
          </div>
        </div>

        {/* Save notification */}
        <AnimatePresence>
          {saved && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="px-5 py-2"
              style={{ background: 'rgba(57,255,20,0.08)', borderBottom: '1px solid rgba(57,255,20,0.2)' }}
            >
              <p className="font-mono text-xs" style={{ color: 'var(--accent-green)' }}>
                ✓ Cambios guardados correctamente
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Body */}
        <div>
          {SECTIONS.map(({ key, label, icon }) => (
            <div key={key} style={{ borderBottom: '1px solid var(--border)' }}>
              <SectionHeader
                icon={icon}
                title={label}
                isOpen={openSection === key}
                onToggle={() => toggleSection(key)}
              />
              <AnimatePresence>
                {openSection === key && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    style={{ overflow: 'hidden' }}
                  >
                    {key === 'personalInfo' && (
                      <PersonalEditor data={content.personalInfo} onSave={handleSave('personalInfo')} />
                    )}
                    {key === 'projects' && (
                      <ProjectEditor projects={content.projects} onSave={handleSave('projects')} />
                    )}
                    {key === 'tools' && (
                      <SkillsEditor tools={content.tools} onSave={handleSave('tools')} />
                    )}
                    {key === 'books' && (
                      <BookEditor books={content.books} onSave={handleSave('books')} />
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 flex items-center justify-between" style={{ borderTop: '1px solid var(--border)' }}>
          <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
            Los cambios se guardan en localStorage del navegador.
          </p>
          <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
            Acceso: <span style={{ color: 'var(--accent-cyan)' }}>Ctrl + Shift + A</span>
          </p>
        </div>
      </motion.div>
    </div>
  );
}

// ─── LOGIN GATE ─────────────────────────────────────────────────

export function AdminLogin({ onSuccess, onClose }) {
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      onSuccess();
    } else {
      setError(true);
      setPassword('');
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div
      className="admin-overlay"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-label="Login de administrador"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.25 }}
        className="p-8 w-full max-w-sm"
        style={{
          background: '#0a0a0a',
          border: '1px solid var(--accent-cyan)',
          boxShadow: '0 0 40px rgba(0,212,255,0.15)',
          borderRadius: 4,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 mb-6">
          <Lock size={16} style={{ color: 'var(--accent-cyan)' }} />
          <div>
            <h2 className="font-mono text-sm uppercase tracking-widest" style={{ color: 'var(--accent-cyan)' }}>
              Acceso Restringido
            </h2>
            <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
              Joel Vegas Romero — Admin
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <input
              type={showPw ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="CONTRASEÑA"
              autoFocus
              className="admin-input pr-10"
              aria-label="Contraseña de administrador"
            />
            <button
              type="button"
              onClick={() => setShowPw(!showPw)}
              className="absolute right-2 top-1/2 -translate-y-1/2"
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: 4 }}
              aria-label={showPw ? 'Ocultar contraseña' : 'Mostrar contraseña'}
            >
              {showPw ? <EyeOff size={13} /> : <Eye size={13} />}
            </button>
          </div>

          {error && (
            <motion.p
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: [0, -5, 5, -5, 5, 0] }}
              className="font-mono text-xs"
              style={{ color: 'var(--accent-red)' }}
            >
              Contraseña incorrecta.
            </motion.p>
          )}

          <div className="flex gap-3 pt-2">
            <button type="submit" className="admin-btn admin-btn-primary flex-grow">
              Entrar
            </button>
            <button type="button" onClick={onClose} className="admin-btn">
              Cancelar
            </button>
          </div>
        </form>

        <p className="font-mono text-xs mt-4 text-center" style={{ color: 'var(--text-muted)' }}>
          La contraseña por defecto es: <span style={{ color: 'var(--accent-cyan)' }}>gilfoyle42</span>
        </p>
      </motion.div>
    </div>
  );
}
