import { useEffect, useRef, useState } from "react"
import ProjectCard from "./ProjectCard"
import { projects } from "./projects"
import { Icon, Out } from "./Icons"

const resume = "/Shreyank_Parmar_Resume.pdf"
const email = "shreyank6341@gmail.com"
const github = "https://github.com/Shreyank5478"
const linkedin = "https://www.linkedin.com/in/shreyank7836/"
const nav = [
  ["work", "Projects"],
  ["about", "About"],
  ["design", "Design"],
  ["contact", "Contact"],
]
const studies = [
  {
    id: "egypt-1",
    title: "Explore Ancient Egypt",
    note: "A nine-chapter editorial prototype. I used the same notebook grid across each spread to make the changes in topic easy to follow.",
    url: "https://www.figma.com/proto/LvHg6ubcVzGz0yJJCe5Bbu/Untitled?node-id=0-1&t=RhsqVmO5RPFSkChl-1",
  },
  {
    id: "bharat",
    title: "Bharat Bazaar",
    note: "A storefront for Indian instruments and crafts, with browsing and rentals. I prototyped this concept with Figma Make and AI.",
    url: "https://floret-black-07358215.figma.site/",
  },
  {
    id: "nexus",
    title: "Nexus",
    note: "A game store concept with a featured release and filters for browsing 80 titles. I explored the layout with Figma Make and AI.",
    url: "https://revise-fast-72772946.figma.site/",
  },
]

function Header() {
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const close = () => setOpen(false)
    const escape = (e: KeyboardEvent) => {
      if (open && e.key === "Escape") {
        close()
        menu.current?.focus()
      }
    }
    window.addEventListener("keydown", escape)
    window.addEventListener("hashchange", close)
    return () => {
      window.removeEventListener("keydown", escape)
      window.removeEventListener("hashchange", close)
    }
  }, [open])
  return (
    <header
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <div className="wrap bar">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <img src="/favicon.svg" alt="" width="31" height="31" />
          Shreyank Parmar
        </a>
        <a
          className="resume"
          href={resume}
          target="_blank"
          rel="noopener"
          onClick={() => setOpen(false)}
        >
          Resume <Icon name="out" />
        </a>
        <button
          className="menu"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="nav"
          ref={menu}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
        <nav id="nav" aria-label="Main" className={open ? "open" : ""}>
          {nav.map(([id, name]) => (
            <a key={id} href={"#" + id} onClick={() => setOpen(false)}>
              {name}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

function Portrait() {
  return (
    <div className="portrait">
      <div className="sun" />
      <img
        className="photo"
        src="/shreyank-cutout.png"
        alt="Shreyank Parmar"
        width="433"
        height="577"
        fetchPriority="high"
      />
      <svg viewBox="0 0 480 420" aria-hidden="true">
        <ellipse
          cx="240"
          cy="206"
          rx="234"
          ry="62"
          transform="rotate(-23 240 206)"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
        />
        <circle cx="42" cy="312" r="5.5" />
        <circle cx="450" cy="135" r="5" />
        <path d="M84 62Q87 94 113 96Q87 99 84 130Q81 99 55 96Q81 94 84 62M393 264Q396 286 415 288Q396 291 393 314Q390 291 371 288Q390 286 393 264" />
      </svg>
      <div className="where">
        <Icon name="pin" />
        Vadodara, India
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section className="hero wrap" aria-label="Introduction">
      <div className="intro">
        <p className="available">
          <i />
          Open to on-site internships · 2027 graduate
        </p>
        <h1>
          Shreyank <em>Parmar</em>
          <span>.</span>
        </h1>
        <p className="lead">
          I’m a final-year Computer Science &amp; Design student at SVIT Vasad.
          I build React apps and Python APIs, and test how they handle real-world problems like duplicate tickets and account access.
        </p>
        <div className="actions">
          <a className="primary" href="#work">
            View projects <Icon name="down" />
          </a>
          <a href={github} aria-label="GitHub" title="GitHub">
            <Icon name="github" />
          </a>
          <a href={linkedin} aria-label="LinkedIn" title="LinkedIn">
            <Icon name="linkedin" />
          </a>
          <a
            href={"mailto:" + email}
            aria-label="Email Shreyank"
            title="Email Shreyank"
          >
            <Icon name="mail" />
          </a>
        </div>
      </div>
      <Portrait />
    </section>
  )
}

function About() {
  const skills = [
    ["Programming", "Python, SQL, TypeScript, JavaScript, Java (basic)"],
    ["Web & data", "Flask, REST APIs, React, PostgreSQL, SQLite, Firebase"],
    ["Machine learning", "MediaPipe, scikit-learn, feature extraction"],
    ["Testing & tools", "pytest, Postman, Git, Docker, Figma"],
  ]
  return (
    <section className="section wrap about" id="about">
      <div>
        <h2>
          About <em>me</em>
        </h2>
        <p>
          I’m finishing my B.E. in Computer Science &amp; Design at Sardar
          Vallabhbhai Patel Institute of Technology, Vasad. I graduate in 2027
          and my current CGPA is <strong>9.19/10</strong>.
        </p>
        <p>
          One thing I learned building ISL Connect was how much the small
          details matter. Even when the model got a sign right, the result could
          flicker as the hand moved. I worked on keeping that prediction steady
          so people could practise more easily.
        </p>
        <p>
          Outside class, I volunteered with NSS for three years, including two
          years helping children at Divyang Khel Mahakumbh in Vadodara.
        </p>
      </div>
      <div id="skills">
        <h3>What I work with</h3>
        <dl>
          {skills.map(([title, tools]) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{tools}</dd>
            </div>
          ))}
        </dl>
        <h3>Certifications</h3>
        <p>
          SAP Certified Back-End Developer in ABAP Cloud and SAP Cloud
          Application Programming Model.
        </p>
      </div>
    </section>
  )
}

function Design() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [selected, setSelected] = useState(0)
  const [slide, setSlide] = useState(0)
  const study = studies[selected]
  const images =
    selected === 0 ? ["egypt-1", "egypt-5", "egypt-7", "egypt-9"] : [study.id]
  return (
    <section id="design" className="wrap section">
      <h2>
        Design <em>studies</em>
      </h2>
      <div className="studies">
        {studies.map((item, i) => (
          <button
            key={item.id}
            aria-haspopup="dialog"
            onClick={() => {
              setSelected(i)
              setSlide(0)
              dialog.current?.showModal()
            }}
          >
            <img src={"/previews/" + item.id + ".webp"} loading="lazy" alt="" />
            <span>
              {item.title}
              <Icon name="out" />
            </span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="design-title"
        className="gallery"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close()
        }}
      >
        <div className="inside">
          <div className="between">
            <h3 id="design-title">{study.title}</h3>
            <button
              className="close"
              aria-label="Close design"
              onClick={() => dialog.current?.close()}
            >
              <Icon name="close" />
            </button>
          </div>
          <img
            className="frame"
            alt={study.title + " preview " + (slide + 1)}
            src={"/previews/" + images[slide] + ".webp"}
          />
          {images.length > 1 && (
            <div className="steps">
              {["Cover", "Politics", "Innovation", "Medicine"].map(
                (text, i) => (
                  <button
                    key={text}
                    aria-pressed={slide === i}
                    onClick={() => setSlide(i)}
                  >
                    {text}
                  </button>
                ),
              )}
            </div>
          )}
          <p>{study.note}</p>
          <Out href={study.url}>Open prototype</Out>
        </div>
      </dialog>
    </section>
  )
}

function Contact() {
  const [status, setStatus] = useState("")
  const address = useRef<HTMLAnchorElement>(null)
  useEffect(() => {
    if (status) {
      const t = setTimeout(() => setStatus(""), 3000)
      return () => clearTimeout(t)
    }
  }, [status])
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setStatus("Email copied")
    } catch {
      const selection = window.getSelection()
      if (address.current && selection) {
        const range = document.createRange()
        range.selectNodeContents(address.current)
        selection.removeAllRanges()
        selection.addRange(range)
        setStatus("Email selected. Use Copy on your device.")
      } else {
        setStatus("Select the email address to copy it.")
      }
    }
  }
  return (
    <footer id="contact">
      <div className="wrap">
        <h2>
          Get in <em>touch</em>
        </h2>
        <p>
          I’m looking for an on-site internship in software development or QA for at least three months.
          Vadodara is my first choice. I’m also open to Ahmedabad, Gandhinagar and Surat.
        </p>
        <div className="mailrow">
          <a ref={address} href={"mailto:" + email}>
            {email}
          </a>
          <button onClick={copy} title="Copy email" aria-label="Copy email">
            <Icon name={status === "Email copied" ? "check" : "copy"} />
          </button>
        </div>
        <small role="status">{status}</small>
        <div className="footlinks">
          <Out href={github}>GitHub</Out>
          <Out href={linkedin}>LinkedIn</Out>
          <a href={resume} download>
            Resume <Icon name="down" />
          </a>
          <a href="#top" aria-label="Back to top">
            <Icon name="up" />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  useEffect(() => {
    const url = new URL(location.href)
    if (!url.hash && url.searchParams.get("mode") === "design")
      url.hash = "design"
    const target = document.getElementById(url.hash.slice(1))
    if (target) target.scrollIntoView({ behavior: "instant" })
  }, [])
  return (
    <div id="top">
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <section id="work" className="section wrap">
          <div className="between section-title">
            <h2>
              Selected <em>projects</em>
            </h2>
            <Out href={github + "?tab=repositories"}>GitHub</Out>
          </div>
          <div className="projects">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          <p className="network-project">
            <a className="case-link" href="/projects/linkwatch">LinkWatch</a>
            {" · "}A Python tool that measures DNS and HTTPS response times and flags connection failures.
          </p>
        </section>
        <About />
        <Design />
      </main>
      <Contact />
    </div>
  )
}
