export default function Education() {
  return (
    <section id="education" className="panel">
      <h2 className="panel-title flex items-center gap-2">
        <span aria-hidden>☾</span> EDUCATION
      </h2>

      <div className="space-y-6">
        <article>
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-2">
            <h3 className="text-glow text-lg sm:text-xl leading-snug">Cornell University</h3>
            <p className="text-sm text-mute shrink-0">Expected May 2027</p>
          </div>
          <p className="body-copy mb-2">M.Eng. in Computer Science</p>
          <ul className="space-y-1.5 text-base text-[#c8c8c8]">
            <li className="bullet-dot">James H. and Marilyn H. Simons Graduate Fellowship</li>
          </ul>
        </article>

        <div className="border-t border-line" />

        <article>
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-2">
            <h3 className="text-glow text-lg sm:text-xl leading-snug">Texas A&amp;M University</h3>
            <p className="text-sm text-mute shrink-0">May 2026</p>
          </div>
          <p className="body-copy mb-1">B.A. in Computer Science</p>
          <p className="text-sm text-mute mb-2">Minor in Mathematics · Minor in Business · GPA: 3.97/4.00</p>
          <ul className="space-y-1.5 text-base text-[#c8c8c8]">
            <li className="bullet-dot">Summa Cum Laude</li>
            <li className="bullet-dot">Engineering Honors</li>
            <li className="bullet-dot">Research Scholars Award · URS Program</li>
          </ul>
        </article>
      </div>
    </section>
  )
}
