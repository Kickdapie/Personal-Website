const projects = [
  {
    title: 'Multimodal Inspiration Assistant',
    description:
      'AI model and UI tool that helps designers explore similar websites or design patterns from sketches, screenshots, or conceptual prompts.',
  },
  {
    title: 'Weather Notification System',
    description:
      'Startup script service for my laptop that fetches real-time weather data and gives personalized forecasts or alerts.',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="panel">
      <h2 className="panel-title flex items-center gap-2">
        <span aria-hidden>☾</span> PROJECTS
      </h2>

      <div className="space-y-4">
        {projects.map((project) => (
          <article key={project.title} className="border border-line rounded-md p-3 bg-void/50">
            <h3 className="text-glow text-lg mb-2 flex gap-2">
              <span className="text-glow/60 shrink-0">-</span>
              {project.title}
            </h3>
            <p className="body-copy pl-4">{project.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
