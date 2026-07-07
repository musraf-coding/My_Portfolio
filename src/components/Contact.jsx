import { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { FiGithub, FiLinkedin, FiInstagram, FiMail, FiPhone, FiSend } from 'react-icons/fi';
import SectionHeading from './SectionHeading';
import { profile } from '../data/content';

// Fill these in with your own EmailJS service, template, and public key
// from https://dashboard.emailjs.com — until then the form falls back
// to opening the user's email client via a mailto link.
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';

const socials = [
  { href: profile.github, label: 'GitHub', icon: FiGithub },
  { href: profile.linkedin, label: 'LinkedIn', icon: FiLinkedin },
  { href: profile.instagram, label: 'Instagram', icon: FiInstagram },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus('');

    const isConfigured = EMAILJS_SERVICE_ID !== 'YOUR_SERVICE_ID';

    if (isConfigured) {
      try {
        await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          {
            from_name: form.name,
            from_email: form.email,
            subject: form.subject,
            message: form.message,
          },
          EMAILJS_PUBLIC_KEY
        );
        setStatus('Message sent — thanks for reaching out!');
        setForm({ name: '', email: '', subject: '', message: '' });
      } catch (err) {
        setStatus('Something went wrong sending that. Try the email link below instead.');
      }
    } else {
      const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(form.subject)}&body=${body}`;
      setStatus('Opening your email client…');
    }
    setSending(false);
  };

  return (
    <section id="contact" className="py-28 border-y border-border bg-surface/40">
      <div className="section-shell">
        <SectionHeading eyebrow="Get In Touch" title="Let's build the" accent="next release." />

        <div className="mt-16 grid md:grid-cols-[0.9fr_1.1fr] gap-14">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
          >
            <p className="text-ash text-base leading-relaxed max-w-sm mb-8">
              Open to Flutter development roles, freelance mobile app projects, and full-stack
              collaborations. If you have an idea for an app, I have the architecture to ship it.
            </p>

            <div className="space-y-3 mb-8">
              <a href={`mailto:${profile.email}`} className="flex items-center gap-3 text-ash hover:text-flutter-sky transition text-sm font-mono">
                <FiMail size={16} /> {profile.email}
              </a>
              <a href={`tel:${profile.phone}`} className="flex items-center gap-3 text-ash hover:text-flutter-sky transition text-sm font-mono">
                <FiPhone size={16} /> {profile.phone}
              </a>
            </div>

            <div className="flex flex-wrap gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-full border border-border text-ash text-xs font-mono hover:border-flutter-sky hover:text-flutter-sky transition"
                >
                  <s.icon size={14} /> {s.label}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="glass-card p-7 md:p-8 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Name" name="name" value={form.name} onChange={handleChange} placeholder="Your name" />
              <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="your@email.com" />
            </div>
            <Field label="Subject" name="subject" value={form.subject} onChange={handleChange} placeholder="Project, role, or enquiry" />
            <div className="flex flex-col gap-2">
              <label className="font-mono text-xs uppercase tracking-wider text-ash">Message</label>
              <textarea
                name="message"
                rows="5"
                required
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about the app you're building"
                className="bg-white/[0.03] border border-border rounded-lg px-4 py-3 text-paper text-sm outline-none focus:border-flutter-sky transition resize-none"
              />
            </div>
            <button type="submit" disabled={sending} className="btn-primary disabled:opacity-60">
              {sending ? 'Sending…' : 'Send Message'} <FiSend size={14} />
            </button>
            {status && <p className="font-mono text-xs text-flutter-sky">{status}</p>}
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = 'text', value, onChange, placeholder }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="font-mono text-xs uppercase tracking-wider text-ash">{label}</label>
      <input
        type={type}
        name={name}
        required
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="bg-white/[0.03] border border-border rounded-lg px-4 py-3 text-paper text-sm outline-none focus:border-flutter-sky transition"
      />
    </div>
  );
}
