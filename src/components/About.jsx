import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Brain, Code2, MessageCircleMore, Sparkles } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { profile } from '../data/portfolio.js';

const qualities = [
  { icon: Code2, title: 'Full-stack focus', text: 'Growing across the React, Node.js, Express, and MongoDB stack.' },
  { icon: Sparkles, title: 'Curious builder', text: 'Motivated by practical ideas and learning through projects.' },
  { icon: MessageCircleMore, title: 'People-minded', text: 'Enjoys clear communication, collaboration, and thoughtful problem-solving.' },
];

export default function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="section about-section" id="about" aria-labelledby="about-title">
      <div className="shell">
        <SectionHeading eyebrow="A little about me" title="Learning by building," highlight="growing with purpose." id="about-title" />
        <div className="about-layout">
          <motion.div
            className="about-story"
            initial={reduceMotion ? false : { opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <span className="story-index">01 / MY STORY</span>
            <h3>From a new perspective to a new kind of problem-solving.</h3>
            <p>
              I&apos;m interested in full-stack web development and the craft of making digital
              experiences feel clear, useful, and easy to navigate. My learning journey is focused
              on the MERN stack — from building interfaces with React to understanding APIs,
              server-side development, and MongoDB.
            </p>
            <p>
              As part of the AAROHAN AI Fellowship (2026), I&apos;m broadening my exposure to
              technology and learning through hands-on work. I&apos;m especially interested in
              developing real-world applications, approaching problems methodically, and
              communicating clearly as I work with others.
            </p>
            <a className="text-link" href={profile.careerEzi} target="_blank" rel="noreferrer">
              Explore my CareerEzi profile <ArrowUpRight size={15} />
            </a>
          </motion.div>
          <motion.div
            className="quality-list"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{ visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.1 } } }}
          >
            {qualities.map(({ icon: Icon, title, text }, index) => (
              <motion.article
                className="quality-card"
                key={title}
                variants={reduceMotion ? undefined : {
                  hidden: { opacity: 0, y: 16 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
                }}
              >
                <span className="quality-number">0{index + 1}</span>
                <span className="quality-icon"><Icon size={20} strokeWidth={1.8} /></span>
                <div><h4>{title}</h4><p>{text}</p></div>
              </motion.article>
            ))}
            <div className="about-note">
              <Brain size={18} />
              <span>English &amp; Telugu</span>
              <span className="note-divider" />
              <span>Open to opportunities</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
