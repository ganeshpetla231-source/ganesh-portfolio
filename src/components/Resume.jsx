import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, Download, FileText } from 'lucide-react';

export default function Resume() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="resume-section" id="resume" aria-labelledby="resume-title">
      <motion.div
        className="resume-card shell"
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
      >
        <span className="resume-icon"><FileText size={23} /></span>
        <div className="resume-copy">
          <span className="eyebrow">Resume</span>
          <h2 id="resume-title">A little more about my journey.</h2>
          <p>Download my current resume as a PDF with the profile details and project links shared here.</p>
        </div>
        <a className="button button-light" href="/resume.pdf" download>
          Download resume <Download size={15} />
        </a>
        <span className="resume-decoration"><ArrowDown size={80} /></span>
      </motion.div>
    </section>
  );
}
