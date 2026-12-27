import { useRef, useState } from "react"
import type { Project } from "./projects"
import Artwork from "./Artwork"
import Sample from "./Sample"
import { Icon, Out } from "./Icons"

export default function ProjectCard({ project: p }: { project: Project }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [step, setStep] = useState(0)
  const [, heading, description] = p.steps[step]
  const open = () => {
    setStep(0)
    dialog.current?.showModal()
    dialog.current?.scrollTo(0, 0)
  }
  const path = "/projects/" + p.slug
  const network = p.id === "linkwatch"
  const links = (
    <>
      <Out href={p.repo}>GitHub</Out>
      {network ? (
        <a className="out" href={path + "#explore"}>
          Try it <Icon name="right" />
        </a>
      ) : (
        <Out href={p.live}>Live app</Out>
      )}
    </>
  )
  return (
    <article id={p.id}>
      <button
        className={"cover " + p.id}
        onClick={open}
        aria-label={"Explore " + p.title}
        aria-haspopup="dialog"
      >
        <Artwork id={p.id} />
        <span className="label">{p.role}</span>
        <span className="expand">
          <Icon name="out" />
        </span>
      </button>
      <div className="details">
        <h3>
          <a href={path}>
            {p.title} <Icon name="right" />
          </a>
        </h3>
        <p>{p.pitch}</p>
        <div className="stack">{p.tags.slice(0, 3).join("  ·  ")}</div>
        <div className="project-actions">
          <button onClick={open} aria-haspopup="dialog">
            Walkthrough <Icon name="right" />
          </button>
          <a className="read" href={path}>
            Case study <Icon name="right" />
          </a>
          <Out href={p.repo}>GitHub</Out>
        </div>
      </div>
      <dialog
        ref={dialog}
        aria-labelledby={p.id + "-title"}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close()
        }}
      >
        <div className="inside">
          <div className="between">
            <h3 id={p.id + "-title"}>{p.title}</h3>
            <button
              className="close"
              aria-label="Close project"
              onClick={() => dialog.current?.close()}
            >
              <Icon name="close" />
            </button>
          </div>
          <div className="stack">{p.tags.join("  ·  ")}</div>
          {network ? (
            <Sample step={step} />
          ) : (
            <img
              className="screen"
              loading="lazy"
              src={"/previews/" + p.id + ".webp"}
              alt={p.title + " application screenshot"}
            />
          )}
          <a
            href={path + (network ? "#explore" : "#recording")}
            className="read jump"
          >
            {network ? "Try all six checks" : "Watch the demo"}{" "}
            <Icon name="right" />
          </a>
          <h4>{network ? "Compare three outcomes" : "How it works"}</h4>
          <div className="steps" role="group" aria-label="Example walkthrough">
            {p.steps.map(([name], i) => (
              <button
                key={name}
                aria-pressed={step === i}
                onClick={() => setStep(i)}
              >
                {name}
              </button>
            ))}
          </div>
          <div aria-live="polite" aria-atomic="true" className="step">
            <strong>{heading}</strong>
            <p>{description}</p>
          </div>
          <div className="project-actions">
            <a className="read" href={path}>
              Full case study <Icon name="right" />
            </a>
            {links}
          </div>
          <p className="note">{p.access}</p>
        </div>
      </dialog>
    </article>
  )
}
