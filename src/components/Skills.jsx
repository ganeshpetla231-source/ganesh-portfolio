import { motion, useReducedMotion } from 'framer-motion';
import { Braces, Code2, Database, GitBranch, Layers3, Terminal } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { skillGroups } from '../data/portfolio.js';

const icons = [Code2, Layers3, Database, Terminal, GitBranch];

export default function Skills() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="section skills-section" id="skills" aria-labelledby="skills-title">
      <div className="shell">
        <SectionHeading
          eyebrow="Tools of the trade"
          title="A growing toolkit,"
          highlight="built with intention."
          description="The technologies I’m learning and using across my full-stack development journey."
          id="skills-title"
        />
        <motion.div
          className="skills-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          variants={{ visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.08 } } }}
        >
          {skillGroups.map((group, index) => {
            const Icon = icons[index];
            return (
              <motion.article
                className="skill-card"
                key={group.title}
                variants={reduceMotion ? undefined : {
                  hidden: { opacity: 0, y: 18 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
                }}
                whileHover={reduceMotion ? undefined : { y: -5 }}
              >
                <div className="skill-card-top">
                  <span className="skill-icon"><Icon size={19} strokeWidth={1.8} /></span>
                  <span className="skill-card-count">0{index + 1}</span>
                </div>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span className="skill-tag" key={skill}>
                      {skill === 'HTML5' || skill === 'CSS3' ? <Braces size={13} /> : null}
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
