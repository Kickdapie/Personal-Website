const projects = [
  {
    title: 'Multimodal Inspiration Assistant',
    description: 'AI model and UI tool that helps designers explore similar websites or design patterns from sketches, screenshots, or conceptual prompts.'
  },
  {
    title: 'Weather Notification System',
    description: 'Startup script service for my laptop that fetches real-time weather data and gives personalized forecasts or alerts.'
  }
]

export default function Projects() {
  return (
    <section id="projects" className="section-container bg-gray-50">
      <h2 className="section-title">Projects</h2>
      
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <div key={project.title} className="card">
            <h3 className="text-xl font-bold text-gray-900 mb-3">{project.title}</h3>
            <p className="text-gray-700">{project.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

