import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  FaEnvelope,
  FaPaperPlane,
  FaCheckCircle,
  FaCircleNotch,
  FaMapMarkerAlt,
  FaPhoneAlt,
} from 'react-icons/fa';
import SectionTitle from '../../components/SectionTitle/SectionTitle.jsx';
import { personalInfo } from '../../data/personalInfo.js';
import { EMAILJS, isEmailjsConfigured } from '../../utils/constants.js';
import './Contact.css';

const initial = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  const update = (e) => {
    setForm((prevForm) => ({
      ...prevForm,
      [e.target.name]: e.target.value,
    }));
  };

  const validate = () => {
    if (!form.name.trim()) return 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      return 'Please enter a valid email.';
    if (!form.subject.trim()) return 'Please add a subject.';
    if (form.message.trim().length < 10)
      return 'Message should be at least 10 characters.';
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setStatus('sending');

      await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        {
          from_name: form.name,
          reply_to: form.email,
          subject: form.subject,
          message: form.message,
          to_name: personalInfo.name,
        },
        { publicKey: EMAILJS.publicKey }
      );

      setForm(initial);
      setStatus('sent');
    } catch (error) {
      console.error('EmailJS Error:', error);

      setStatus('error');
      setError(error.text || error.message || 'Failed to send your message.');
    }
  };

  const details = [
    {
      icon: FaEnvelope,
      label: 'Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
    },
    {
      icon: FaPhoneAlt,
      label: 'Phone',
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone.replace(/[^+\d]/g, '')}`,
    },
    {
      icon: FaMapMarkerAlt,
      label: 'Location',
      value: personalInfo.location,
      href: null,
    },
  ];

  return (
    <section id="contact" className="section contact">
      <div className="contact__bg" aria-hidden="true" />

      <div className="container">
        <SectionTitle
          eyebrow="Contact"
          title="Let's Build Something Meaningful"
          subtitle="Interested in working together or discussing your next idea? My inbox is always open for a conversation."
        />

        <div className="contact__grid">
          <motion.div
            className="contact__info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="contact__info-title">Get in touch</h3>
            <p className="contact__info-text">
              I build clean, scalable web applications with the MERN Stack and
              enjoy applying AI/ML to solve meaningful problems. If my
              experience aligns with your team or project, I'd be happy to
              connect.
            </p>

            <ul className="contact__details">
              {details.map((d) => {
                const Icon = d.icon;
                const content = (
                  <>
                    <span className="contact__detail-icon">
                      <Icon />
                    </span>
                    <span>
                      <span className="contact__detail-label">{d.label}</span>
                      <span className="contact__detail-value">{d.value}</span>
                    </span>
                  </>
                );
                return (
                  <motion.li
                    key={d.label}
                    className="contact__detail"
                    whileHover={{ scale: 1.02, x: 5 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  >
                    {d.href ? (
                      <a href={d.href} className="contact__detail-link">
                        {content}
                      </a>
                    ) : (
                      <div className="contact__detail-link">{content}</div>
                    )}
                  </motion.li>
                );
              })}
            </ul>

            <div className="contact__socials">
              {personalInfo.socials.map((s) => {
                const Icon = s.icon;
                return (
                  <motion.a
                    key={s.id}
                    href={s.url}
                    target={s.url.startsWith('mailto:') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    className="contact__social"
                    aria-label={s.label}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          <motion.form
            className="contact__form glass"
            onSubmit={handleSubmit}
            noValidate
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={{
              hidden: { opacity: 0, x: 30 },
              visible: {
                opacity: 1,
                x: 0,
                transition: {
                  duration: 0.7,
                  delay: 0.1,
                  ease: [0.22, 1, 0.36, 1],
                  staggerChildren: 0.1,
                },
              },
            }}
          >
            <motion.div
              className="contact__row"
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <label className="contact__field">
                <span className="contact__label">Name</span>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={update}
                  placeholder="Your name"
                  autoComplete="name"
                  required
                />
              </label>
              <label className="contact__field">
                <span className="contact__label">Email</span>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={update}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </label>
            </motion.div>

            <motion.label
              className="contact__field"
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <span className="contact__label">Subject</span>
              <input
                type="text"
                name="subject"
                value={form.subject}
                onChange={update}
                placeholder="What's this about?"
                required
              />
            </motion.label>

            <motion.label
              className="contact__field"
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <span className="contact__label">Message</span>
              <textarea
                name="message"
                value={form.message}
                onChange={update}
                placeholder="Tell me a bit about your project, role, or idea…"
                rows="5"
                required
              />
            </motion.label>

            <AnimatePresence>
              {error && (
                <motion.p
                  className="contact__error"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>

            <motion.button
              type="submit"
              className="btn btn-primary btn-block contact__submit"
              disabled={status === 'sending'}
              whileHover={status === 'sending' ? {} : { scale: 1.02 }}
              whileTap={status === 'sending' ? {} : { scale: 0.98 }}
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              {status === 'sending' ? (
                <>
                  <FaCircleNotch className="anim-spin-slow" /> Sending…
                </>
              ) : status === 'sent' ? (
                <>
                  <FaCheckCircle /> Message sent
                </>
              ) : (
                <>
                  <FaPaperPlane /> Send message
                </>
              )}
            </motion.button>

            {!isEmailjsConfigured() && (
              <p className="contact__note">
                Demo mode — add EmailJS keys in{' '}
                <code>src/utils/constants.js</code> to deliver real emails.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
