import { createServer } from "vite"
import { createElement } from "react"
import { renderToString, renderToStaticMarkup } from "react-dom/server"
import { readFile, writeFile, mkdir } from "node:fs/promises"

const base = "https://shreyank-parmar.vercel.app"
const person = {
  "@type": "Person",
  "@id": base + "/#person",
  name: "Shreyank Parmar",
  alternateName: "Shreyank D. Parmar",
  url: base + "/",
  image: base + "/shreyank-cutout.png",
  sameAs: [
    "https://github.com/Shreyank5478",
    "https://www.linkedin.com/in/shreyank7836/",
  ],
}
const topics = {
  "isl-connect": "Indian Sign Language Recognition",
  "developer-snippet-vault": "Flask API and Automated Tests",
  "smart-campus": "React and Firebase Repair Tracker",
  linkwatch: "Python Network Monitoring",
}
const schema = (data) =>
  '<script type="application/ld+json">' +
  JSON.stringify({ "@context": "https://schema.org", ...data }).replaceAll(
    "<",
    "\\u003c",
  ) +
  "</script>"
const escape = (s) =>
  s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;")
const server = await createServer({
  configFile: false,
  server: { middlewareMode: true, hmr: false },
  optimizeDeps: { noDiscovery: true },
})
try {
  const { default: App } = await server.ssrLoadModule("/src/App.tsx")
  const { default: CaseStudy, cases } =
    await server.ssrLoadModule("/src/CaseStudy.tsx")
  const html = await readFile("dist/index.html", "utf8")
  const css = html.match(/<link rel="stylesheet"[^>]*>/g)?.join("\n")
  if (!css || !html.includes('<div id="root"></div>'))
    throw Error("Unexpected Vite HTML shell")
  const theme = html.match(/<script id="theme-init">[\s\S]*?<\/script>/)?.[0]
  if (!theme) throw Error("Missing theme preference script")
  const home = html
    .replace(
      "</head>",
      schema({ "@type": "ProfilePage", url: base + "/", mainEntity: person }) +
        "</head>",
    )
    .replace(
      '<div id="root"></div>',
      () => '<div id="root">' + renderToString(createElement(App)) + "</div>",
    )
  await writeFile("dist/index.html", home)
  await mkdir("dist/projects", { recursive: true })
  const urls = [base + "/"]
  for (const p of cases) {
    const path = "/projects/" + p.slug
    if (!home.includes('href="' + path + '"') || !topics[p.slug])
      throw Error("Missing project link or topic: " + path)
    const url = base + path
    urls.push(url)
    const title = escape(
      p.title + " – " + topics[p.slug] + " | Shreyank Parmar",
    )
    const description = escape(p.pitch)
    const image =
      base +
      (p.id === "linkwatch"
        ? "/portfolio-preview.jpg?v=2"
        : "/previews/" + p.id + ".webp")
    const data = {
      "@type": "TechArticle",
      headline: p.title + " – " + topics[p.slug],
      author: person,
      url,
      image,
      description: p.pitch,
      about: {
        "@type": "SoftwareSourceCode",
        name: p.title,
        codeRepository: p.repo,
      },
    }
    const page = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><link rel="canonical" href="${url}">
<meta name="description" content="${description}"><link rel="icon" href="/favicon.svg">
<meta property="og:type" content="article"><meta property="og:url" content="${url}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${description}">
<meta property="og:image" content="${image}"><meta name="twitter:card" content="summary_large_image">
${theme}${css}${schema(data)}</head><body>${renderToStaticMarkup(createElement(CaseStudy, { project: p }))}</body></html>`
    await writeFile("dist" + path + ".html", page)
  }
  await writeFile(
    "dist/sitemap.xml",
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      urls.map((url) => "<url><loc>" + url + "</loc></url>").join("\n") +
      "\n</urlset>\n",
  )
  await writeFile(
    "dist/robots.txt",
    "User-agent: *\nAllow: /\nSitemap: " + base + "/sitemap.xml\n",
  )
} finally {
  await server.close()
}
