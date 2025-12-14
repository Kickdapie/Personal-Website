export default function Research() {
  return (
    <section id="research" className="section-container bg-gray-50">
      <h2 className="section-title">Research</h2>
      
      <div className="space-y-8">
        <div className="card">
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            DreamLab (Undergraduate Research Scholars Thesis) — Multimodal Inspiration Assistant (2025–2026)
          </h3>
          <p className="text-gray-700 mb-4">
            I'm developing an AI-powered assistant that supports web/UI designers by retrieving visual and textual inspiration from sketches, prompts, or webpage elements. This application will be used in my undergraduate thesis where I will test the effect of Creativity Support Tools on computer science students.
          </p>
          <p className="text-gray-700 mb-4">My project combines:</p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
            <li>Research on Creativity Support Tools</li>
            <li>Large image and HTML datasets</li>
            <li>Interaction design principles</li>
            <li>Agentic workflows for design iteration</li>
          </ul>
          <p className="text-gray-600 mt-4 italic">
            I work in DREAMLab, focusing on human-centered AI and creative tooling.
          </p>
        </div>

        <div className="card">
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            UrbanResilience Lab — Natural Disaster Data Analysis
          </h3>
          <p className="text-gray-700 mb-4">
            I contributed to multiple disaster-focused projects, including:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
            <li>Collecting and cleaning NOAA, wildfire, and flood datasets</li>
            <li>Geospatial analysis using QGIS, shapefiles, and satellite imagery</li>
            <li>Supporting PhD students with modeling disaster impacts and infrastructure vulnerability</li>
          </ul>
          <p className="text-gray-600 mt-4 italic">
            This work strengthened my interest in applying AI toward environmental resilience.
          </p>
        </div>
      </div>
    </section>
  )
}

