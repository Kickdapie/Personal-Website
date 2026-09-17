export default function About() {
  return (
    <section id="about" className="panel">
      <h2 className="panel-title flex items-center gap-2">
        <span aria-hidden>☾</span> ABOUT ME
      </h2>
      <div className="body-copy space-y-3">
        <p>
          I&apos;m a computer science student specializing in artificial intelligence, human–AI
          interaction, UI/UX tooling, and data science applications. I completed my B.A. in Computer
          Science at Texas A&amp;M University (Summa Cum Laude, Engineering Honors) on an accelerated
          path with minors in Mathematics and Business, and I&apos;m continuing at Cornell University
          for an M.Eng. in Computer Science as a James H. and Marilyn H. Simons Graduate Fellow.
        </p>
        <p>
          My work spans research labs, industry internships, and personal projects — from building
          Mosaic, a retrieval-based inspiration and reflection assistant for UI designers, to
          disaster analytics with computer vision, and shipping production-minded software.
        </p>
        <p className="text-glow">
          Ultimately, I&apos;m driven by the idea that technology should help people think smarter,
          design faster, and solve meaningful problems.
        </p>
      </div>
    </section>
  )
}
