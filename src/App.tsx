import { useEffect, useMemo, useState } from 'react';
import ProjectCard from './ProjectCard';
import { projects } from './projects';

type Mode = 'code' | 'design';

/* ── Data ─────────────────────────────────────────────────────────────────── */
const AI_PIECES = [
  { title: 'NEXUS — Gaming Storefront', note: 'Dark-themed game store — featured spotlight plus a filterable 80-title browse view.', col: '#3b82f6', imgs: ['/previews/nexus.webp'], href: 'https://revise-fast-72772946.figma.site/' },
  { title: 'Bharat Bazaar', note: 'Cultural e-commerce concept — traditional Indian instruments, crafts, and rentals.', col: '#dc2626', imgs: ['/previews/bharat.webp'], href: 'https://floret-black-07358215.figma.site/' },
];

const CERTS: [string, string, string][] = [
  ['Back-End Developer, ABAP Cloud', 'SAP', 'SAP Certified'],
  ['Back-End Developer, Cloud Application Programming Model', 'SAP', 'SAP Certified'],
  ['Introduction to Generative AI for Developers', 'Microsoft', 'Course certificate'],
  ['Introduction to Agile Development and Scrum', 'IBM', 'Course certificate'],
];

const SKILLS: [string, string[]][] = [
  ['Languages', ['Python', 'TypeScript', 'JavaScript', 'Java', 'SQL']],
  ['Web & Tools', ['React', 'Flask', 'Firebase', 'PostgreSQL', 'pytest', 'Docker', 'HTML', 'CSS', 'Git', 'Figma']],
  ['Foundations', ['Object-Oriented Programming', 'Data Structures', 'DBMS', 'Operating Systems']],
];

const FACTS: [string, string][] = [
  ['Education', 'SVIT Vasad · 2027'],
  ['Location', 'Vadodara, Gujarat'],
  ['Languages', 'Gujarati, Hindi, English'],
];

const SECTIONS: Record<string, string> = {
  work: 'Projects', skills: 'Skills', design: 'Design', about: 'About', contact: 'Contact',
};

const ORDER: Record<Mode, string[]> = {
  code: ['work', 'skills', 'about', 'contact'],
  design: ['design', 'work', 'skills', 'about', 'contact'],
};

const EGYPT_FRAMES = [
  { src: '/previews/egypt-1.webp', n: '01', t: 'Cover' },
  { src: '/previews/egypt-5.webp', n: '05', t: 'Political Structure' },
  { src: '/previews/egypt-7.webp', n: '07', t: 'Innovations' },
  { src: '/previews/egypt-9.webp', n: '09', t: 'Medicine' },
];

const RESUME = '/Shreyank_Parmar_Resume.pdf';

const EGYPT_EMBED =
  'https://embed.figma.com/proto/LvHg6ubcVzGz0yJJCe5Bbu/Untitled?node-id=0-1&embed-host=share';
const EGYPT_LINK =
  'https://www.figma.com/proto/LvHg6ubcVzGz0yJJCe5Bbu/Untitled?node-id=0-1&t=RhsqVmO5RPFSkChl-1';

/* ── Hooks ────────────────────────────────────────────────────────────────── */

function useScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        setP(h > 0 ? Math.min(1, window.scrollY / h) : 0);
      });
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => { window.removeEventListener('scroll', update); cancelAnimationFrame(raf); };
  }, []);
  return p;
}

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState('');
  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.4;
      let current = '';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [ids]);
  return active;
}

function SecHead({ num, label, title, mode }: { num: string; label: string; title: React.ReactNode; mode: Mode }) {
  return (
    <header className="sec-head">
      <div className="sec-kicker">
        {mode === 'code'
          ? <><span className="mono">{'// '}{num}</span><span className="mono">{label.toLowerCase()}</span></>
          : <><span className="serif-i">№ {num}</span><span>{label}</span></>}
        <i />
      </div>
      <h2 className="sec-title">{title}</h2>
    </header>
  );
}

function Ext({ href, children, className = 'link' }: { href: string; children: React.ReactNode; className?: string }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}<span aria-hidden="true"> ↗</span></a>;
}

/* ── Top bar ──────────────────────────────────────────────────────────────── */

function Toggle({ mode, onSwitch, className = '' }: { mode: Mode; onSwitch: (m: Mode, el: HTMLElement) => void; className?: string }) {
  return (
    <div className={`toggle ${className}`} role="group" aria-label="View portfolio as">
      <span className="toggle-thumb" aria-hidden="true" />
      {(['code', 'design'] as Mode[]).map(m => (
        <button key={m} data-m={m} aria-pressed={mode === m} onClick={e => mode !== m && onSwitch(m, e.currentTarget)}>
          {m === 'code' ? <span className="mono">{'</>'}</span> : <span className="serif-i">Aa</span>}
          {m === 'code' ? 'Code' : 'Design'}
        </button>
      ))}
    </div>
  );
}

function TopBar({ mode, onSwitch, progress }: { mode: Mode; onSwitch: (m: Mode, el: HTMLElement) => void; progress: number }) {
  const ids = ORDER[mode];
  const active = useActiveSection(ids);
  return (
    <header className="bar">
      <div className="bar-in">
        <a href="#top" className="mark" aria-label="Shreyank Parmar, back to top">
          <span className="mark-sp">SP</span>
          <span className="mark-name">Shreyank Parmar</span>
        </a>
        <nav className="bar-nav" aria-label="Sections">
          {ids.map((id, i) => (
            <a key={id} href={`#${id}`} className={active === id ? 'on' : ''} aria-current={active === id ? 'true' : undefined}>
              <span className="n">{String(i + 1).padStart(2, '0')}</span>{SECTIONS[id]}
            </a>
          ))}
        </nav>
        <a className="bar-resume" href={RESUME} target="_blank" rel="noopener noreferrer">Resume <span aria-hidden="true">↗</span></a>
        <Toggle mode={mode} onSwitch={onSwitch} className="toggle-bar" />
      </div>
      <div className="bar-progress" aria-hidden="true"><i style={{ transform: `scaleX(${progress})` }} /></div>
    </header>
  );
}

/* ── Hero ─────────────────────────────────────────────────────────────────── */

function PortraitFilter() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <filter id="pf-natural" colorInterpolationFilters="sRGB">
        <feComponentTransfer>
          <feFuncR type="gamma" amplitude="1.03" exponent="0.86" offset="0.012" />
          <feFuncG type="gamma" amplitude="1" exponent="0.88" offset="0.01" />
          <feFuncB type="gamma" amplitude="0.96" exponent="0.9" offset="0.035" />
        </feComponentTransfer>
      </filter>
    </svg>
  );
}


function Hero({ mode }: { mode: Mode }) {
  const design = mode === 'design';
  return (
    <section id="top" className="hero" aria-label="Introduction">
      <div className="hero-main">
        <div className="hero-text">
          <div className="hero-meta">
            <span className="avail"><i />Open to opportunities</span>
            <span>SVIT Vasad · Class of 2027 · 9.19 CGPA</span>
          </div>
          <h1 className="name"><span className="name-a">Shreyank</span>{' '}<span className="name-b">Parmar</span></h1>
          <p className="role">{design ? 'Interface & visual design' : 'Computer Science & Design Student'}</p>
          <p className="lede">{design
            ? 'I design interfaces in Figma and build them in React. My work ranges from webcam practice screens to editorial layouts.'
            : 'I built practice challenges for an Indian Sign Language app. In a separate Python project, I wrote 22 automated tests, including checks for access to private code snippets.'}</p>
          <div className="hero-cta">
            <a className="btn btn-solid" href={design ? '#design' : '#work'}>{design ? 'View designs' : 'View projects'} ↓</a>
            <Ext href="https://github.com/Shreyank5478">GitHub</Ext>
            <Ext href="https://www.linkedin.com/in/shreyank7836">LinkedIn</Ext>
            <a className="link" href="mailto:shreyank6341@gmail.com">Email</a>
          </div>
        </div>
        <figure className="portrait">
          <PortraitFilter />
          <span className="portrait-ring" aria-hidden="true" />
          <div className="portrait-frame">
            <img src="/shreyank-cutout.png" alt="Shreyank Parmar" width={433} height={577} fetchPriority="high" />
          </div>
          <figcaption className="portrait-tag" aria-hidden="true">
            {design ? <span className="serif-i">That’s me.</span> : <span className="mono">$ whoami</span>}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

const numbered = projects.map((p, i) => ({ ...p, num: String(i + 1).padStart(2, '0') }));

function Work({ num, mode }: { num: string; mode: Mode }) {
  return (
    <section id="work" className="section" aria-label="Projects">
      <SecHead num={num} label="Work" mode={mode} title={<>Selected <em>projects</em></>} />
      <div className="project-grid grid grid-cols-1 gap-5">
        {numbered.map(p => <ProjectCard key={p.id} project={p} number={p.num} />)}
      </div>
      <aside className="more-work flex flex-wrap items-baseline gap-x-6 gap-y-2">
        <span className="mono">Also built</span>
        <Ext href="https://github.com/Shreyank5478/Moodmate">Moodmate</Ext>
        <p>Flask and DeepFace pair a facial expression with a playful quote and a Spotify track.</p>
      </aside>
    </section>
  );
}

/* ── Skills ───────────────────────────────────────────────────────────────── */

type Usage = { skill: string; group: string; used: string[] };

function useSkillUsage(): Usage[] {
  return useMemo(() => SKILLS.flatMap(([group, items]) => items.map(skill => {
    const used = numbered.filter(p => p.tags.includes(skill)).map(p => p.num);
    return { skill, group, used };
  })), []);
}

const COLS = numbered.map(p => ({ id: p.num, name: p.title }));
const nameOf = (id: string) => COLS.find(c => c.id === id)?.name ?? id;

/* Where-used matrix — skills against the projects that actually use them. */
function SkillsMatrix({ data, mode }: { data: Usage[]; mode: Mode }) {
  const used = data.filter(d => d.used.length).sort((a, b) => b.used.length - a.used.length);
  const rest = data.filter(d => !d.used.length);
  const [hover, setHover] = useState<string | null>(null);
  return (
    <div className="matrix-wrap">
      <div className="term-bar" aria-hidden="true">
        <i /><i /><i />
        <span>{mode === 'code' ? '$ skills --where-used' : 'Where each skill shows up'}</span>
      </div>
      <div className="matrix-scroll">
        <table className="matrix">
          <thead>
            <tr>
              <th scope="col" className="mx-skill">Skill</th>
              {COLS.map(c => (
                <th key={c.id} scope="col" className={hover === c.id ? 'hot' : ''} onMouseEnter={() => setHover(c.id)} onMouseLeave={() => setHover(null)}>
                  <span className="mx-id">{c.id}</span><span className="mx-name">{c.name}</span>
                </th>
              ))}
              <th scope="col" className="mx-count">Used in</th>
            </tr>
          </thead>
          <tbody>
            {used.map(d => (
              <tr key={d.skill}>
                <th scope="row" className="mx-skill">{d.skill}</th>
                {COLS.map(c => (
                  <td key={c.id} className={hover === c.id ? 'hot' : ''}>
                    {d.used.includes(c.id) ? <span className="dot" role="img" aria-label={`Used in ${c.name}`} /> : <span className="nodot" aria-hidden="true" />}
                  </td>
                ))}
                <td className="mx-count">{d.used.length}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="mx-list">
        {used.map(d => (
          <li key={d.skill}>
            <div className="mx-list-head"><span>{d.skill}</span><b>{d.used.length}</b></div>
            <div className="chips">{d.used.map(id => <span key={id} className="chip">{nameOf(id)}</span>)}</div>
          </li>
        ))}
      </ul>
      <div className="also">
        <span className="also-label">Also in the toolkit</span>
        <div className="also-groups">
          {SKILLS.map(([g]) => {
            const items = rest.filter(r => r.group === g);
            return items.length ? (
              <div key={g} className="also-row">
                <h4>{g}</h4>
                <div className="chips">{items.map(i => <span key={i.skill} className="chip">{i.skill}</span>)}</div>
              </div>
            ) : null;
          })}
        </div>
      </div>
    </div>
  );
}

function Skills({ num, mode }: { num: string; mode: Mode }) {
  const data = useSkillUsage();
  return (
    <section id="skills" className="section" aria-label="Skills">
      <SecHead num={num} label="Skills" mode={mode} title={<>Skills <em>in use</em></>} />
      <div className="skills-stage">
        <SkillsMatrix data={data} mode={mode} />
        {mode === 'code' && <p className="mt-6 leading-relaxed"><strong>CS fundamentals</strong> · Data structures, object-oriented programming, databases, operating systems and computer networks</p>}
      </div>
    </section>
  );
}

/* ── Design ───────────────────────────────────────────────────────────────── */

function EgyptFrame({ f }: { f: typeof EGYPT_FRAMES[number] }) {
  return (
    <figure className="eg-frame">
      <img className="eg-img" src={f.src} alt={`Album page ${f.n}: ${f.t}`} width={774} height={854} loading="lazy" />
      <figcaption><span>{f.n}</span>{f.t}</figcaption>
    </figure>
  );
}

function EgyptPlayer() {
  const [on, setOn] = useState(false);
  return on ? (
    <div className="egypt-stage">
      <iframe src={EGYPT_EMBED} title="Explore Ancient Egypt — Figma prototype" allowFullScreen />
      <button className="eg-close" onClick={() => setOn(false)}>Back to frames</button>
    </div>
  ) : (
    <div className="eg-frames">
      {EGYPT_FRAMES.map(f => <EgyptFrame key={f.n} f={f} />)}
      <button className="eg-play" onClick={() => setOn(true)}><i aria-hidden="true">▶</i>Play the prototype here</button>
    </div>
  );
}

function Design({ num, mode }: { num: string; mode: Mode }) {
  return (
    <section id="design" className="section design" aria-label="Design">
      <SecHead num={num} label="Design" mode={mode}
        title={<>Design <em>work</em></>} />
      <article className="design-note">
        <h3>Practising a sign while watching the camera</h3>
        <p>{projects[0].decision}</p>
        <Ext href={projects[0].proof}>Explore the practice interface code</Ext>
      </article>

      <div className="made">
        <span className="made-tag">Made by hand</span>
        <span className="made-rule" />
      </div>
      <article className="egypt">
        <div className="egypt-info">
          <div>
            <h3>Explore Ancient Egypt — Editorial Carousel</h3>
            <p>I used a repeating page layout and a brown-and-gold palette to connect nine illustrated chapters on Ancient Egypt.</p>
          </div>
          <div className="egypt-side">
            <dl className="egypt-spec">
              <div><dt>Frames</dt><dd>9</dd></div>
              <div><dt>Tool</dt><dd>Figma</dd></div>
              <div><dt>Year</dt><dd>2026</dd></div>
            </dl>
            <div className="swatches" aria-label="Palette: brown and gold">
              {['#3b2414', '#5e4b3a', '#a8742f', '#d9a441', '#f1dfb4'].map(c => <i key={c} style={{ background: c }} title={c} />)}
            </div>
            <Ext href={EGYPT_LINK}>Open full prototype in Figma</Ext>
          </div>
        </div>
        <EgyptPlayer />
      </article>

      <div className="made">
        <span className="made-tag quiet">AI-assisted exploration</span>
        <span className="made-rule" />
      </div>
      <p className="disclosure">
        I used Figma Make and Figma AI to prototype these two storefronts from my prompts.
      </p>
      <div className="ai-grid">
        {AI_PIECES.map(p => (
          <article key={p.title} className="ai-card">
            <a className="ai-media" href={p.href} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
              <img src={p.imgs[0]} alt="" loading="lazy" />
            </a>
            <div className="ai-body">
              <h4><i style={{ background: p.col }} />{p.title}</h4>
              <p>{p.note}</p>
              <Ext href={p.href}>Open {p.title}</Ext>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ── About / Contact ──────────────────────────────────────────────────────── */

function About({ num, mode }: { num: string; mode: Mode }) {
  return (
    <section id="about" className="section" aria-label="About">
      <SecHead num={num} label="About" mode={mode} title={<>About <em>me</em></>} />
      <div className="about">
        <div className="about-copy">
          <p>I’m studying Computer Science and Design at Sardar Vallabhbhai Patel Institute of Technology in Vasad. I graduate in 2027.</p>
          <p>Smart Campus started with a question at college. Once you report a broken projector, how do you know someone is fixing it? That led me to build a shared ticket history for students and campus staff.</p>
          <p>Outside coursework, I’ve volunteered with the National Service Scheme on community outreach and awareness campaigns.</p>
        </div>
        <dl className="facts">
          {FACTS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </div>
      <h3 className="certs-h">Certifications</h3>
      <ul className="certs cert-tiles">
        {CERTS.map(([name, issuer, kind]) => (
          <li key={name} className={issuer === 'SAP' ? 'lead' : ''}>
            <span className="ct-issuer">{issuer}</span>
            <span className="ct-name">{name}</span>
            <span className="ct-kind">{kind}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Contact({ num, mode }: { num: string; mode: Mode }) {
  const links = [
    { k: 'LinkedIn', v: '/in/shreyank7836', href: 'https://linkedin.com/in/shreyank7836' },
    { k: 'GitHub', v: '/Shreyank5478', href: 'https://github.com/Shreyank5478' },
  ];
  return (
    <section id="contact" className="section contact" aria-label="Contact">
      <SecHead num={num} label="Contact" mode={mode} title={<>Let's talk.</>} />
      <p className="contact-p">
        I’m open to internships and 2027 graduate roles. I’m especially interested in software development, machine learning, automation and software testing.
      </p>
      <a className="contact-mail" href="mailto:shreyank6341@gmail.com">
        shreyank6341<span>@gmail.com</span><b aria-hidden="true">→</b>
      </a>
      <div className="contact-links">
        <a className="contact-link" href={RESUME} target="_blank" rel="noopener noreferrer"><span className="k">Resume</span><span className="v">PDF ↗</span></a>
        {links.map(l => <Ext key={l.k} href={l.href} className="contact-link"><span className="k">{l.k}</span><span className="v">{l.v}</span></Ext>)}
      </div>
      <footer className="foot">
        <span>Designed in Figma, built with React &amp; TypeScript. Set in Instrument Serif and DM Sans.</span>
        <span>© 2026 Shreyank Parmar · Vadodara, Gujarat</span>
      </footer>
    </section>
  );
}

/* ── App ──────────────────────────────────────────────────────────────────── */

export default function App() {
  const progress = useScrollProgress();
  const [mode, setModeState] = useState<Mode>(() =>
    window.location.hash === '#design' || new URLSearchParams(window.location.search).get('mode') === 'design' ? 'design' : 'code',
  );
  const [wipe, setWipe] = useState<{ to: Mode; x: number; y: number } | null>(null);
  useEffect(() => {
    const followHash = () => {
      if (window.location.hash === '#design') setModeState('design');
      if (window.location.hash === '#work') setModeState('code');
    };
    window.addEventListener('hashchange', followHash);
    return () => window.removeEventListener('hashchange', followHash);
  }, []);
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    target?.scrollIntoView({ behavior: 'instant' });
  }, [mode]);

  // The switch "re-prints" the page: a wipe in the incoming accent grows from the
  // toggle, the content swaps underneath, then the wipe recedes.
  const onSwitch = (m: Mode, el: HTMLElement) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const url = new URL(window.location.href);
    if (wipe) return;
    url.hash = '';
    url.searchParams.set('mode', m);
    window.history.replaceState(null, '', url);
    if (reduce) { setModeState(m); window.scrollTo({ top: 0, behavior: 'instant' }); return; }
    const r = el.getBoundingClientRect();
    setWipe({ to: m, x: r.left + r.width / 2, y: r.top + r.height / 2 });
    window.setTimeout(() => { setModeState(m); window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior }); }, 420);
    window.setTimeout(() => setWipe(null), 1000);
  };

  const order = useMemo(() => ORDER[mode], [mode]);
  const render = (id: string, num: string) => {
    switch (id) {
      case 'work': return <Work key={id} num={num} mode={mode} />;
      case 'skills': return <Skills key={id} num={num} mode={mode} />;
      case 'design': return <Design key={id} num={num} mode={mode} />;
      case 'about': return <About key={id} num={num} mode={mode} />;
      default: return <Contact key={id} num={num} mode={mode} />;
    }
  };

  return (
    <div className="app" data-mode={mode}>
      <a href="#main" className="skip">Skip to content</a>
      <div className="bg" aria-hidden="true" />
      <TopBar mode={mode} onSwitch={onSwitch} progress={progress} />
      <main id="main" className="main" tabIndex={-1}>
        <Hero mode={mode} />
        {order.map((id, i) => render(id, String(i + 1).padStart(2, '0')))}
      </main>
      <Toggle mode={mode} onSwitch={onSwitch} className="toggle-dock" />
      {wipe && (
        <div className={`wipe to-${wipe.to}`} style={{ '--x': `${wipe.x}px`, '--y': `${wipe.y}px` } as React.CSSProperties} aria-hidden="true">
          <span>{wipe.to === 'code' ? <span className="mono">{'</> code'}</span> : <span className="serif-i">Design</span>}</span>
        </div>
      )}
      <div className="sr-only" aria-live="polite">{mode === 'code' ? 'Code view' : 'Design view'}</div>
    </div>
  );
}
