import { ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { profile } from '../data/portfolio.js';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-main">
        <a className="brand footer-brand" href="#home" aria-label="Ganesh Petla, back to top">
          <span className="brand-mark">G<span>.</span></span>
          <span className="brand-name">Ganesh<span>Petla</span></span>
        </a>
        <p>Curious by nature. Building toward what&apos;s next.</p>
        <div className="footer-socials">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
          <a href={profile.careerEzi} target="_blank" rel="noreferrer" aria-label="CareerEzi"><ArrowUpRight size={17} /></a>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} Ganesh Petla</span>
        <span>Designed with care · Andhra Pradesh, India</span>
      </div>
    </footer>
  );
}
