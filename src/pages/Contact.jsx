import { useState } from 'react';
import MagneticButton from '../components/MagneticButton.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { profile } from '../data/portfolio.js';

const initialForm = { name: '', email: '', message: '' };
const contactEmail = 'guptanitish2102@gmail.com';

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('');

  const errors = {
    name: form.name.length > 0 && form.name.trim().length < 2,
    email: form.email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email),
    message: form.message.length > 0 && form.message.trim().length < 10,
  };

  const valid =
    form.name.trim().length >= 2 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) &&
    form.message.trim().length >= 10;

  const update = (event) =>
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  const submit = (event) => {
    event.preventDefault();
    if (!valid) {
      setStatus('Please complete the highlighted fields.');
      return;
    }

    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();
    const subject = encodeURIComponent(`Portfolio Contact: ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    setStatus('Opening your mail client...');
    setTimeout(() => {
      setForm(initialForm);
    }, 900);
  };

  return (
    <section id="contact" className="section-shell relative">
      <div className="pointer-events-none absolute left-1/2 top-8 -translate-x-1/2 font-display text-[16vw] font-black leading-none text-transparent opacity-20 [-webkit-text-stroke:1px_rgba(255,255,255,0.2)]">
        TALK
      </div>
      <SectionHeader eyebrow="Contact" title="Let's build something useful">
        Open to internships, collaborations, and practical software work.
      </SectionHeader>

      <div className="grid gap-6 lg:grid-cols-[.85fr_1.15fr]">
        <div className="grid gap-4">
          {[
            ['Email', contactEmail, `mailto:${contactEmail}`],
            ['LinkedIn', 'View Profile', profile.linkedin],
            ['GitHub', 'View Projects', profile.github],
            ['Location', profile.location, null],
          ].map(([label, value, href]) => (
            <div key={label} className="glass-panel p-5" data-reveal>
              <p className="text-xs font-black uppercase tracking-[0.3em] text-cyan">{label}</p>
              {href ? (
                <a
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="mt-2 block text-lg font-black"
                >
                  {value}
                </a>
              ) : (
                <p className="mt-2 text-lg font-black">{value}</p>
              )}
            </div>
          ))}
        </div>

        <form onSubmit={submit} className="glass-panel p-5 sm:p-8" data-reveal noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="field-label">
              <span>Name</span>
              <input
                name="name"
                value={form.name}
                onChange={update}
                autoComplete="name"
                required
                aria-invalid={errors.name}
                className={errors.name ? 'field-error' : ''}
              />
            </label>
            <label className="field-label">
              <span>Email</span>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={update}
                autoComplete="email"
                required
                aria-invalid={errors.email}
                className={errors.email ? 'field-error' : ''}
              />
            </label>
          </div>
          <label className="field-label mt-4">
            <span>Message</span>
            <textarea
              name="message"
              value={form.message}
              onChange={update}
              maxLength={600}
              required
              aria-invalid={errors.message}
              className={errors.message ? 'field-error' : ''}
            />
          </label>
          <div className="mt-2 text-right text-xs font-bold text-slate-500">
            {form.message.length}/600
          </div>
          <MagneticButton
            as="button"
            type="submit"
            className="mt-5 w-full rounded-2xl bg-accent-gradient px-6 py-4 font-black text-night"
          >
            Send Message
          </MagneticButton>
          <p className="mt-4 min-h-6 text-sm font-bold text-cyan">{status}</p>
        </form>
      </div>
    </section>
  );
}
