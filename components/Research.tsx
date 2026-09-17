export default function Research() {
  return (
    <section id="research" className="panel">
      <h2 className="panel-title flex items-center gap-2">
        <span aria-hidden>☾</span> RESEARCH
      </h2>

      <div className="space-y-6">
        <article>
          <h3 className="text-glow text-lg sm:text-xl mb-2 leading-snug">
            DreamLab (Undergraduate Research Scholars Thesis) — Multimodal Inspiration Assistant
            (2025–2026)
          </h3>
          <p className="body-copy mb-3">
            I&apos;m developing an AI-powered assistant that supports web/UI designers by retrieving
            visual and textual inspiration from sketches, prompts, or webpage elements. This
            application will be used in my undergraduate thesis where I will test the effect of
            Creativity Support Tools on computer science students.
          </p>
          <p className="body-copy mb-2">My project combines:</p>
          <ul className="space-y-1.5 text-base text-[#c8c8c8] mb-3">
            <li className="bullet-dot">Research on Creativity Support Tools</li>
            <li className="bullet-dot">Large image and HTML datasets</li>
            <li className="bullet-dot">Interaction design principles</li>
            <li className="bullet-dot">Agentic workflows for design iteration</li>
          </ul>
          <p className="text-sm text-mute italic">
            I work in DREAMLab, focusing on human-centered AI and creative tooling.
          </p>
        </article>

        <div className="border-t border-line" />

        <article>
          <h3 className="text-glow text-lg sm:text-xl mb-2 leading-snug">
            UrbanResilience Lab — Natural Disaster Data Analysis
          </h3>
          <p className="body-copy mb-2">
            I contributed to multiple disaster-focused projects, including:
          </p>
          <ul className="space-y-1.5 text-base text-[#c8c8c8] mb-3">
            <li className="bullet-dot">Collecting and cleaning NOAA, wildfire, and flood datasets</li>
            <li className="bullet-dot">Geospatial analysis using QGIS, shapefiles, and satellite imagery</li>
            <li className="bullet-dot">
              Supporting PhD students with modeling disaster impacts and infrastructure vulnerability
            </li>
          </ul>
          <p className="text-sm text-mute italic">
            This work strengthened my interest in applying AI toward environmental resilience.
          </p>
        </article>
      </div>
    </section>
  )
}
