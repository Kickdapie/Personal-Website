export default function Experience() {
  return (
    <section id="experience" className="panel">
      <h2 className="panel-title flex items-center gap-2">
        <span aria-hidden>☾</span> INDUSTRY EXPERIENCE
      </h2>

      <div className="space-y-6">
        <article>
          <h3 className="text-glow text-lg sm:text-xl mb-1 leading-snug">
            Software Engineer Intern — Spanda AI Inc.
          </h3>
          <p className="text-sm text-mute mb-3">Summer 2024</p>
          <ul className="space-y-1.5 text-base text-[#c8c8c8]">
            <li className="bullet-dot">
              Developed predictive models on cricket datasets (sales, attendance, performance)
            </li>
            <li className="bullet-dot">
              Created LLM applications with RAG, agentic workflows, and Bayesian optimization
            </li>
            <li className="bullet-dot">Designed UI/UX for analytics dashboards</li>
            <li className="bullet-dot">Worked with databases, model hosting, and cloud deployment</li>
          </ul>
        </article>

        <div className="border-t border-line" />

        <article>
          <h3 className="text-glow text-lg sm:text-xl mb-1 leading-snug">
            Web Developer Intern — Piezopro
          </h3>
          <p className="text-sm text-mute mb-3">Jul 2024 - Present · 1 yr 6 mos</p>
          <ul className="space-y-1.5 text-base text-[#c8c8c8]">
            <li className="bullet-dot">Developed the website for an online business startup</li>
            <li className="bullet-dot">
              Worked alongside CEO to develop a website that effectively promoted products while
              maintaining a consistent and appealing design
            </li>
            <li className="bullet-dot">
              Worked with Wix to create the website along with HTML to ensure all links worked and
              designs were correctly implemented
            </li>
          </ul>
        </article>
      </div>
    </section>
  )
}
