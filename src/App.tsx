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
  ["design", "Design"],
  ["about", "About"],
  ["contact", "Contact"],
]
const studies = [
  {
    id: "egypt-1",
    decision:
      "On the cover, the photograph carries the title. The binding, chapter number and margins stay in place as the subject changes.",
    title: "Explore Ancient Egypt",
    note: "A nine-chapter editorial prototype. I used the same notebook grid across each spread to make the changes in topic easy to follow.",
    url: "https://www.figma.com/proto/LvHg6ubcVzGz0yJJCe5Bbu/Untitled?node-id=0-1&t=RhsqVmO5RPFSkChl-1",
  },
  {
    id: "bharat",
    decision:
      "Someone new to an instrument might recognise its sound before its name. That’s why the listening option sits beside the catalogue, with the photo showing how the instrument is played.",
    title: "Bharat Bazaar",
    note: "A storefront for Indian instruments and crafts, with browsing and rentals. I prototyped this concept with Figma Make and AI.",
    url: "https://floret-black-07358215.figma.site/",
  },
  {
    id: "nexus",
    decision:
      "The featured game gets one clear purchase button. Price, reviews and the trailer sit together so a player can compare them without leaving the page.",
    title: "Nexus",
    note: "A game store concept with a featured release and filters for browsing 80 titles. I explored the layout with Figma Make and AI.",
    url: "https://revise-fast-72772946.figma.site/",
  },
]

function Header() {
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(false)
  useEffect(() => {
    setDark(document.documentElement.dataset.theme === "dark")
  }, [])
  const toggle = () => {
    const theme = dark ? "light" : "dark"
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem("theme", theme)
    } catch {
      /* storage disabled */
    }
    setDark(!dark)
  }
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
        <button
          className="theme"
          aria-label="Dark mode"
          aria-pressed={dark}
          onClick={toggle}
        >
          <Icon name={dark ? "sun" : "moon"} />
        </button>
        <a
          className="resume"
          href={resume}
          target="_blank"
          rel="noopener"
          onClick={() => setOpen(false)}
        >
          Résumé <Icon name="out" />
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
      <figure>
        <div className="print">
          <img
            className="photo"
            src="/shreyank-cutout.png"
            alt="Shreyank Parmar"
            width="433"
            height="577"
            fetchPriority="high"
          />
          <svg
            className="rays"
            viewBox="0 0 72 60"
            aria-hidden="true"
            fill="none"
            stroke="white"
            strokeWidth="4"
            strokeLinecap="round"
          >
            <path d="M12 35L35 44M20 10L43 31M55 6L56 24" />
          </svg>
        </div>
        <figcaption>
          <Icon name="pin" />
          Vadodara, Gujarat
        </figcaption>
      </figure>
      <svg className="sticker" viewBox="0 0 98 98" aria-hidden="true">
        <g
          stroke="#16192a"
          strokeWidth="3"
          fill="#ffda53"
          strokeLinecap="round"
        >
          <circle cx="49" cy="49" r="44" stroke="white" strokeWidth="9" />
          <circle cx="49" cy="49" r="41" />
          <path
            d="M22 51C28 82 70 87 77 50M18 54L26 49M73 48L81 52"
            fill="none"
          />
          <g fill="#16192a">
            <ellipse cx="38" cy="35" rx="2.5" ry="9" />
            <ellipse cx="60" cy="35" rx="2.5" ry="9" />
          </g>
        </g>
      </svg>
      <svg
        className="swoop"
        viewBox="0 0 150 88"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.6"
        aria-hidden="true"
      >
        <path d="M4 71C47 82 91 41 68 34C46 27 43 71 90 58Q117 50 139 11M115 21Q130 16 140 8L141 32" />
      </svg>
    </div>
  )
}

function Hero() {
  return (
    <section className="hero wrap" aria-label="Introduction">
      <div className="intro">
        <p className="available">
          <i />
          Seeking an on-site internship · 3+ months
        </p>
        <h1>
          Shreyank{" "}
          <em>
            Parmar
            <svg viewBox="0 0 300 22" aria-hidden="true">
              <path
                d="M3 17Q108 -1 296 9Q123 4 54 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </em>
        </h1>
        <p className="lead">
          I’m a final-year <strong>Computer Science &amp; Design</strong>{" "}
          student at SVIT Vasad (2027). I build web apps, test how they behave
          and explore how networks work.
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

function Work() {
  const [compact, setCompact] = useState(false)
  return (
    <section id="work" className="section wrap">
      <div className="between section-title">
        <h2>
          Selected <em>projects</em>
          <sup>{String(projects.length).padStart(2, "0")}</sup>
        </h2>
        <div className="switch" role="group" aria-label="Project layout">
          {(["grid", "list"] as const).map((mode, i) => (
            <button
              key={mode}
              aria-pressed={compact === Boolean(i)}
              aria-label={mode === "grid" ? "Grid view" : "List view"}
              title={mode === "grid" ? "Grid view" : "List view"}
              onClick={() => setCompact(Boolean(i))}
            >
              <Icon name={mode} />
            </button>
          ))}
        </div>
      </div>
      <div className={compact ? "projects compact" : "projects"}>
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
      <div className="all-work">
        <Out href={github + "?tab=repositories"}>
          All repositories on GitHub
        </Out>
      </div>
    </section>
  )
}

function About() {
  const skills = [
    ["Programming", "Python, Java, SQL, TypeScript"],
    ["Web apps", "React, Flask, REST APIs, Firebase"],
    ["Testing", "Playwright, Postman, API testing"],
    ["Design & tools", "Figma, Git, GitHub"],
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
          In our ISL Connect project, I could hold my hand still and watch the
          predicted letter change. Checking several frames helped steady the
          result. I like that part of testing. A few minutes using an app can
          reveal a problem I missed while building it.
        </p>
        <p>
          Computer Networks was one of my favourite subjects. I built LinkWatch
          to see what actually happens when a site won’t load. I’m learning to
          read DNS and HTTPS timings and write better browser tests with
          Playwright. I also use AI tools to help with code and debugging.
        </p>
        <p>
          Outside class, I volunteered with NSS for three years, including two
          years helping children at Divyang Khel Mahakumbh in Vadodara.
        </p>
      </div>
      <div id="skills">
        <h3>Tools I’ve used</h3>
        <dl>
          {skills.map(([title, tools]) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{tools}</dd>
            </div>
          ))}
        </dl>
        <h3>Certifications</h3>
        <div className="badges">
          <Out href="https://www.credly.com/badges/d1f1bf8c-0609-438a-bbc5-7a157e3f856f/public_url">
            SAP · ABAP Cloud Back-End Developer
          </Out>
          <Out href="https://www.credly.com/badges/d6080ae9-cae2-4473-b59c-5f2bb357585e">
            SAP · Cloud Application Programming Model
          </Out>
          <Out href="https://www.credly.com/badges/e87dcdf5-0d90-4405-80d1-25f059d56643/linked_in_profile">
            IBM · Software Engineering Essentials
          </Out>
        </div>
      </div>
    </section>
  )
}

function Design() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [selected, setSelected] = useState(0)
  const [slide, setSlide] = useState(0)
  const [wire, setWire] = useState(false)
  const study = studies[selected]
  const wireUrl = "/wireframes/" + study.id + ".svg"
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
              setWire(false)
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
        onKeyDown={(e) => {
          if (wire) return
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault()
            setSlide(
              (i) =>
                (i + (e.key === "ArrowRight" ? 1 : -1) + images.length) %
                images.length,
            )
          }
        }}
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
          <div className="steps" role="group" aria-label="Design comparison">
            <button aria-pressed={!wire} onClick={() => setWire(false)}>
              Design
            </button>
            <button aria-pressed={wire} onClick={() => setWire(true)}>
              {selected === 0 ? "Cover wireframe" : "Wireframe"}
            </button>
          </div>
          <img
            className="frame"
            alt={
              wire
                ? study.title + " layout wireframe"
                : study.title + " preview " + (slide + 1)
            }
            src={wire ? wireUrl : "/previews/" + images[slide] + ".webp"}
          />
          {!wire && images.length > 1 && (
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
          <p>{wire ? study.decision : study.note}</p>
          {wire && (
            <>
              <p className="note">
                Reconstructed from the finished design. The SVG can be imported
                into Figma.
              </p>
              <a className="out wirelink" href={wireUrl} download>
                Download SVG <Icon name="down" />
              </a>
            </>
          )}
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
          I’m looking for an on-site internship of at least three months in
          software development, testing or networking. Vadodara is my first
          choice. I’m also open to Ahmedabad, Gandhinagar and Surat.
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
        <Work />
        <Design />
        <About />
      </main>
      <Contact />
    </div>
  )
}
