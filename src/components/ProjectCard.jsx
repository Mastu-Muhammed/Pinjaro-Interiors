import { motion } from 'framer-motion'

function ProjectCard({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="card-surface overflow-hidden"
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover transition duration-700 hover:scale-105"
        />
      </div>
      <div className="space-y-3 p-6">
        <p className="eyebrow">{project.category}</p>
        <h3 className="font-display text-3xl font-semibold text-ink">{project.title}</h3>
        <p className="text-sm leading-7 text-stone">{project.description}</p>
      </div>
    </motion.article>
  )
}

export default ProjectCard
