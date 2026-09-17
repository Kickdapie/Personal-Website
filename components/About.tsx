export default function About() {
  return (
    <section id="about" className="panel">
      <h2 className="panel-title flex items-center gap-2">
        <span aria-hidden>☾</span> ABOUT ME
      </h2>
      <div className="body-copy space-y-3">
        <p>
          I&apos;m a computer science student specializing in artificial intelligence, human–AI
          interaction, UI/UX tooling, and data science applications. Throughout my undergraduate
          experience, I&apos;ve chosen to push myself by completing my degree in three years while
          pursuing graduate-level coursework and research.
        </p>
        <p>
          My work spans research labs, industry internships, and personal projects, from developing
          multimodal AI systems, conducting disaster analytics, and even to building real
          production-grade software.
        </p>
        <p className="text-glow">
          Ultimately, I&apos;m driven by the idea that technology should help people think smarter,
          design faster, and solve meaningful problems.
        </p>
      </div>
    </section>
  )
}
