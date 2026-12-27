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
