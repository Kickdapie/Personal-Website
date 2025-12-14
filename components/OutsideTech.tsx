export default function OutsideTech() {
  const interests = [
    'Volleyball (setter)',
    'Photography and design',
    'Travel planning',
    'Hair & fashion experiments',
    'Enjoying beaches and hiking',
    'Playing video games'
  ]

  return (
    <section id="outside" className="section-container bg-gray-50">
      <h2 className="section-title">Outside of Tech</h2>
      
      <div className="card">
        <div className="grid md:grid-cols-2 gap-4">
          {interests.map((interest, index) => (
            <div
              key={index}
              className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-primary-50 transition-colors"
            >
              <span className="text-primary-600 text-xl">•</span>
              <p className="text-gray-800">{interest}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

