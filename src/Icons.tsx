const icons = {
  moon: "M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  list: "M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12",
  out: "M5 19 19 5M5 5h14v14",
  down: "M12 3v18m-7-7 7 7 7-7",
  up: "M12 21V3m-7 7 7-7 7 7",
  right: "M3 12h18m-7-7 7 7-7 7",
  close: "M5 5l14 14M5 19 19 5",
  menu: "M2 7h20M2 17h20",
  mail: "M2 5h20v14H2zM2 6l10 8 10-8",
  pin: "M19 10q0 5-7 12-7-7-7-12a7 7 0 1 1 14 0M14 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
  copy: "M8 8h12v13H8zM4 16V3h11",
  check: "M3 12l6 6L21 5",
  linkedin: "M3 3h18v18H3zM7 11v6m0-10v.4M11 17v-6m0 3c0-4 6-5 6 0v3",
  github:
    "M9 22v-4c-4 1-4-2-6-3m12 7v-4a4 4 0 0 0-1-3c4-.45 7-2 7-6a5 5 0 0 0-1.5-3.5A5 5 0 0 0 19 2c-1 0-3 1-4 2a13 13 0 0 0-6 0C8 3 6 2 5 2a5 5 0 0 0-.5 3.5A5 5 0 0 0 3 9c0 4 3 5.55 7 6a4 4 0 0 0-1 3",
}
export function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      stroke="currentColor"
      fill="none"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={icons[name]} />
    </svg>
  )
}
export function Out({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  return (
    <a className="out" href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <Icon name="out" />
    </a>
  )
}
