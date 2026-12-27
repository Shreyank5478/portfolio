import { projects, type Project } from "./projects"
import { Icon, Out } from "./Icons"
import Sample from "./Sample"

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
          <Out href={p.live}>{network ? "Watch demo" : "Open app"}</Out>
          <Out href={p.repo}>Source code</Out>
        </nav>
        <p className="note">{p.access}</p>
      </div>
      {network ? (
        <Sample step={2} />
      ) : (
        <div className={"case-image " + p.id}>
          <img
            src={`/previews/${p.id}.webp`}
            alt={p.title + " application interface"}
          />
        </div>
      )}
      <div className="story">
        <h2>{p.problem}</h2>
        <p>{p.decision}</p>
        <Out href={p.proof}>{p.evidence}</Out>
        {p.qa && (
          <>
            <p>
              I used Playwright to check what happens when a user cancels an
              edit, switches accounts or reloads after deleting a snippet. Each
              test starts with a fresh browser session and a temporary database.
            </p>
            <Out href={p.qa}>Six Playwright scenarios</Out>
          </>
        )}
        {network && (
          <p>
            Run <code>python live.py --demo</code> for the simulated dashboard.
            Run <code>python live.py</code> to check example.com locally, then
            export the samples before stopping with Ctrl+C.
          </p>
        )}
        <h2>{network ? "Reading the results" : "How it works"}</h2>
        {p.steps.map(([key, title, detail], i) => (
          <section key={key}>
            <small>0{i + 1}</small>
            <div>
              <h3>{title}</h3>
              <p>{detail}</p>
            </div>
          </section>
        ))}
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
