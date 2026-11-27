import { motion, useReducedMotion } from 'framer-motion';

export default function SectionHeading({ eyebrow, title, highlight, description, id }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="section-heading"
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: reduceMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2 id={id}>
        {title} {highlight && <span className="text-gradient">{highlight}</span>}
      </h2>
      {description && <p>{description}</p>}
    </motion.div>
  );
}
