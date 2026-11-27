import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Award, FileImage } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { certifications, profile } from '../data/portfolio.js';

export default function Certifications() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="section certifications-section" id="certifications" aria-labelledby="certifications-title">
      <div className="shell">
        <SectionHeading
          eyebrow="Certifications"
          title="A record of"
          highlight="continued learning."
          id="certifications-title"
        />
        <motion.div
          className="cert-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{ visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.1 } } }}
        >
          {certifications.map((certificate) => (
            <motion.article
              className="cert-card"
              key={certificate.title}
              variants={reduceMotion ? undefined : {
                hidden: { opacity: 0, y: 15 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
              }}
            >
              <span className="cert-icon"><Award size={21} /></span>
              <div className="cert-detail">
                <span className="cert-date">{certificate.date}</span>
                <h3>{certificate.title}</h3>
                <p>{certificate.issuer}</p>
              </div>
              <span className="cert-preview-note"><FileImage size={14} /> Preview unavailable</span>
            </motion.article>
          ))}
        </motion.div>
        <p className="cert-footnote">
          Certificate files weren&apos;t included, so previews are not available yet.{' '}
          <a href={profile.careerEzi} target="_blank" rel="noreferrer">
            Visit CareerEzi <ArrowUpRight size={13} />
          </a>
        </p>
      </div>
    </section>
  );
}
