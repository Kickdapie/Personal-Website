export default function Research() {
  return (
    <section id="research" className="panel">
      <h2 className="panel-title flex items-center gap-2">
        <span aria-hidden>☾</span> RESEARCH EXPERIENCE
      </h2>

      <div className="space-y-6">
        <article>
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-2">
            <h3 className="text-glow text-lg sm:text-xl leading-snug">
              Dream Lab — Undergraduate Researcher
            </h3>
            <p className="text-sm text-mute shrink-0">Jan 2025 – May 2026</p>
          </div>
          <ul className="space-y-1.5 text-base text-[#c8c8c8] mb-3">
            <li className="bullet-dot">
              Conducted research in human–AI interaction and creativity support systems.
            </li>
            <li className="bullet-dot">
              Designed and implemented Mosaic, a retrieval-based inspiration and reflection
              assistant for UI designers.
            </li>
            <li className="bullet-dot">
              Built a full-stack Figma plugin using TypeScript, React, FastAPI, vector databases,
              and multimodal LLMs.
            </li>
            <li className="bullet-dot">
              Conducted user studies and analyzed quantitative and qualitative results.
            </li>
          </ul>
          <p className="text-sm text-mute italic">
            Focused on human-centered AI and creative tooling; Mosaic will also support thesis work
            on Creativity Support Tools.
          </p>
        </article>

        <div className="border-t border-line" />

        <article>
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-2">
            <h3 className="text-glow text-lg sm:text-xl leading-snug">
              UrbanResilience Lab — Research Assistant
            </h3>
            <p className="text-sm text-mute shrink-0">Jan 2025 – May 2026</p>
          </div>
          <ul className="space-y-1.5 text-base text-[#c8c8c8] mb-3">
            <li className="bullet-dot">
              Curated and processed satellite imagery, street-level imagery, and GIS datasets
              associated with natural disasters.
            </li>
            <li className="bullet-dot">
              Supported research on infrastructure resilience and environmental damage assessment.
            </li>
            <li className="bullet-dot">
              Evaluated computer vision models for events including the Palisades Fire.
            </li>
            <li className="bullet-dot">
              Collected and cleaned NOAA, wildfire, and flood datasets; used QGIS, shapefiles, and
              satellite imagery for geospatial analysis.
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
