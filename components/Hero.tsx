export default function Hero() {
  return (
    <section id="welcome" className="panel animate-fade-up">
      <h2 className="panel-title flex items-center gap-2">
        <span aria-hidden>☾</span> WELCOME TO DANNY.DEV/
      </h2>

      <div className="flex flex-col sm:flex-row gap-5 sm:gap-6">
        <div className="shrink-0 mx-auto sm:mx-0">
          <div className="border border-line p-1 bg-void shadow-glow">
            <img
              src="/Headshot.jpg"
              alt="Danny Nguyen headshot"
              className="w-36 h-36 sm:w-40 sm:h-40 object-cover object-top block"
            />
          </div>
          <p className="mt-2 text-center text-xs text-mute tracking-wide">danny.png</p>
        </div>

        <div className="min-w-0 flex-1">
          <p className="body-copy mb-3">
            Hey — I&apos;m <span className="text-glow">Danny Nguyen</span>, a computer science
            student specializing in{' '}
            <span className="text-glow">Artificial Intelligence</span>,{' '}
            <span className="text-glow">Human–AI Interaction</span>, and{' '}
            <span className="text-glow">Data Science</span>.
          </p>
          <p className="body-copy mb-4 text-mute">
            Accelerated degree path · Graduate-level research · Production-grade software
          </p>

          <p className="text-sm text-mute mb-2 tracking-wide">quick facts</p>
          <ul className="space-y-1.5 text-base text-[#c8c8c8]">
            <li className="bullet-dot">3-year CS degree path + graduate coursework</li>
            <li className="bullet-dot">Research in DreamLab &amp; UrbanResilience Lab</li>
            <li className="bullet-dot">Internships in AI systems &amp; web development</li>
            <li className="bullet-dot">Building multimodal &amp; creativity-support tools</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
