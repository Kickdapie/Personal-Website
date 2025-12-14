export default function Experience() {
  return (
    <section id="experience" className="section-container bg-white">
      <h2 className="section-title">Industry Experience</h2>
      
      <div className="space-y-8">

        <div className="card">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            Software Engineer Intern — Spanda AI Inc.
          </h3>
          <p className="text-gray-500 text-sm mb-4">Summer 2024</p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
            <li>Developed predictive models on cricket datasets (sales, attendance, performance)</li>
            <li>Created LLM applications with RAG, agentic workflows, and Bayesian optimization</li>
            <li>Designed UI/UX for analytics dashboards</li>
            <li>Worked with databases, model hosting, and cloud deployment</li>
          </ul>
        </div>

        <div className="card">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            Web Developer Intern — Piezopro
          </h3>
          <p className="text-gray-500 text-sm mb-4">Jul 2024 - Present · 1 yr 6 mos</p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
            <li>Developed the website for an online business startup</li>
            <li>Worked alongside CEO to develop a website that effectively promoted products while maintaining a consistent and appealing design</li>
            <li>Worked with Wix to create the website along with HTML to ensure all links worked and designs were correctly implemented</li>
          </ul>
        </div>

       
      </div>
    </section>
  )
}

