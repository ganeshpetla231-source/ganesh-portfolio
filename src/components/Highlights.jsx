import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, GraduationCap, Sparkles } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { education, profile } from '../data/portfolio.js';

const highlights = [
  {
    icon: Sparkles,
    eyebrow: 'FELLOWSHIP · 2026',
    title: 'AAROHAN AI Fellowship',
    detail: 'Participant in the 2026 fellowship batch.',
  },
  {
    icon: GraduationCap,
    eyebrow: 'EDUCATION',
    title: education.degree,
    detail: `${education.university} · CGPA ${education.cgpa}`,
  },
];

export default function Highlights() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="section highlights-section" id="achievements" aria-labelledby="highlights-title">
      <div className="shell">
        <SectionHeading
          eyebrow="Verified highlights"
          title="The milestones"
          highlight="behind the work."
          description="A few profile-reported milestones, shared without adding unverified awards or results."
          id="highlights-title"
        />
        <motion.div
          className="highlights-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{ visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.1 } } }}
        >
          {highlights.map(({ icon: Icon, eyebrow, title, detail }) => (
            <motion.article
              className="highlight-card"
              key={title}
              variants={reduceMotion ? undefined : {
                hidden: { opacity: 0, y: 16 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
              }}
            >
              <span className="highlight-icon"><Icon size={20} /></span>
              <span className="highlight-eyebrow">{eyebrow}</span>
              <h3>{title}</h3>
              <p>{detail}</p>
            </motion.article>
          ))}
        </motion.div>
        <p className="highlights-footnote">
          No separate awards or competitive achievements have been supplied for publication.
          <a href={profile.careerEzi} target="_blank" rel="noreferrer">View the profile <ArrowUpRight size={13} /></a>
        </p>
      </div>
    </section>
  );
}
