import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Github, Linkedin, Mail, Send, Twitter } from 'lucide-react';
import { api } from '../lib/api';
import { ContactBeaconScene } from './ContactBeaconScene';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

export function ContactSection({ profile, onToast, onMessageSent }) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      onToast?.('Please fill in name, email, and message.', 'error');
      return;
    }
    setSubmitting(true);
    try {
      await api.sendMessage(form);
      setSent(true);
      setForm({ name: '', email: '', subject: '', message: '' });
      onToast?.('Message transmitted & saved to the database!', 'success');
      onMessageSent?.();
      setTimeout(() => setSent(false), 5000);
    } catch (err) {
      onToast?.(err.message || 'Could not send message.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const socials = [
    { label: 'GitHub', href: profile?.github, icon: Github },
    { label: 'LinkedIn', href: profile?.linkedin, icon: Linkedin },
    { label: 'Twitter', href: profile?.twitter, icon: Twitter },
    { label: 'Email', href: profile?.email ? `mailto:${profile.email}` : '#contact', icon: Mail }
  ].filter((s) => s.href);

  return (
    <section id="contact" className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left info + 3D Beacon */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel flex flex-col justify-between rounded-3xl p-7 sm:p-10 lg:col-span-5"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-accent">
                04 / Establish Uplink
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Let&apos;s build something <span className="text-accent-gradient">legendary</span>.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                Have a project idea, internship opportunity, or collaboration in mind? Messages
                submitted here go straight into the live database and appear inside the Admin Inbox.
              </p>
            </div>

            <div className="my-4">
              <WebGLErrorBoundary>
                <ContactBeaconScene />
              </WebGLErrorBoundary>
            </div>

            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-slate-500">
                Connect Channels
              </div>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {socials.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noreferrer' : undefined}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-200 transition hover:border-accent/50 hover:bg-accent/10 hover:text-accent"
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass-panel rounded-3xl p-7 sm:p-10 lg:col-span-7"
          >
            <h3 className="font-display text-2xl font-bold text-white">Send a Transmission</h3>
            <p className="mt-1 text-sm text-slate-400">
              Persisted via <code className="font-mono text-xs text-accent">POST /api/messages</code>
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Your Name *
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Alex Sharma"
                    className="w-full rounded-2xl border border-white/10 bg-black/45 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-accent/60 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="c-email" className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Email Address *
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full rounded-2xl border border-white/10 bg-black/45 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-accent/60 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="c-subject" className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Subject
                </label>
                <input
                  id="c-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Full-Stack 3D Project Collaboration"
                  className="w-full rounded-2xl border border-white/10 bg-black/45 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-accent/60 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="c-msg" className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Message *
                </label>
                <textarea
                  id="c-msg"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your project, goals, or timeline..."
                  className="w-full resize-none rounded-2xl border border-white/10 bg-black/45 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-accent/60 focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2.5 rounded-full bg-accent px-8 py-3.5 text-sm font-semibold text-void shadow-[0_0_30px_-6px_rgba(var(--accent-rgb)/0.75)] transition hover:scale-[1.03] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-void/30 border-t-void" />
                      Transmitting...
                    </>
                  ) : sent ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" />
                      Stored in Database!
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </button>

                <span className="font-mono text-[11px] text-slate-500">
                  Instant DB persistence · Verified API
                </span>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
