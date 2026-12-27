// Six fixed samples from LinkWatch's offline demo, in chronological order.
const samples = [
  [8, 112, "OK"],
  [9, 105, "OK"],
  [null, null, "DNS error"],
  [12, 301, "HTTP 503"],
  [7, 88, "OK"],
  [9, 120, "OK"],
] as const
export default function Sample({ step = 0 }: { step?: number }) {
  const selected = [0, 2, 3][step]
  const [dns, https, status] = samples[selected]
  return (
    <div className="sample">
      <div className="between">
        <b>LinkWatch</b>
        <small>Simulated checks</small>
      </div>
      <div
        className="chart"
        role="img"
        aria-label="Six checks including a DNS error on check three and HTTP 503 on check four"
      >
        {samples.map(([, time, result], i) => (
          <div
            key={i}
            className={result === "OK" ? "ok" : "fail"}
            data-current={i === selected}
          >
            <span>{time === null ? "DNS" : time}</span>
            <i style={{ height: time === null ? 5 : time / 4 }} />
          </div>
        ))}
      </div>
      <div className="between reading">
        <b>
          #{selected + 1} · {status}
        </b>
        <span>
          DNS {dns === null ? "—" : dns + " ms"} · HTTPS{" "}
          {https === null ? "—" : https + " ms"}
        </span>
      </div>
    </div>
  )
}

// Native radio controls keep the static project page usable without JavaScript.
export function Explorer() {
  return (
    <fieldset id="explore" className="sample">
      <legend>Explore six simulated checks</legend>
      <p className="note">
        Select a bar to see what happened. Times are in milliseconds.
      </p>
      <div className="timeline">
        {samples.map(([dns, https, status], i) => (
          <label key={i} className={status === "OK" ? "good" : "bad"}>
            <input
              type="radio"
              name="sample"
              defaultChecked={i === 2}
              aria-label={
                "Check " +
                (i + 1) +
                ", " +
                status +
                ", DNS " +
                (dns === null ? "failed" : dns + " ms") +
                ", HTTPS " +
                (https === null ? "skipped" : https + " ms")
              }
            />
            <span>{https ?? "DNS"}</span>
            <i style={{ height: https === null ? 6 : https / 2.5 }} />
            <b>#{i + 1}</b>
          </label>
        ))}
      </div>
      <div className="signal" aria-live="polite">
        {samples.map(([dns, https, status], i) => (
          <div key={i}>
            <div className="between reading">
              <b>
                #{i + 1} · {status}
              </b>
              <span>
                DNS {dns === null ? "failed" : dns + " ms"} · HTTPS{" "}
                {https === null ? "skipped" : https + " ms"}
              </span>
            </div>
            <p>
              {
                [
                  "The name resolved. The HTTPS request reached the response headers in 112 ms.",
                  "A second successful check took 7 ms less than the first.",
                  "The name lookup failed. There was no address to connect to, so the monitor skipped HTTPS.",
                  "The address resolved. The server answered in 301 ms but reported that the service was unavailable.",
                  "The site responded successfully again. This was the fastest successful request in the sample.",
                  "Four of six checks succeeded. The middle two successful times were 105 and 112 ms, giving a median of 108.5 ms.",
                ][i]
              }
            </p>
          </div>
        ))}
      </div>
    </fieldset>
  )
}
