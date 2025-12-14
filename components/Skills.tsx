export default function Skills() {
  const skillCategories = [
    {
      title: 'Languages',
      items: ['Python', 'Java', 'C++', 'JavaScript/TypeScript', 'HTML/CSS', 'SQL']
    },
    {
      title: 'AI/ML',
      items: ['LLMs', 'embeddings', 'RAG', 'multimodal models', 'data processing']
    },
    {
      title: 'Frameworks & Tools',
      items: ['FastAPI', 'Streamlit', 'React', 'Next.js', 'Docker', 'Kafka', 'Celery', 'Kong Gateway']
    },
    {
      title: 'Data/Infra',
      items: ['SQLAlchemy', 'Neo4j (graph DB)', 'HPC (Slurm)', 'Pinecone', 'vector storage']
    },
    {
      title: 'Other',
      items: ['UI/UX prototyping (Penpot, Figma)', 'Git', 'data visualization']
    }
  ]

  return (
    <section id="skills" className="section-container bg-gray-50">
      <h2 className="section-title">🔧 Technical Skills</h2>
      
      <div className="grid md:grid-cols-2 gap-6">
        {skillCategories.map((category) => (
          <div key={category.title} className="card">
            <h3 className="text-xl font-bold text-gray-900 mb-4">{category.title}</h3>
            <div className="flex flex-wrap gap-2">
              {category.items.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium"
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

