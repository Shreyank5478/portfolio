import { useEffect, useMemo, useState } from 'react';

type Mode = 'code' | 'design';

/* ── Data ─────────────────────────────────────────────────────────────────── */

type Project = {
  num: string;
  badge: string | null;
  title: string;
  oneLiner: string;
  detail?: string;
  code: string;
  design: string;
  tags: string[];
  links: { label: string; href: string }[];
};

const PROJECTS: Project[] = [
  {
    num: '01', badge: 'Most proud of',
    title: 'ISL Connect',
    code: "MediaPipe hand landmarks → scikit-learn classifier → Flask API → Firebase.",
    design: "Led the frontend and product flow: lesson, practice, progress.",
    oneLiner: 'AI-powered Indian Sign Language learning platform with live webcam gesture recognition.',
    detail: "Built with a small team — I led the frontend and product flow. Live gesture recognition via MediaPipe and a custom scikit-learn classifier, a complete lesson-to-practice learning path, community features, and progress tracking.",
    tags: ['React', 'Python', 'Flask', 'Firebase', 'MediaPipe', 'scikit-learn'],
    links: [{ label: 'Live demo', href: 'https://sign-language-learner-de.web.app/' }],
  },
  {
    num: '02', badge: null,
    title: 'Smart Campus Service Management',
    code: "Role-based access and real-time request tracking on Firebase.",
    design: "Separate role views, so each person sees only what they need.",
    oneLiner: 'Role-based portal for logging and tracking campus service requests in real time.',
    tags: ['React', 'TypeScript', 'Firebase'],
    links: [
      { label: 'GitHub', href: 'https://github.com/Shreyank5478/Smart-Campus-Service-Management' },
      { label: 'Live', href: 'https://campus-fdb87.web.app' },
    ],
  },
  {
    num: '03', badge: 'GDG Hackathon',
    title: 'KrishiMitra',
    code: "Crop recommendations and live weather through external APIs.",
    design: "Bilingual interface — the chatbot answers in the user's own language.",
    oneLiner: "Bilingual farming assistant — crop recommendations, live weather, and a chatbot in the user's own language.",
    tags: ['React', 'TypeScript', 'APIs'],
    links: [{ label: 'GitHub', href: 'https://github.com/Shreyank5478/Krishi-Mitra' }],
  },
  {
    num: '04', badge: null,
    title: 'Developer Snippet Vault',
    code: "Validated Flask API with test coverage and a DevOps workflow.",
    design: "Backend-first: the interface here is the API contract.",
    oneLiner: 'Production-style backend API for organizing developer snippets — real validation, real test coverage.',
    tags: ['Python', 'Flask', 'DevOps'],
    links: [{ label: 'GitHub', href: 'https://github.com/Shreyank5478/developer-snippet-vault' }, { label: 'Live', href: 'https://developer-snippet-vault.onrender.com/app' }],
  },
  {
    num: '05', badge: null,
    title: 'Moodmate',
    code: "Mood input mapped to Spotify API track queues.",
    design: "A sarcastic voice carries the interface.",
    oneLiner: 'Reads your mood, hands you a sarcastic quote, and queues Spotify tracks to match.',
    tags: ['React', 'Spotify API'],
    links: [{ label: 'GitHub', href: 'https://github.com/Shreyank5478/Moodmate' }],
  },
  {
    num: '06', badge: null,
    title: 'WordNest',
    code: "OpenAI phrase generation paired with Unsplash image search.",
    design: "One click, one composed poetic card.",
    oneLiner: 'One click pairs an AI-generated poetic phrase with a matching image from Unsplash.',
    tags: ['JavaScript', 'OpenAI', 'Unsplash'],
    links: [{ label: 'GitHub', href: 'https://github.com/Shreyank5478/WordNest' }, { label: 'Live', href: 'https://shreyank5478.github.io/WordNest/' }],
  },
];

const AI_PIECES = [
  { title: 'NEXUS — Gaming Storefront', note: 'Dark-themed game store — featured spotlight plus a filterable 80-title browse view.', col: '#3b82f6', imgs: ['/shots/nexus.png', '/shots/nexus2.png'], href: 'https://revise-fast-72772946.figma.site/' },
  { title: 'Bharat Bazaar', note: 'Cultural e-commerce concept — traditional Indian instruments, crafts, and rentals.', col: '#dc2626', imgs: ['/shots/bharat.png'], href: 'https://floret-black-07358215.figma.site/' },
];

const CERTS: [string, string, string][] = [
  ['Back-End Developer, ABAP Cloud', 'SAP', 'SAP Certified'],
  ['Introduction to Generative AI for Developers', 'Microsoft', 'Course certificate'],
  ['Introduction to Agile Development and Scrum', 'IBM', 'Course certificate'],
];

const SKILLS: [string, string[]][] = [
  ['Languages', ['Java', 'Python', 'TypeScript']],
  ['Web & Tools', ['React', 'HTML', 'CSS', 'Firebase', 'Git', 'Figma']],
  ['Foundations', ['Object-Oriented Programming', 'Data Structures', 'DBMS', 'Operating Systems']],
];

const FACTS: [string, string][] = [
  ['Education', 'B.E. CS & Design, SVIT'],
  ['Location', 'Vasad, Gujarat'],
  ['Languages', 'Gujarati, Hindi, English'],
];

const SECTIONS: Record<string, string> = {
  work: 'Work', skills: 'Skills', design: 'Design', about: 'About', contact: 'Contact',
};

const ORDER: Record<Mode, string[]> = {
  code: ['work', 'skills', 'design', 'about', 'contact'],
  design: ['design', 'work', 'skills', 'about', 'contact'],
};

const SHOTS: Record<string, string> = {
  '02': '/shots/campusserve.png',
  '04': '/shots/snippetvault.png',
  '05': '/shots/moodmate.png',
  '06': '/shots/quote.png',
};

/* Per-shot framing: crop into the meaningful part of sparse or dark screenshots. */
const SHOT_FIT: Record<string, React.CSSProperties> = {
  '04': { '--s': 1, '--o': 'top left', '--bd': 'linear-gradient(135deg, #0f3b45, #16697a 60%, #2dd4bf)' } as React.CSSProperties,
  '05': { '--s': 1.22, '--o': '50% 30%', '--f': 'brightness(1.2) contrast(1.05)', '--bd': 'linear-gradient(135deg, #05313a, #0e7490 55%, #22d3ee)' } as React.CSSProperties,
};

/* Short names and slugs used by the skills map and code-mode paths. */
const SHORT: Record<string, string> = {
  '01': 'ISL Connect', '02': 'Smart Campus', '03': 'KrishiMitra', '04': 'Snippet Vault', '05': 'Moodmate', '06': 'WordNest',
};
const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

/* ISL Connect metrics — set v (e.g. '94%') to show a metric; empty ones stay hidden. */
const ISL_METRICS: { k: string; v: string | null; hint: string }[] = [
  { k: 'Recognition accuracy', v: null, hint: 'e.g. 94%' },
  { k: 'Signs supported', v: null, hint: 'e.g. 40+' },
  { k: 'Learners / users', v: null, hint: 'e.g. 120' },
];

/* Egypt album pages, cropped at full resolution from the Figma canvas. */
const EGYPT_FRAMES = [
  { src: '/shots/egypt-1.png', n: '01', t: 'Cover' },
  { src: '/shots/egypt-5.png', n: '05', t: 'Political Structure' },
  { src: '/shots/egypt-7.png', n: '07', t: 'Innovations' },
  { src: '/shots/egypt-9.png', n: '09', t: 'Medicine' },
];

const RESUME = '/Shreyank_Parmar_Resume.pdf';

const NOTE_LABEL: Record<Mode, string> = { code: 'Under the hood', design: 'Design call' };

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

/* Fade sections up once as they enter — subtle, and skipped for reduced motion. */
function useReveal(dep: unknown) {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('[data-reveal]');
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }),
      { rootMargin: '0px 0px -8% 0px' },
    );
    els.forEach(el => { el.classList.remove('in'); io.observe(el); });
    return () => io.disconnect();
  }, [dep]);
}

/* ── Pieces ───────────────────────────────────────────────────────────────── */

function SecHead({ num, label, title, mode }: { num: string; label: string; title: React.ReactNode; mode: Mode }) {
  return (
    <header className="sec-head" data-reveal>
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

function Tags({ items }: { items: string[] }) {
  return <div className="tags">{items.map(t => <span key={t} className="tag">{t}</span>)}</div>;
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

/* Portrait source. To use a transparent PNG cutout instead of the brightness filter:
   1. save it as public/shreyank-cutout.png (same 960×1280 framing as the original),
   2. set PORTRAIT_CUTOUT to '/shreyank-cutout.png'.
   The "cut" step is then skipped automatically; the colour grade stays. */
const PORTRAIT_SRC = '/shreyank.jpg';
const PORTRAIT_CUTOUT: string | null = '/shreyank-cutout.png';

/* Gentle natural grade: lifted shadows/midtones, slightly warm skin, slightly cool shadows.
   With no cutout yet, the first step turns the photo's white backdrop transparent. */
function PortraitFilter({ cut }: { cut: boolean }) {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <filter id="pf-natural" colorInterpolationFilters="sRGB">
        {cut && <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -5 -5 -5 0 14.8" />}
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
  return (
    <section id="top" className="hero" aria-label="Introduction">
      <div className="hero-meta">
        <span className="avail"><i />Open to internships · 2027</span>
        <span className="hero-where">B.E. Computer Science &amp; Design · Vasad, Gujarat</span>
      </div>

      <div className="hero-main">
        <div className="hero-text">
          <h1 className="name">
            <span className="name-a">Shreyank</span>
            <span className="name-b">Parmar</span>
          </h1>
          <p className="lede">
            I build real-time web apps — the backend and the interface on top of it.
            <em> The hard part isn't making it work. It's making it make sense to a real person under pressure.</em>
          </p>
        </div>

        <figure className="portrait">
          <PortraitFilter cut={!PORTRAIT_CUTOUT} />
          <span className="portrait-ring" aria-hidden="true" />
          <div className="portrait-frame">
            <img src={PORTRAIT_CUTOUT ?? PORTRAIT_SRC} alt="Portrait of Shreyank Parmar" width={960} height={1280} fetchPriority="high" />
          </div>
          <figcaption className="portrait-tag" aria-hidden="true">
            {mode === 'code' ? <span className="mono">$ whoami</span> : <span className="serif-i">That's me.</span>}
          </figcaption>
          <dl className="stats">
            <div><dt>CGPA</dt><dd>9.19</dd></div>
            <div><dt>Graduating</dt><dd>2027</dd></div>
          </dl>
        </figure>
      </div>

      <div className="hero-cta">
        <a className="btn btn-solid" href={mode === 'code' ? '#work' : '#design'}>
          {mode === 'code' ? 'See the work' : 'See the design work'} <span aria-hidden="true">↓</span>
        </a>
        <a className="btn" href={RESUME} target="_blank" rel="noopener noreferrer">Resume <span aria-hidden="true">↗</span></a>
        <a className="btn" href="mailto:shreyank6341@gmail.com">shreyank6341@gmail.com</a>
      </div>

      <p className="hero-hint" aria-hidden="true">
        {mode === 'code'
          ? <><span className="mono">mode=code</span> Systems first. Flip the switch above for the design side.</>
          : <><span className="serif-i">Design edition.</span> Visual work first. Flip the switch above for the code side.</>}
      </p>
    </section>
  );
}

/* ── Work ─────────────────────────────────────────────────────────────────── */

function Featured({ mode }: { mode: Mode }) {
  const p = PROJECTS[0];
  const pipeline = ['MediaPipe', 'scikit-learn', 'Flask API', 'Firebase'];
  const flow = ['Lesson', 'Practice', 'Progress'];
  return (
    <article className="featured" data-reveal>
      <div className="feat-top">
        <div>
          <div className="feat-kicker">
            <span className="badge">{p.badge}</span>
            <span className="live"><i />Live demo</span>
          </div>
          {mode === 'code' && <div className="card-path feat-path"><span>$</span> cd ~/projects/isl-connect<i /></div>}
          <h3 className="feat-title">{p.title}</h3>
          <p className="feat-one">{p.oneLiner}</p>
        </div>
        <div className="feat-proof">
          {ISL_METRICS.some(m => m.v) && <dl className="metrics">
            {ISL_METRICS.filter(m => m.v).map(m => (
              <div key={m.k} className={m.v ? '' : 'empty'}>
                <dd>{m.v ?? <span className="slot" title="Placeholder — add the real number">{m.hint}</span>}</dd>
                <dt>{m.k}</dt>
              </div>
            ))}
          </dl>}
          <dl className="feat-facts">
            <div><dt>Role</dt><dd>Frontend &amp; product flow lead</dd></div>
            <div><dt>Core</dt><dd>Live webcam gesture recognition</dd></div>
            <div><dt>Model</dt><dd>Custom scikit-learn classifier</dd></div>
            <div><dt>Status</dt><dd>Deployed &amp; public</dd></div>
          </dl>
        </div>
      </div>

      <a className="frame" href={p.links[0].href} target="_blank" rel="noopener noreferrer" aria-label="Open ISL Connect live demo">
        <div className="frame-bar">
          <i /><i /><i />
          <span className="frame-url"><b className="lock" aria-hidden="true">●</b>sign-language-learner-de.web.app</span>
          <span className="frame-open">Open ↗</span>
        </div>
        <img src="/shots/isl.png" alt="ISL Connect landing page: Master ISL with Intelligent Practice, with a live-feedback practice card" loading="lazy" />
      </a>

      <div className="feat-bottom">
        <div>
          <p className="feat-detail">{p.detail}</p>
          <Tags items={p.tags} />
        </div>
        <div className="feat-diagram" data-file={mode === 'code' ? 'pipeline.py' : 'flow.fig'} aria-label={mode === 'code' ? 'System pipeline' : 'Product flow'}>
          <div className="diag-label">{NOTE_LABEL[mode]}</div>
          <ol className={`diag diag-${mode}`}>
            {(mode === 'code' ? pipeline : flow).map((s, i) => (
              <li key={s}><span className="diag-n">{i + 1}</span>{s}</li>
            ))}
          </ol>
          <p className="diag-cap">{p[mode]}</p>
          <Ext href={p.links[0].href} className="btn btn-solid">Try the live demo</Ext>
        </div>
      </div>
    </article>
  );
}

function KrishiPoster() {
  return (
    <div className="poster" aria-hidden="true">
      <span className="poster-hi" lang="hi">कृषि मित्र</span>
      <span className="poster-en">Krishi Mitra · the farmer's friend</span>
      <span className="poster-tag">GDG Hackathon build</span>
    </div>
  );
}

function ProjectCard({ p, mode }: { p: Project; mode: Mode }) {
  const main = p.links.find(l => l.label === 'Live') ?? p.links[0];
  return (
    <article className="card" data-reveal>
      <a className={`card-media${SHOT_FIT[p.num] ? ' inset' : ''}`} style={SHOT_FIT[p.num]} href={main.href} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
        {SHOTS[p.num]
          ? SHOT_FIT[p.num]
            ? <span className="screen"><span className="screen-bar"><i /><i /><i /></span><span className="screen-view"><img src={SHOTS[p.num]} alt="" loading="lazy" /></span></span>
            : <img src={SHOTS[p.num]} alt="" loading="lazy" />
          : <KrishiPoster />}
        <span className="card-num">{mode === 'code' ? `[${p.num}]` : p.num}</span>
      </a>
      <div className="card-body">
        <div className="card-head">
          <h3>{p.title}</h3>
          {p.badge && <span className="badge">{p.badge}</span>}
        </div>
        <p className="card-one">{p.oneLiner}</p>
        <p className="note"><b>{NOTE_LABEL[mode]}</b>{p[mode]}</p>
        <div className="card-foot">
          <Tags items={p.tags} />
          <div className="links">{p.links.map(l => <Ext key={l.label} href={l.href}>{l.label}</Ext>)}</div>
        </div>
      </div>
    </article>
  );
}

const MAIN = ['02', '04'];
const ALSO = ['05', '06'];
const ALSO_THUMB: Record<string, string> = { '05': '/shots/moodmate.png', '06': '/shots/quote.png' };

function AlsoThumb({ id }: { id: string }) {
  return ALSO_THUMB[id]
    ? <img src={ALSO_THUMB[id]} alt="" loading="lazy" />
    : <span className="also-krishi" lang="hi">कृषि</span>;
}

/* Option A: compact cards with a small thumbnail. */
function AlsoCards({ items }: { items: Project[] }) {
  return (
    <div className="ab-cards">
      {items.map(p => (
        <article key={p.num} className="ab-card">
          <div className="ab-thumb" aria-hidden="true"><AlsoThumb id={p.num} /></div>
          <div className="ab-body">
            <h4>{p.title}{p.badge && <span className="ab-badge">{p.badge}</span>}</h4>
            <p>{p.oneLiner}</p>
            <div className="links">{p.links.map(l => <Ext key={l.label} href={l.href}>{l.label}</Ext>)}</div>
          </div>
        </article>
      ))}
    </div>
  );
}

/* Option B: an index list; the preview surfaces on hover (desktop). */
function AlsoIndex({ items }: { items: Project[] }) {
  return (
    <ol className="ab-index">
      {items.map(p => (
        <li key={p.num}>
          <span className="ab-n">{p.num}</span>
          <h4>{p.title}</h4>
          <p>{p.oneLiner}</p>
          <div className="links">{p.links.map(l => <Ext key={l.label} href={l.href}>{l.label}</Ext>)}</div>
          <div className="ab-peek" aria-hidden="true"><AlsoThumb id={p.num} /></div>
        </li>
      ))}
    </ol>
  );
}

function Work({ num, mode }: { num: string; mode: Mode }) {
  const main = PROJECTS.filter(p => MAIN.includes(p.num));
  const also = PROJECTS.filter(p => ALSO.includes(p.num));
  const [opt, setOpt] = useState<'a' | 'b'>('a');
  return (
    <section id="work" className="section" aria-label="Work">
      <SecHead num={num} label="Selected work" mode={mode}
        title={mode === 'code' ? <>Systems that run, <em>interfaces that read.</em></> : <>Products, <em>seen from the interface in.</em></>} />
      <Featured mode={mode} />
      <div className="cards">{main.map(p => <ProjectCard key={p.num} p={p} mode={mode} />)}</div>

      <div className="also-built" data-reveal>
        <div className="ab-head">
          <h3>Also built</h3>
          {/* Temporary picker to compare the two layouts — remove once one is chosen. */}
          <div className="opt-pick" role="group" aria-label="Also built layout option">
            <button aria-pressed={opt === 'a'} onClick={() => setOpt('a')}>A · Cards</button>
            <button aria-pressed={opt === 'b'} onClick={() => setOpt('b')}>B · Index</button>
          </div>
        </div>
        {opt === 'a' ? <AlsoCards items={also} /> : <AlsoIndex items={also} />}
      </div>
    </section>
  );
}

/* ── Skills ───────────────────────────────────────────────────────────────── */

type Usage = { skill: string; group: string; used: string[] };

function useSkillUsage(): Usage[] {
  return useMemo(() => SKILLS.flatMap(([group, items]) => items.map(skill => {
    const used = PROJECTS.filter(p => p.tags.includes(skill)).map(p => p.num);
    if (skill === 'Figma') used.push('EG');
    return { skill, group, used };
  })), []);
}

const COLS = [...PROJECTS.map(p => ({ id: p.num, name: SHORT[p.num] })), { id: 'EG', name: 'Egypt carousel' }];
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
                    {d.used.includes(c.id) ? <span className="dot" aria-label={`Used in ${c.name}`} /> : <span className="nodot" aria-hidden="true" />}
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
      <SecHead num={num} label="Skills" mode={mode} title={<>The toolkit.</>} />
      <div className="skills-stage" data-reveal>
        <SkillsMatrix data={data} mode={mode} />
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
        title={<>Visual work, <em>labeled by how it was made.</em></>} />

      <div className="made" data-reveal>
        <span className="made-tag">Made by hand</span>
        <span className="made-rule" />
      </div>
      <article className="egypt" data-reveal>
        <div className="egypt-info">
          <div>
            <h3>Explore Ancient Egypt — Editorial Carousel</h3>
            <p>A 9-frame layout exploring Ancient Egypt's history, politics, geography, and legacy — consistent frame structure, warm brown-and-gold palette, clear text/image hierarchy across every slide.</p>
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

      <div className="made" data-reveal>
        <span className="made-tag quiet">AI-assisted exploration</span>
        <span className="made-rule" />
      </div>
      <p className="disclosure" data-reveal>
        <strong>A note on these:</strong> Generated with AI design tools (Figma Make / Figma AI) from prompts I wrote. Included openly and labeled as exploration — not claimed as from-scratch design work. This is genuinely part of how I prototype fast right now.
      </p>
      <div className="ai-grid">
        {AI_PIECES.map(p => (
          <article key={p.title} className="ai-card" data-reveal>
            <a className="ai-media" href={p.href} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
              <img src={p.imgs[0]} alt="" loading="lazy" />
            </a>
            <div className="ai-body">
              <h4><i style={{ background: p.col }} />{p.title}</h4>
              <p>{p.note}</p>
              <Ext href={p.href}>View live</Ext>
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
      <SecHead num={num} label="About" mode={mode} title={<>Two disciplines, <em>held at once.</em></>} />
      <div className="about" data-reveal>
        <div className="about-copy">
          <p>Third-year Computer Science and Design student at Sardar Vallabhbhai Patel Institute of Technology — a course that forces you to hold two disciplines at once instead of picking one.</p>
          <p>I like projects where the hard part isn't just "does it work" but "does it make sense to someone using it under pressure": a volunteer logging a campus complaint, a farmer checking tomorrow's weather, someone learning sign language through a webcam.</p>
          <p>Most of my stack runs through React and Firebase, with Python on the side for anything closer to data or vision. Figma is where things start.</p>
        </div>
        <dl className="facts">
          {FACTS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </div>
      <h3 className="certs-h" data-reveal>Certifications</h3>
      <ul className="certs cert-tiles" data-reveal>
        {CERTS.map(([name, issuer, kind], i) => (
          <li key={name} className={i === 0 ? 'lead' : ''}>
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
      <p className="contact-p" data-reveal>
        Looking for internship and placement opportunities where I can work across the stack — building the system and the interface on top of it. Reach out directly, no forms.
      </p>
      <a className="contact-mail" href="mailto:shreyank6341@gmail.com" data-reveal>
        shreyank6341<span>@gmail.com</span><b aria-hidden="true">→</b>
      </a>
      <div className="contact-links" data-reveal>
        <a className="contact-link" href={RESUME} target="_blank" rel="noopener noreferrer"><span className="k">Resume</span><span className="v">PDF ↗</span></a>
        {links.map(l => <Ext key={l.k} href={l.href} className="contact-link"><span className="k">{l.k}</span><span className="v">{l.v}</span></Ext>)}
      </div>
      <footer className="foot">
        <span>Designed in Figma, built with React &amp; TypeScript. Set in Instrument Serif and DM Sans.</span>
        <span>© 2026 Shreyank Parmar · Vasad, Gujarat</span>
      </footer>
    </section>
  );
}

/* ── App ──────────────────────────────────────────────────────────────────── */

export default function App() {
  const progress = useScrollProgress();
  const [mode, setModeState] = useState<Mode>(() =>
    new URLSearchParams(window.location.search).get('mode') === 'design' ? 'design' : 'code',
  );
  const [wipe, setWipe] = useState<{ to: Mode; x: number; y: number } | null>(null);
  useReveal(mode);

  // The switch "re-prints" the page: a wipe in the incoming accent grows from the
  // toggle, the content swaps underneath, then the wipe recedes.
  const onSwitch = (m: Mode, el: HTMLElement) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const url = new URL(window.location.href);
    url.searchParams.set('mode', m);
    window.history.replaceState(null, '', url);
    if (reduce) { setModeState(m); window.scrollTo({ top: 0 }); return; }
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
