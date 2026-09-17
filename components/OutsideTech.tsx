export default function OutsideTech() {
  const interests = [
    'Volleyball (setter)',
    'Photography and design',
    'Travel planning',
    'Hair & fashion experiments',
    'Enjoying beaches and hiking',
    'Playing video games',
  ]

  return (
    <section id="outside" className="panel">
      <h2 className="panel-title flex items-center gap-2">
        <span aria-hidden>☾</span> OUTSIDE OF TECH
      </h2>

      <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-1.5 text-base text-[#c8c8c8]">
        {interests.map((interest) => (
          <li key={interest} className="bullet-dot">
            {interest}
          </li>
        ))}
      </ul>
    </section>
  )
}
