import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, GraduationCap } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { education, profile } from '../data/portfolio.js';

export default function Education() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="section education-section" id="education" aria-labelledby="education-title">
      <div className="shell">
        <SectionHeading eyebrow="Education" title="A foundation in" highlight="science & curiosity." id="education-title" />
        <motion.article
          className="education-card"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <div className="education-icon"><GraduationCap size={24} strokeWidth={1.6} /></div>
          <div className="education-main">
            <span className="education-kicker">BACHELOR OF SCIENCE</span>
            <h3>{education.degree}</h3>
            <p>{education.college}</p>
            <span className="education-university">{education.university}</span>
          </div>
          <div className="education-aside">
            <span className="cgpa-label">CGPA</span>
            <strong>{education.cgpa}</strong>
            <span>{education.years}</span>
          </div>
        </motion.article>
        <div className="education-footnote">
          <span>Education details as listed on CareerEzi</span>
          <a href={profile.careerEzi} target="_blank" rel="noreferrer" aria-label="Verify education on CareerEzi">
            View profile <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
