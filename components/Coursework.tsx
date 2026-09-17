export default function Coursework() {
  const courses = [
    'Machine Learning',
    'Linear Algebra',
    'Calculus',
    'Probability & Statistics',
    'Data Structures',
    'Computer Organization',
    'Cybersecurity',
    'Operating Systems',
  ]

  return (
    <section id="coursework" className="panel">
      <h2 className="panel-title flex items-center gap-2">
        <span aria-hidden>☾</span> COURSEWORK
      </h2>

      <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-1.5 text-base text-[#c8c8c8]">
        {courses.map((course) => (
          <li key={course} className="flex gap-2">
            <span className="text-glow shrink-0">-</span>
            {course}
          </li>
        ))}
      </ul>
    </section>
  )
}
