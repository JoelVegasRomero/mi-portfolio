import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { Mail, Send, CheckCircle, AlertCircle, Loader } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { useContent } from '../context/ContentContext';
import { EMAILJS_CONFIG } from '../config/emailjs';

const FIELD_STYLE = {
  width: '100%',
  background: 'transparent',
  border: 'none',
  borderBottom: '1px solid var(--border)',
  padding: '0.75rem 0',
  color: 'var(--text-primary)',
  fontFamily: 'var(--font-mono)',
  fontSize: '0.8rem',
  outline: 'none',
  transition: 'border-color 0.2s',
};

function FormField({ label, id, children }) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className="font-mono text-xs uppercase tracking-widest"
        style={{ color: 'var(--text-muted)' }}
      >
        {label}
      </label>
      {children}
    </div>
  );
}

const ContactSection = () => {
  const { content } = useContent();
  const { personalInfo } = content;
  const formRef = useRef(null);
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const isConfigured =
    EMAILJS_CONFIG.SERVICE_ID !== 'TU_SERVICE_ID_AQUI' &&
    EMAILJS_CONFIG.TEMPLATE_ID !== 'TU_TEMPLATE_ID_AQUI' &&
    EMAILJS_CONFIG.PUBLIC_KEY !== 'TU_PUBLIC_KEY_AQUI';

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isConfigured) {
      setStatus('error');
      return;
    }
    setStatus('loading');
    try {
      await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_name: 'Joel',
          reply_to: formData.email,
        },
        EMAILJS_CONFIG.PUBLIC_KEY
      );
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      console.error('EmailJS error:', err.text || err);
      setStatus('error');
    }
  };

  const socials = [
    {
      icon: Mail,
      label: 'Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      color: 'var(--accent-cyan)',
    },
    {
      icon: FaLinkedin,
      label: 'LinkedIn',
      value: 'Joel Vegas Romero',
      href: personalInfo.linkedin,
      color: '#0077b5',
    },
    {
      icon: FaGithub,
      label: 'GitHub',
      value: 'joelvegasromero',
      href: personalInfo.github,
      color: 'var(--text-primary)',
    },
  ];

  return (
    <section
      aria-label="Contacto"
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
            // 05. Contact
          </span>
          <h2
            className="font-sans font-black uppercase tracking-tighter mt-4 mb-8"
            style={{ fontSize: 'clamp(2.5rem, 7vw, 6rem)', lineHeight: 1.15 }}
          >
            CONTACTO
          </h2>
        </motion.div>

        {!isConfigured && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-8 p-4 flex items-start gap-3"
            style={{
              border: '1px solid #f59e0b',
              background: 'rgba(245,158,11,0.05)',
              borderRadius: 2,
            }}
            role="alert"
          >
            <AlertCircle size={16} style={{ color: '#f59e0b', flexShrink: 0, marginTop: 2 }} />
            <p className="font-mono text-xs" style={{ color: '#f59e0b' }}>
              El formulario no está configurado aún. Edita{' '}
              <code>src/config/emailjs.js</code> con tus credenciales de EmailJS para
              activar el envío real de correos.
            </p>
          </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* LEFT: Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <p
              className="font-mono text-xs mb-8 leading-relaxed max-w-xs"
              style={{ color: 'var(--text-secondary)' }}
            >
              <span style={{ color: 'var(--accent-cyan)' }}>// ESTABLECIENDO CONEXIÓN...</span>
              <br />
              DISPONIBLE PARA NUEVOS PROYECTOS,
              <br />
              COLABORACIONES Y POSICIONES EN DATA/AI.
            </p>

            <div className="space-y-5">
              {socials.map(({ icon: Icon, label, value, href, color }) => (
                <a
                  key={label}
                  href={href}
                  target={label !== 'Email' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={`Contactar por ${label}: ${value}`}
                  className="flex items-center gap-4 group w-fit transition-all duration-200"
                  style={{ textDecoration: 'none' }}
                  onMouseEnter={(e) => e.currentTarget.style.opacity = '0.7'}
                  onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                >
                  <div
                    className="w-9 h-9 flex items-center justify-center flex-shrink-0"
                    style={{ border: '1px solid var(--border)', borderRadius: 2 }}
                  >
                    <Icon size={15} style={{ color }} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
                      {label}
                    </p>
                    <p className="font-mono text-xs" style={{ color: 'var(--text-primary)' }}>
                      {value}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            {/* Status */}
            <div
              className="mt-10 flex items-center gap-2 p-3"
              style={{ border: '1px solid var(--border)', borderRadius: 2, background: 'var(--bg-card)' }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: 'var(--accent-green)',
                  flexShrink: 0,
                  animation: 'pulse-glow 2s infinite',
                }}
                aria-hidden="true"
              />
              <p className="font-mono text-xs" style={{ color: 'var(--accent-green)' }}>
                DISPONIBLE PARA PROYECTOS — Respondo en &lt;24h
              </p>
            </div>
          </motion.div>

          {/* RIGHT: Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center gap-6 py-20 text-center"
                  role="status"
                  aria-live="polite"
                >
                  <CheckCircle size={48} style={{ color: 'var(--accent-green)' }} />
                  <div>
                    <h3 className="font-mono text-sm uppercase tracking-widest mb-2" style={{ color: 'var(--accent-green)' }}>
                      Mensaje enviado
                    </h3>
                    <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                      Te responderé lo antes posible.
                    </p>
                  </div>
                  <button
                    onClick={() => setStatus('idle')}
                    className="admin-btn"
                  >
                    Enviar otro
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  ref={formRef}
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-8"
                  noValidate
                  aria-label="Formulario de contacto"
                >
                  <FormField label="Nombre *" id="contact-name">
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="TU NOMBRE"
                      aria-required="true"
                      style={FIELD_STYLE}
                      onFocus={(e) => (e.target.style.borderBottomColor = 'var(--accent-cyan)')}
                      onBlur={(e) => (e.target.style.borderBottomColor = 'var(--border)')}
                    />
                  </FormField>

                  <FormField label="Email *" id="contact-email">
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="TU@CORREO.COM"
                      aria-required="true"
                      style={FIELD_STYLE}
                      onFocus={(e) => (e.target.style.borderBottomColor = 'var(--accent-cyan)')}
                      onBlur={(e) => (e.target.style.borderBottomColor = 'var(--border)')}
                    />
                  </FormField>

                  <FormField label="Mensaje *" id="contact-message">
                    <textarea
                      id="contact-message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="CUÉNTAME TU PROYECTO..."
                      aria-required="true"
                      style={{ ...FIELD_STYLE, resize: 'none' }}
                      onFocus={(e) => (e.target.style.borderBottomColor = 'var(--accent-cyan)')}
                      onBlur={(e) => (e.target.style.borderBottomColor = 'var(--border)')}
                    />
                  </FormField>

                  {/* Hidden field for recipient */}
                  <input type="hidden" name="to_email" value={EMAILJS_CONFIG.TO_EMAIL} />

                  {status === 'error' && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex items-center gap-2 p-3"
                      style={{ border: '1px solid var(--accent-red)', background: 'rgba(255,68,68,0.05)', borderRadius: 2 }}
                      role="alert"
                    >
                      <AlertCircle size={14} style={{ color: 'var(--accent-red)', flexShrink: 0 }} />
                      <p className="font-mono text-xs" style={{ color: 'var(--accent-red)' }}>
                        {isConfigured
                          ? 'Error al enviar. Inténtalo de nuevo o escríbeme directamente.'
                          : 'Configura EmailJS en src/config/emailjs.js primero.'}
                      </p>
                    </motion.div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="group flex items-center justify-center gap-3 py-4 font-mono text-xs uppercase tracking-widest transition-all duration-300"
                    style={{
                      border: '1px solid var(--border)',
                      background: 'transparent',
                      color: 'var(--text-primary)',
                      cursor: status === 'loading' ? 'wait' : 'pointer',
                      borderRadius: 2,
                      opacity: status === 'loading' ? 0.7 : 1,
                    }}
                    onMouseEnter={(e) => {
                      if (status !== 'loading') {
                        e.currentTarget.style.background = 'var(--accent-cyan)';
                        e.currentTarget.style.color = '#000';
                        e.currentTarget.style.borderColor = 'var(--accent-cyan)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = 'var(--text-primary)';
                      e.currentTarget.style.borderColor = 'var(--border)';
                    }}
                    aria-label={status === 'loading' ? 'Enviando mensaje...' : 'Enviar mensaje'}
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader size={13} className="animate-spin" aria-hidden="true" />
                        Enviando...
                      </>
                    ) : (
                      <>
                        Enviar Mensaje
                        <Send
                          size={13}
                          className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;