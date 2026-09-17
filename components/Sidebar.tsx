const navItems = [
  { name: 'Welcome', href: '#welcome' },
  { name: 'About', href: '#about' },
  { name: 'Education', href: '#education' },
  { name: 'Research', href: '#research' },
  { name: 'Publications', href: '#publications' },
  { name: 'Experience', href: '#experience' },
  { name: 'Skills', href: '#skills' },
  { name: 'Coursework', href: '#coursework' },
  { name: 'Projects', href: '#projects' },
  { name: 'Goals', href: '#goals' },
  { name: 'Outside Tech', href: '#outside' },
]

export default function Sidebar() {
  return (
    <aside className="space-y-4 lg:sticky lg:top-6 animate-fade-up" style={{ animationDelay: '120ms' }}>
      <nav className="panel">
        <h2 className="panel-title flex items-center gap-2">
          <span aria-hidden>☆</span> STARS
        </h2>
        <ul className="space-y-2.5 text-base sm:text-lg">
          {navItems.map((item) => (
            <li key={item.name}>
              <a href={item.href} className="link-glow flex items-center group">
                <span className="nav-star group-hover:text-glow">☆</span>
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="panel">
        <h2 className="panel-title">STATUS</h2>
        <p className="font-pixel text-[10px] leading-relaxed text-glow">
          ONLINE
          <span className="animate-blink">_</span>
        </p>
        <p className="mt-2 text-sm text-mute">Cornell M.Eng · Simons Fellow</p>
      </div>

      <div className="panel">
        <h2 className="panel-title">FOCUS</h2>
        <ul className="space-y-1.5 text-base text-[#c8c8c8]">
          <li className="flex gap-2"><span className="text-glow">›</span> AI systems</li>
          <li className="flex gap-2"><span className="text-glow">›</span> Human–AI interaction</li>
          <li className="flex gap-2"><span className="text-glow">›</span> Creativity support tools</li>
        </ul>
      </div>

      <div className="panel">
        <h2 className="panel-title">LINKS</h2>
        <ul className="space-y-1.5 text-base">
          <li>
            <a
              href="mailto:dannynuyen12345@gmail.com"
              className="link-glow flex items-center group"
            >
              <span className="nav-star group-hover:text-glow">☆</span>
              Email
            </a>
          </li>
          <li>
            <a
              href="https://github.com/kickdapie"
              target="_blank"
              rel="noopener noreferrer"
              className="link-glow flex items-center group"
            >
              <span className="nav-star group-hover:text-glow">☆</span>
              GitHub
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/danny-nguyen-75396728a/"
              target="_blank"
              rel="noopener noreferrer"
              className="link-glow flex items-center group"
            >
              <span className="nav-star group-hover:text-glow">☆</span>
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </aside>
  )
}
