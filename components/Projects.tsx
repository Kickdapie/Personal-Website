const projects = [
  {
    title: 'Mosaic — Multimodal Inspiration Assistant',
    description:
      'Retrieval-based inspiration and reflection assistant for UI designers. Full-stack Figma plugin with TypeScript, React, FastAPI, vector databases, and multimodal LLMs — helping designers explore similar patterns from sketches, screenshots, or prompts.',
  },
  {
    title: 'Sentiment Analysis of Environmental Discourse',
    description:
      'Analyzed public sentiment regarding whole milk policy and school nutrition programs. Applied VADER, RoBERTa, DistilBERT, TF–IDF, pandas, NewsRSS, and Reddit data in a four-person team comparing model performance.',
  },
  {
    title: 'Figma-to-Frontend MCP Server',
    description:
      'Designed the architecture of an automated Figma-to-code workflow and developed implementation plans for integrating LLM-based systems.',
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
