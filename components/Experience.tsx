export default function Experience() {
  return (
    <section id="experience" className="panel">
      <h2 className="panel-title flex items-center gap-2">
        <span aria-hidden>☾</span> INDUSTRY EXPERIENCE
      </h2>

      <div className="space-y-6">
        <article>
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
            <h3 className="text-glow text-lg sm:text-xl leading-snug">
              Software Engineer Intern — Spanda AI
            </h3>
            <p className="text-sm text-mute shrink-0">Jun 2025 – Aug 2025</p>
          </div>
          <ul className="space-y-1.5 text-base text-[#c8c8c8]">
            <li className="bullet-dot">
              Developed AI systems using retrieval-augmented generation (RAG) pipelines and large
              language models.
            </li>
            <li className="bullet-dot">
              Collaborated on the design of an MCP-based Figma-to-frontend workflow.
            </li>
            <li className="bullet-dot">
              Produced documentation and internal tooling for future development.
            </li>
            <li className="bullet-dot">
              Also worked with predictive models, analytics dashboard UI/UX, databases, model
              hosting, and cloud deployment.
            </li>
          </ul>
        </article>

        <div className="border-t border-line" />

        <article>
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
            <h3 className="text-glow text-lg sm:text-xl leading-snug">
              IT Intern — Compass Group
            </h3>
            <p className="text-sm text-mute shrink-0">Feb 2026 – May 2026</p>
          </div>
          <ul className="space-y-1.5 text-base text-[#c8c8c8]">
            <li className="bullet-dot">
              Supported Windows, macOS, printers, kitchen display systems, and network
              infrastructure.
            </li>
            <li className="bullet-dot">
              Diagnosed software and hardware issues across multiple locations.
            </li>
            <li className="bullet-dot">
              Produced technical documentation and provided end-user support.
            </li>
          </ul>
        </article>

        <div className="border-t border-line" />

        <article>
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
            <h3 className="text-glow text-lg sm:text-xl leading-snug">
              Web Developer Intern — Piezopro
            </h3>
            <p className="text-sm text-mute shrink-0">Jul 2024 – Present</p>
          </div>
          <ul className="space-y-1.5 text-base text-[#c8c8c8]">
            <li className="bullet-dot">Developed the website for an online business startup</li>
            <li className="bullet-dot">
              Worked alongside the CEO to promote products while keeping a consistent, appealing
              design
            </li>
            <li className="bullet-dot">
              Built with Wix and HTML to ensure links and designs were correctly implemented
            </li>
          </ul>
        </article>
      </div>
    </section>
  )
}
