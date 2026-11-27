import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { profile } from '../data/portfolio.js';

export default function Contact() {
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const reduceMotion = useReducedMotion();

  async function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = String(formData.get('subject')).trim();
    const form = event.currentTarget;
    setSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(profile.email)}`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: String(formData.get('name')).trim(),
          email: String(formData.get('email')).trim(),
          _replyto: String(formData.get('email')).trim(),
          _subject: subject,
          subject,
          message: String(formData.get('message')).trim(),
        }),
      });

      let result;
      try {
        result = await response.json();
      } catch {
        throw new Error('The email service returned an unreadable response. Please try again later.');
      }

      if (!response.ok || (result.success !== true && result.success !== 'true')) {
        throw new Error(result.message || `The email service could not accept this message (HTTP ${response.status}).`);
      }

      form.reset();
      setStatus({ type: 'success', message: 'Your message was accepted by the email service. Thank you for reaching out.' });
    } catch (error) {
      const detail = error instanceof Error ? error.message : 'An unexpected network error occurred.';
      setStatus({ type: 'error', message: `Your message could not be sent. ${detail}` });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="shell">
        <SectionHeading
          eyebrow="Get in touch"
          title="Have a project"
          highlight="in mind?"
          description="I’m open to full-time opportunities and conversations about building useful things for the web."
          id="contact-title"
        />
        <div className="contact-layout">
          <motion.aside
            className="contact-aside"
            initial={reduceMotion ? false : { opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <span className="contact-index">LET&apos;S CONNECT</span>
            <h3>Good conversations can lead to great work.</h3>
            <p>Reach out directly or send a message using the form. The form submits through an email service to the address below.</p>
            <a className="contact-email" href={`mailto:${profile.email}`}>
              <span className="contact-info-icon"><Mail size={18} /></span>
              <span><small>Email me</small><strong>{profile.email}</strong></span>
              <ArrowUpRight size={16} />
            </a>
            <div className="contact-info-line"><MapPin size={16} /> Andhra Pradesh, India</div>
            <div className="contact-socials">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <Github size={18} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
              <a href={profile.careerEzi} target="_blank" rel="noreferrer" aria-label="CareerEzi">
                <ArrowUpRight size={18} />
              </a>
            </div>
          </motion.aside>
          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            aria-busy={submitting}
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <div className="form-heading">
              <div><span className="form-kicker">SEND A NOTE</span><h3>Write me a message</h3></div>
              <span className="form-step">01 <span>/</span> 01</span>
            </div>
            <div className="form-grid">
              <label>
                <span>Your name</span>
                <input type="text" name="name" placeholder="How should I address you?" autoComplete="name" required maxLength={100} />
              </label>
              <label>
                <span>Email address</span>
                <input type="email" name="email" placeholder="you@example.com" autoComplete="email" required maxLength={254} />
              </label>
            </div>
            <label>
              <span>Subject</span>
              <input type="text" name="subject" placeholder="What would you like to discuss?" required maxLength={150} />
            </label>
            <label>
              <span>Message</span>
              <textarea name="message" rows="5" placeholder="Tell me a little about it..." required maxLength={5000} />
            </label>
            <div className="form-submit-row">
              <p className="form-hint">The email service sends your message to the contact address shown.</p>
              <motion.button className="button button-primary" type="submit" disabled={submitting} whileHover={reduceMotion || submitting ? undefined : { y: -2 }} whileTap={reduceMotion || submitting ? undefined : { scale: 0.98 }}>
                {submitting ? 'Sending...' : 'Send message'} <Send size={15} />
              </motion.button>
            </div>
            <p className={`form-status${status.type ? ` form-status-${status.type}` : ''}`} role="status" aria-live="polite">{status.message}</p>
          </motion.form>
        </div>
        <a href="#home" className="back-top">Back to top <ArrowDownRight size={15} /></a>
      </div>
    </section>
  );
}
