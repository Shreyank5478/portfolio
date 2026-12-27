const github = "https://github.com/Shreyank5478"
const isl = "https://github.com/ISL-Connect/isl-gesture-recognition"
const vault = github + "/developer-snippet-vault"
const campus = github + "/Smart-Campus-Service-Management"

export const projects = [
  {
    id: "isl" as const,
    slug: "isl-connect",
    title: "ISL Connect",
    role: "Machine learning",
    problem: "Keeping the prediction steady",
    pitch:
      "Practise Indian Sign Language letters and numbers with a webcam. I worked on our team’s recognition model, Flask API and challenge mode.",
    decision:
      "The prediction could change while someone held a sign. Our team used the top two scores to flag uncertain results and smoothed predictions across frames. The reference chart sits beside the camera so learners can adjust their hand without switching screens.",
    tags: [
      "Python",
      "MediaPipe",
      "scikit-learn",
      "Flask",
      "React",
      "TypeScript",
      "Firebase",
    ],
    steps: [
      [
        "Learn",
        "Watch a lesson",
        "A learner chooses a number and jumps to its timestamp in the lesson video. The reference chart stays in view.",
      ],
      [
        "Practise",
        "Try the sign",
        "The webcam captures a hand shape. The team’s recognition system uses MediaPipe landmarks to predict the sign. The interface shows the prediction and its confidence.",
      ],
      [
        "Progress",
        "Follow the next challenge",
        "Challenge Mode gives the learner a target sign. The achievements view brings together XP, badges and practice streaks.",
      ],
    ],
    evidence: "Practice screen changes",
    proof: isl + "/commit/316ff39352c391a0a55fea12db80b74dc10d844d",
    repo: isl,
    live: "https://sign-language-learner-de.web.app/",
    access: "Practice requires sign-in and camera access.",
  },
  {
    id: "snippetvault" as const,
    slug: "developer-snippet-vault",
    title: "Developer Snippet Vault",
    role: "Backend & testing",
    problem: "Keeping snippets after a restart",
    pitch:
      "Save code in the browser and retrieve it from the terminal. The app has 25 API and CLI tests plus six Playwright browser tests.",
    decision:
      "My first version kept snippets in memory. Restarting the app cleared them. I replaced in-memory storage with SQLite locally and PostgreSQL on Neon for deployment. Alembic manages schema changes.",
    tags: [
      "Python",
      "Flask",
      "Playwright",
      "PostgreSQL",
      "SQLite",
      "pytest",
      "Docker",
      "Alembic",
    ],
    steps: [
      [
        "Save",
        "Save a command",
        "A developer saves a Git command from the CLI. The browser and CLI use the same API, which validates the input and associates the snippet with the key owner.",
      ],
      [
        "Retrieve",
        "Find it again",
        "The developer opens the web app with the same key. The stored snippet appears with its original whitespace, even after the service restarts.",
      ],
      [
        "Verify",
        "Check access from a second account",
        "In my isolation test, a second user sees an empty list. An attempt to delete the first user’s snippet returns HTTP 404. This is one of 25 API and CLI tests. Six more Playwright tests cover browser behaviour.",
      ],
    ],
    evidence: "Account isolation test",
    qa: vault + "/tree/main/qa",
    proof: vault + "/blob/main/tests/test_app.py#L137-L155",
    repo: vault,
    live: "https://developer-snippet-vault.onrender.com/app",
    access:
      "The recording needs no sign-in. The live app may take a minute to start and uses an API key.",
  },
  {
    id: "campusserve" as const,
    slug: "smart-campus",
    title: "Smart Campus",
    role: "Web development",
    problem: "Why tickets appeared twice",
    pitch:
      "I built a campus repair tracker for students and staff. When one repair appeared twice, I traced it to two updates to the same list.",
    decision:
      "New requests briefly appeared twice. The form callback and the Firestore listener both updated the same list. I removed the extra update from the form callback.",
    tags: ["React", "TypeScript", "Firebase", "Firestore"],
    steps: [
      [
        "Student",
        "Report a broken projector",
        "A student submits a classroom location, a description and an optional photo. A pending request appears in their history.",
      ],
      [
        "Admin",
        "Assign the repair",
        "An administrator sees requests across campus and assigns the projector ticket to a technician. Unassigned work also appears in the staff queue.",
      ],
      [
        "Technician",
        "Resolve the ticket",
        "The technician updates the repair status and marks it resolved. The student sees the change through the Firestore listener without refreshing the page.",
      ],
    ],
    evidence: "Duplicate ticket fix",
    proof: campus + "/commit/2b7086f9f39dc84d4e390ca8103b7c96a866732b",
    repo: campus,
    live: "https://campus-fdb87.web.app/",
    access: "The dashboards require sign-in.",
  },
  {
    id: "linkwatch" as const,
    slug: "linkwatch",
    title: "LinkWatch",
    role: "Networking",
    pitch:
      "Find out where a connection failed. I built a local Python dashboard that records DNS and HTTPS timings and exports the last 120 checks.",
    tags: ["Python", "DNS", "HTTPS", "unittest"],
    problem: "When a page won’t open",
    decision:
      "A failed DNS lookup stops a check before the request starts. An HTTP 503 means a server responded. I kept the two timings separate so I could tell these failures apart. One slow site can’t tell me how fast the whole network is.",
    steps: [
      [
        "Success",
        "A successful check",
        "The resolver returned an address in 8 ms. The HTTPS request took 112 ms to reach the response headers, including connection setup.",
      ],
      [
        "DNS error",
        "No address returned",
        "The name lookup failed, so no HTTPS request was sent. The chart shows a marker instead of inventing a response time.",
      ],
      [
        "HTTP 503",
        "Server unavailable",
        "DNS worked in 12 ms. The server responded after 301 ms with HTTP 503. The dashboard excludes failed requests from the median.",
      ],
    ],
    repo: github + "/LinkWatch",
    live: github + "/LinkWatch/blob/main/docs/demo.gif",
    proof: github + "/LinkWatch/blob/main/test_live.py",
    evidence: "Dashboard tests",
    access: "The demo uses simulated data. Live checks run on your computer.",
  },
]

export type Project = typeof projects[number]
