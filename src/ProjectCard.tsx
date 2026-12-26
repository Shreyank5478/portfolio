import { useRef, useState } from "react"
import type { Project } from "./projects"
import Artwork from "./Artwork"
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
  const links = (
    <>
      <Out href={p.repo}>GitHub</Out>
      <Out href={p.live}>Live app</Out>
    </>
  )
  return (
    <article id={p.id}>
      <button
        className="cover"
        onClick={open}
        aria-label={"Explore " + p.title}
        aria-haspopup="dialog"
      >
        <Artwork id={p.id} />
        <span>
          <Icon name="out" />
        </span>
      </button>
      <div className="details">
        <small>{p.role}</small>
        <h3><a className="case-link" href={`/projects/${p.slug}`}>{p.title}</a></h3>
        <p>{p.pitch}</p>
        <div className="stack">{p.tags.slice(0, 3).join("  ·  ")}</div>
        <div className="project-actions">
          <button onClick={open} aria-haspopup="dialog">
            Inside project <Icon name="right" />
          </button>
          {links}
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
          <img
            className="screen"
            loading="lazy"
            src={"/previews/" + p.id + ".webp"}
            alt={p.title + " application screenshot"}
          />
          <h4>How it works</h4>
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
          <h4>
            {p.id === "isl"
              ? "Keeping the prediction steady"
              : p.id === "snippetvault"
                ? "Making snippets survive a restart"
                : "Why tickets appeared twice"}
          </h4>
          <p>{p.decision}</p>
          <Out href={p.proof}>{p.evidence}</Out>
          <div className="project-actions">{links}</div>
          <p className="note">{p.access}</p>
        </div>
      </dialog>
    </article>
  )
}
