import { projects, type Project } from "./projects"
import { Icon, Out } from "./Icons"
import { Explorer } from "./Sample"
import { Contribution, Evidence, Recording } from "./Evidence"

export const cases = projects
export default function CaseStudy({ project: p }: { project: Project }) {
  const network = p.id === "linkwatch"
  return (
    <main className="wrap case">
      <div className="between case-nav">
        <a className="brand" href="/">
          <img src="/favicon.svg" alt="" width="30" height="30" />
          Shreyank Parmar
        </a>
        <a href="/#work">
          All projects <Icon name="right" />
        </a>
      </div>
      <div className="case-intro">
        <small>
          {p.id === "isl" ? "Team" : "Personal"} project · {p.role}
        </small>
        <h1>{p.title}</h1>
        <p>{p.pitch}</p>
        <div className="stack">{p.tags.join(" · ")}</div>
        <nav aria-label="Project links">
          <a className="out" href="#recording">
            Watch demo <Icon name="down" />
          </a>
          {network ? (
            <a className="out" href="#explore">
              Try six checks <Icon name="down" />
            </a>
          ) : (
            <Out href={p.live}>Open app</Out>
          )}
          <Out href={p.repo}>Source code</Out>
          <a className="out" href="#results">
            Test results <Icon name="down" />
          </a>
        </nav>
        <p className="note">{p.access}</p>
      </div>
      {network && <Explorer />}
      <Recording project={p} />
      <div className="story">
        <Contribution project={p} />
        <h2>{p.problem}</h2>
        <p>{p.decision}</p>
        <Out href={p.proof}>{p.evidence}</Out>
        <Evidence project={p} />
        <details className="extra">
          <summary>
            {network ? "Three outcomes explained" : "Step-by-step walkthrough"}
          </summary>
          {p.steps.map(([key, title, detail], i) => (
            <section key={key}>
              <small>0{i + 1}</small>
              <div>
                <h3>{title}</h3>
                <p>{detail}</p>
              </div>
            </section>
          ))}
        </details>
      </div>
      <div className="more">
        <h3>
          More <em>projects</em>
        </h3>
        <nav aria-label="Other projects">
          {cases
            .filter((q) => q.id !== p.id)
            .map((q) => (
              <a key={q.slug} href={"/projects/" + q.slug}>
                {q.title}
                <Icon name="right" />
              </a>
            ))}
        </nav>
      </div>
    </main>
  )
}
