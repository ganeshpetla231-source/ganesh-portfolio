import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, BriefcaseBusiness, CalendarDays, Sparkles } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { profile } from '../data/portfolio.js';

export default function Experience() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="section journey-section" id="journey" aria-labelledby="journey-title">
      <div className="shell">
        <SectionHeading
          eyebrow="Experience & learning"
          title="A journey in"
          highlight="progress."
          description="A clear view of the professional experience and learning milestones shared on my profile."
          id="journey-title"
        />
        <motion.div
          className="journey-card"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <div className="journey-marker"><Sparkles size={19} /></div>
          <div className="journey-copy">
            <div className="journey-meta">
              <span className="journey-type"><BriefcaseBusiness size={14} /> Fellowship</span>
              <span><CalendarDays size={14} /> 2026</span>
            </div>
            <h3>AAROHAN AI Fellowship</h3>
            <p>
              Fellowship participant in the 2026 batch. This experience is part of my ongoing
              learning journey as I explore AI and software development.
            </p>
            <a className="text-link" href={profile.careerEzi} target="_blank" rel="noreferrer">
              View profile details <ArrowUpRight size={14} />
            </a>
          </div>
          <span className="journey-watermark">2026</span>
        </motion.div>
        <p className="experience-note">
          <span className="note-line" />
          No additional professional roles have been supplied for display.
        </p>
      </div>
    </section>
  );
}
