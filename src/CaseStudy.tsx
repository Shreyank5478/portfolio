import { projects } from "./projects"

const linkwatch = {
  id: "linkwatch", slug: "linkwatch", title: "LinkWatch",
  pitch: "LinkWatch is a Python network monitoring tool that records DNS lookup time and HTTPS response time. It creates a local HTML dashboard and a CSV file for each run.",
  tags: ["Python", "DNS", "HTTPS", "unittest"],
  decision: "A DNS failure and an HTTP 503 can both look like a page that won’t open. LinkWatch records which step failed. A 503 means a server responded, while a failed lookup stops the check before the request starts.",
  steps: [
    ["Demo", "Run the offline demo", "Run python linkwatch.py --demo to explore six simulated checks without making any network requests."],
    ["Measure", "Compare two connections", "Run python linkwatch.py --count 12 on Wi-Fi and again on a hotspot. Compare the CSV files, using the same destination and sample count."],
    ["Interpret", "Read the timing report", "The median and 95th percentile use successful HTTPS responses. Cached lookups can be fast, and the HTTPS time includes connection setup. This is a check of one site, not a bandwidth or packet-loss measurement."]
  ],
  repo: "https://github.com/Shreyank5478/LinkWatch",
  live: "https://github.com/Shreyank5478/LinkWatch/blob/main/docs/demo.gif",
  proof: "https://github.com/Shreyank5478/LinkWatch/blob/main/test_linkwatch.py",
  evidence: "Seven offline tests", access: "The demo shows simulated data."
}

export const cases = [...projects, linkwatch]
export default function CaseStudy({ project: p }: { project: typeof cases[number] }) {
  return <main className="wrap case">
    <a href="/#work">← Shreyank Parmar · Portfolio</a>
    <h1>{p.title}</h1>
    <p>{p.pitch}</p>
    <p className="tools">{p.tags.join(" · ")}</p>
    <nav aria-label="Project links">
      <a href={p.repo}>Source code</a><a href={p.live}>{p.id === "linkwatch" ? "Watch demo" : "Open app"}</a>
      <a href={p.proof}>{p.evidence}</a>
    </nav>
    <small>{p.access}</small>
    {p.id !== "linkwatch" && <img src={`/previews/${p.id}.webp`} alt={p.title+" application interface"} />}
    <h2>Engineering decision</h2>
    <p>{p.decision}</p>
    <h2>How it works</h2>
    {p.steps.map(([key, title, detail]) => <section key={key}><h3>{title}</h3><p>{detail}</p></section>)}
    <footer><strong>More projects by Shreyank Parmar</strong>
      <nav aria-label="Other projects">{cases.filter(q => q.id !== p.id).map(q =>
        <a key={q.slug} href={"/projects/"+q.slug}>{q.title}</a>)}</nav>
    </footer>
  </main>
}
