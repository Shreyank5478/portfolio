import type { Project } from "./projects"
import { Icon, Out } from "./Icons"

const notes = {
  isl: {
    work: "I worked on hand tracking, model training and the Flask prediction API. On the React practice screen, I built Challenge Mode so a learner can pick a letter or number and try it at their own pace.",
    flow: [
      "Webcam frame",
      "MediaPipe landmarks",
      "Flask prediction",
      "Practice feedback",
    ],
    lesson:
      "A single photo can look convincing. Holding the same sign for several seconds is a better way to spot flicker. I’d test this next with different people and lighting conditions.",
    demo: "Switch from free practice to a challenge and choose a target sign.",
    scope:
      "Local practice screen with the camera off and services simulated. This shows the controls only.",
  },
  snippetvault: {
    work: "I built the Flask API, command-line tool and browser editor. I wanted to save a useful command once and find it again from either place.",
    flow: [
      "Browser or CLI",
      "Flask API",
      "Owner and input checks",
      "SQL database",
    ],
    lesson:
      "An error message only tells me a request failed. Reading the snippet back as its owner tells me whether the original code survived.",
    demo: "Save git status, edit the command and check the updated snippet.",
    scope:
      "Recorded in the browser with the local Flask app and a test account.",
  },
  campusserve: {
    work: "I built the request form and dashboards for students, administrators and technicians. I also connected the ticket list to Firestore so a student could follow a repair without reloading.",
    flow: [
      "Student form",
      "Firestore write",
      "Snapshot listener",
      "Student’s ticket list",
    ],
    lesson:
      "When I see two copies of a ticket, I now check what changed the list and in what order. Two rows on a screen can come from one database record.",
    demo: "Report a projector fault and follow it from pending to resolved.",
    scope:
      "Local student dashboard with a sample ticket. Firebase and staff updates are simulated.",
  },
  linkwatch: {
    work: "I wrote a Python collector, a local dashboard and a CSV export. I wanted to see how far a request got when a website wouldn’t open.",
    flow: [
      "DNS lookup",
      "HTTPS request",
      "Last 120 checks",
      "Dashboard and CSV",
    ],
    lesson:
      "A failed check can return a time. Including the 503 response in the median would mix successful requests with failures, so I report them separately.",
    demo: "Watch the dashboard record a DNS failure, a 503 response and recovery.",
    scope:
      "Recorded from the local LinkWatch dashboard in demo mode. The timings are simulated.",
  },
} as const
type Props = { project: Project }
export function Recording({ project: p }: Props) {
  const { demo, scope } = notes[p.id]
  return (
    <figure id="recording" className="recording">
      <div className="between">
        <strong>{demo}</strong>
        <a className="out" href={"/demos/" + p.id + ".gif"} download>
          Save GIF <Icon name="down" />
        </a>
      </div>
      <video
        controls
        playsInline
        preload="none"
        poster={"/demos/" + p.id + ".webp"}
        aria-label={demo}
        src={"/demos/" + p.id + ".mp4"}
      />
      <p className="note">{scope}</p>
    </figure>
  )
}
export function Contribution({ project: p }: Props) {
  const { flow, work } = notes[p.id]
  return (
    <>
      <h2>My part</h2>
      <p>{work}</p>
      <ol className="flow" aria-label="How data moves through the project">
        {flow.map((step, i) => (
          <li key={step}>
            <small>0{i + 1}</small>
            {step}
          </li>
        ))}
      </ol>
    </>
  )
}

function VaultQA({ project: p }: Props) {
  return (
    <>
      <h2>What could go wrong?</h2>
      <p>
        For the browser tests I used Playwright with Chromium, a real Flask
        server and a temporary SQLite database. Each check opens a fresh
        session. Here’s what I checked.
      </p>
      <ul className="results">
        {[
          ["Edit and reload", "One snippet remains with the new title."],
          [
            "Cancel an edit",
            "Reopening the editor shows the original command.",
          ],
          [
            "Delete a snippet",
            "Dismiss keeps it. Confirm removes it, even after reload.",
          ],
          [
            "Sign out",
            "The key field stays empty after reload and the editor is hidden.",
          ],
          ["Switch accounts", "The new account starts with an empty list."],
          [
            "Use a 375 px screen",
            "HTML appears as code and the page fits the screen.",
          ],
        ].map(([title, result]) => (
          <li key={title}>
            <strong>{title}</strong>
            <span>{result}</span>
          </li>
        ))}
      </ul>
      <Out href={p.repo + "/blob/main/qa/browser_checks.py"}>
        Read the six Playwright tests
      </Out>
      <details className="extra">
        <summary>QA note · Conflicting test counts</summary>
        <p>
          My old portfolio illustration said 22 tests. The description beside it
          said 25. Comparing both with the test run showed why a single number
          was confusing.
        </p>
        <p>
          I updated the illustration to show the full run and split the text
          into 25 API and command-line tests plus six browser tests. The report
          below lists all 31.
        </p>
        <Out href="https://github.com/Shreyank5478/portfolio/commit/55ac98123cc87d93a9e2a650f94b7771c03024a3">
          Portfolio correction
        </Out>
      </details>
      <h2>Try the API locally</h2>
      <p>
        The example creates a temporary user, saves a command and tries to read
        it with and without the key. It uses Flask’s test client and a
        disposable database. No account or personal key is needed.
      </p>
      <pre aria-label="Example output">
        {
          "POST /users      → 201 Created\nPOST /snippets   → 201 Created\nGET  /snippets   → 401 Unauthorized\nGET  /snippets   → 200 OK\n\ngit status"
        }
      </pre>
      <details className="extra">
        <summary>Run the example</summary>
        <p>
          Clone the project and save the Python file beside app.py. In a virtual
          environment, run these commands from the project folder.
        </p>
        <pre>
          {"python -m pip install -r requirements.txt\npython vault_example.py"}
        </pre>
        <a href="/checks/vault_example.py" className="out" download>
          Download vault_example.py <Icon name="down" />
        </a>
      </details>
    </>
  )
}

function TicketQA({ project: p }: Props) {
  return (
    <>
      <h2>How I reproduced the bug</h2>
      <p>
        I replayed the same sequence against the version before the fix and the
        current one. I used Vitest to control when the app received each
        Firebase event.
      </p>
      <ol className="repro">
        <li>
          Sign in as the first student. Send a snapshot containing their
          projector ticket and a second student’s ticket.
        </li>
        <li>
          Finish the submission callback for the projector. Check that the first
          student sees only their own ticket, once.
        </li>
        <li>
          Replay the snapshot. Check the list again, then unmount the app and
          check that the listener stops.
        </li>
      </ol>
      <div className="comparison">
        <div>
          <small>Before the fix</small>
          <b>2 rows</b>One Firestore ticket and one extra local copy appeared
          after step 2.
        </div>
        <div>
          <small>After the fix</small>
          <b>1 row</b>Only the saved ticket appeared. Replaying the snapshot
          kept the count at one.
        </div>
      </div>
      <p className="note">
        This checks the list passed to the student dashboard with a mocked
        listener. The earlier version needed an empty initial snapshot to reach
        login.
      </p>
      <Out href={p.repo + "/blob/main/src/App.test.tsx"}>
        Read the regression test
      </Out>
    </>
  )
}

export function Evidence({ project: p }: Props) {
  const lesson = notes[p.id].lesson
  const report = {
    isl: "35 practice targets checked",
    snippetvault: "31 tests passed",
    campusserve: "1 regression test passed",
    linkwatch: "11 tests passed",
  }[p.id]
  return (
    <>
      {p.id === "campusserve" && <TicketQA project={p} />}
      {p.id === "snippetvault" && <VaultQA project={p} />}
      {p.id === "isl" && (
        <>
          <h2>What the camera can tell us</h2>
          <p>
            The model works with hand shapes for letters and numbers. A steadier
            prediction can still be wrong, especially for similar shapes. A full
            conversation also involves motion and facial expressions.
          </p>
          <p>
            I checked all 26 letters and nine numbers in the local practice
            screen with Playwright. Each selection changed the heading and
            highlighted just one target. The camera was off, so this check
            covers the controls only.
          </p>
          <Out href={p.repo + "/blob/main/backend/isl_api.py"}>
            Read the prediction code
          </Out>
        </>
      )}
      {p.id === "linkwatch" && (
        <>
          <h2>Run it on your computer</h2>
          <p>
            From the project folder, run <code>python live.py --demo</code> to
            replay these samples. Run <code>python live.py</code> to check
            example.com every five seconds. The dashboard opens locally. Export
            the CSV before stopping the monitor with Ctrl+C.
          </p>
          <p>
            The tests simulate failures including a timeout and a bad
            certificate. They also check the 120-sample limit and the exported
            file’s demo label.
          </p>
        </>
      )}
      {report && (
        <a
          className="report"
          id="results"
          href={"/checks/" + p.id + ".txt"}
          target="_blank"
          rel="noopener"
        >
          <span>
            <small>Local run · 27 Dec 2026</small>
            <strong>{report}</strong>
          </span>
          <span>
            View results <Icon name="out" />
          </span>
        </a>
      )}
      <h2>What I learned</h2>
      <p>{lesson}</p>
    </>
  )
}
