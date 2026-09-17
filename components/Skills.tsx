export default function Skills() {
  const skillCategories = [
    {
      title: 'Languages',
      items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'C++', 'SQL', 'HTML/CSS'],
    },
    {
      title: 'Frameworks & Tools',
      items: [
        'React',
        'Next.js',
        'FastAPI',
        'Streamlit',
        'Git',
        'Figma API',
        'Pandas',
        'NumPy',
        'Docker',
        'Kafka',
        'Celery',
        'Kong Gateway',
      ],
    },
    {
      title: 'AI/ML',
      items: [
        'PyTorch',
        'Transformers',
        'RAG',
        'Vector Databases',
        'LLMs',
        'embeddings',
        'multimodal models',
        'data processing',
      ],
    },
    {
      title: 'Data/Infra',
      items: ['SQLAlchemy', 'Neo4j (graph DB)', 'HPC (Slurm)', 'Pinecone', 'vector storage'],
    },
    {
      title: 'Other',
      items: ['UI/UX prototyping (Penpot, Figma)', 'data visualization'],
    },
  ]

  return (
    <section id="skills" className="panel">
      <h2 className="panel-title flex items-center gap-2">
        <span aria-hidden>☾</span> TECHNICAL SKILLS
      </h2>

      <div className="grid sm:grid-cols-2 gap-4">
        {skillCategories.map((category) => (
          <div key={category.title} className="border border-line rounded-md p-3 bg-void/50">
            <h3 className="text-glow text-base mb-2">{category.title}</h3>
            <div className="flex flex-wrap gap-1.5">
              {category.items.map((item) => (
                <span
                  key={item}
                  className="px-2 py-0.5 border border-line text-sm text-[#c8c8c8] rounded-sm hover:border-glow/40 hover:text-glow transition-colors"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
