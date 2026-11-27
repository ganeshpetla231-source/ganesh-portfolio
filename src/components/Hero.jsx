import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowDownRight, ArrowUpRight, Github, Linkedin, MapPin } from 'lucide-react';
import { profile } from '../data/portfolio.js';

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="hero-shell shell">
        <motion.div
          className="hero-copy"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="availability-pill">
            <span className="status-dot" />
            Open to full-time opportunities
          </div>
          <p className="hero-intro">Hello, I&apos;m</p>
          <h1 id="hero-title">Ganesh <span className="hero-last-name">Petla</span></h1>
          <div className="hero-role">
            <span className="role-line" />
            <span>MERN Stack Developer</span>
          </div>
          <p className="hero-description">
            I&apos;m an aspiring full-stack developer who enjoys turning thoughtful ideas into
            responsive, useful web experiences — one project and one new skill at a time.
          </p>
          <div className="hero-meta">
            <span><MapPin size={16} /> Andhra Pradesh, India</span>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <Github size={16} /> GitHub <ArrowUpRight size={13} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={16} /> LinkedIn <ArrowUpRight size={13} />
            </a>
          </div>
          <div className="hero-actions">
            <motion.a className="button button-primary" href="#projects" whileHover={reduceMotion ? undefined : { y: -3 }} whileTap={reduceMotion ? undefined : { scale: 0.98 }}>
              View my projects <ArrowDownRight size={17} />
            </motion.a>
            <a className="button button-secondary" href="/resume.pdf" download>
              Download resume <ArrowDown size={16} />
            </a>
          </div>
          <a className="profile-link" href={profile.careerEzi} target="_blank" rel="noreferrer">
            More about me on CareerEzi <ArrowUpRight size={14} />
          </a>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.95, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <div className="portrait-frame">
            <img src={profile.photo} alt="Ganesh Petla" loading="eager" />
          </div>
          <div className="float-card fellowship-float">
            <span className="float-icon">✳</span>
            <span><strong>AAROHAN AI Fellowship</strong><small>Fellow · 2026</small></span>
          </div>
          <div className="float-card location-float">
            <span className="location-icon"><MapPin size={16} /></span>
            <span><small>Based in</small><strong>Andhra Pradesh</strong></span>
          </div>
          <div className="visual-caption">
            <span className="caption-dot" />
            Building my next chapter in tech
          </div>
        </motion.div>
      </div>
      <div className="hero-bottom shell">
        <span className="hero-bottom-note">Curious by nature. Builder by practice.</span>
        <a href="#about" aria-label="Scroll to About section"><span>Scroll to explore</span><ArrowDown size={15} /></a>
      </div>
    </section>
  );
}
