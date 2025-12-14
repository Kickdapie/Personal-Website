export default function Coursework() {
  const courses = [
    'Machine Learning',
    'Linear Algebra',
    'Calculus',
    'Probability & Statistics',
    'Data Structures',
    'Computer Organization',
    'Cybersecurity',
    'Operating Systems'
  ]

  return (
    <section id="coursework" className="section-container bg-white">
      <h2 className="section-title">Coursework</h2>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {courses.map((course) => (
          <div
            key={course}
            className="bg-gray-50 rounded-lg p-4 hover:bg-primary-50 transition-colors border border-gray-200"
          >
            <p className="text-gray-800 font-medium">{course}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

