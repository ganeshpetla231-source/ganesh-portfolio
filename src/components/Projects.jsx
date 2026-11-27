import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, GitFork, Github, Layers3 } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { profile, projects } from '../data/portfolio.js';

function ProjectPreview({ type, title }) {
  if (type === 'contacts') {
    return (
      <div className="mini-app contacts-preview" aria-label={`Illustrative ${title} project preview`}>
        <div className="mini-app-bar"><span /><span /><span /><b>contacts</b></div>
        <div className="contacts-body">
          <div className="contacts-side"><i /><i /><i /></div>
          <div className="contacts-content">
            <span className="preview-kicker">YOUR ADDRESS BOOK</span>
            <strong>People, in one place.</strong>
            <div className="contact-row"><i>AP</i><span><b>Alex Parker</b><small>alex@example.com</small></span><em /></div>
            <div className="contact-row"><i>JM</i><span><b>Jamie Morgan</b><small>jamie@example.com</small></span><em /></div>
            <div className="contact-row"><i>TK</i><span><b>Taylor Kim</b><small>taylor@example.com</small></span><em /></div>
          </div>
        </div>
        <span className="preview-caption">ILLUSTRATIVE PREVIEW</span>
      </div>
    );
  }

  const labels = {
    talkready: ['PRACTICE MODE', 'Make space to practice.', 'notes · prompts · reflection'],
    organic: ['PROJECT REPOSITORY', 'Organic Farming', 'Explore the source repository'],
    invoice: ['PROJECT REPOSITORY', 'Invoice Generator', 'Explore the source repository'],
    itda: ['PROJECT REPOSITORY', 'ITDA', 'Explore the source repository'],
    mern: ['HTML5 · CSS3', 'MERN-ITDA', 'Explore the source repository'],
    isro: ['HTML PROJECT', 'ISRO-1', 'Explore the source repository'],
  }[type];

  return (
    <div className={`abstract-preview preview-${type}`} aria-label={`${title} project card artwork`}>
      <span className="abstract-orb" />
      <span className="abstract-mark">{type === 'talkready' ? '01' : <Layers3 size={27} strokeWidth={1.4} />}</span>
      <span className="abstract-copy">
        <small>{labels[0]}</small>
        <strong>{labels[1]}</strong>
        <em>{labels[2]}</em>
      </span>
      <span className="preview-caption">REPOSITORY CARD</span>
    </div>
  );
}

function ProjectCard({ project, index, reduceMotion }) {
  const repoUrl = `${profile.github}/${project.repository}`;

  return (
    <motion.article
      className={`project-card${project.featured ? ' project-featured' : ''}`}
      variants={reduceMotion ? undefined : {
        hidden: { opacity: 0, y: 22 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.48, delay: Math.min(index * 0.035, 0.2) } },
      }}
      whileHover={reduceMotion ? undefined : { y: -5 }}
    >
      <div className="project-visual">
        {project.image ? (
          <img
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            style={{ objectPosition: project.imagePosition }}
          />
        ) : (
          <ProjectPreview type={project.preview} title={project.title} />
        )}
        {project.featured && <span className="featured-label">Featured</span>}
      </div>
      <div className="project-content">
        <div className="project-eyebrow">
          <span>{project.category}</span>
          {project.fork && <span className="fork-indicator"><GitFork size={13} /> Fork</span>}
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        {project.technologies.length > 0 && (
          <div className="project-tags">
            {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
          </div>
        )}
        <div className="project-links">
          <a href={repoUrl} target="_blank" rel="noreferrer">
            <Github size={15} /> Source code <ArrowUpRight size={14} />
          </a>
          {project.demo && (
            <a className="demo-link" href={project.demo} target="_blank" rel="noreferrer">
              <ExternalLink size={14} /> Live demo
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="section projects-section" id="projects" aria-labelledby="projects-title">
      <div className="shell">
        <SectionHeading
          eyebrow="Selected work"
          title="A few things"
          highlight="I’ve been building."
          description="Projects and public repositories from my learning journey. Forked repositories are clearly labeled, and links lead directly to their source."
          id="projects-title"
        />
        <motion.div
          className="projects-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.06 }}
          variants={{ visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.06 } } }}
        >
          {projects.map((project, index) => (
            <ProjectCard key={project.repository} project={project} index={index} reduceMotion={reduceMotion} />
          ))}
        </motion.div>
        <a className="all-projects-link" href={profile.github} target="_blank" rel="noreferrer">
          See all public repositories <ArrowUpRight size={15} />
        </a>
      </div>
    </section>
  );
}
