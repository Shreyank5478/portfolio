// Project covers are decorative. The walkthroughs use screenshots of the apps.
function Hand() {
  const fingers = [
    [
      [144, 185],
      [116, 154],
      [96, 127],
      [76, 111],
    ],
    [
      [166, 129],
      [153, 91],
      [146, 65],
      [140, 45],
    ],
    [
      [196, 120],
      [195, 75],
      [195, 45],
      [195, 25],
    ],
    [
      [226, 128],
      [235, 89],
      [240, 62],
      [244, 45],
    ],
    [
      [251, 145],
      [271, 119],
      [282, 100],
      [292, 84],
    ],
  ]
  const hull =
    "M161 251L145 209Q124 178 107 151L68 111Q69 92 95 107L131 138L150 151L127 48Q137 17 153 43L184 124L183 26Q195 0 207 25L210 119L233 41Q255 21 255 50L240 138L283 77Q311 61 301 94L264 167L247 204L224 249Z"
  return (
    <g transform="translate(12 4) rotate(-12 196 144)">
      <defs>
        <clipPath id="palm">
          <path d={hull} />
        </clipPath>
      </defs>
      <path d={hull} fill="#e4e0ff" opacity=".16" />
      <g clipPath="url(#palm)" stroke="#ebeaff" strokeWidth=".7" opacity=".65">
        {Array.from({ length: 51 }, (_, i) => (
          <path
            key={i}
            d={"M55 " + (i * 5 - 15) + "q125 " + i * 1.1 + " 265 -3"}
            fill="none"
          />
        ))}
      </g>
      <path d={hull} fill="none" stroke="#efeaff" strokeWidth="1.1" />
      <g strokeWidth="1.75" stroke="#fff" fill="none">
        <path
          d="M144 185L166 129 196 120 226 128 251 145 189 220 166 129M144 185L196 120 189 220 226 128 166 129M251 145L196 120"
          strokeOpacity=".72"
        />
        {fingers.map((finger, i) => (
          <polyline
            key={i}
            points={
              "189,220 " + finger.map((point) => point.join(",")).join(" ")
            }
          />
        ))}
      </g>
      {[[189, 220], ...fingers.flat()].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="8" fill="white" opacity=".18" />
          <circle cx={x} cy={y} r="4.2" fill={i % 4 ? "white" : "#ffec87"} />
        </g>
      ))}
    </g>
  )
}

function Terminal() {
  return (
    <g transform="translate(63 40) rotate(-5 139 90)">
      {[2, 1, 0].map((n) => (
        <rect
          key={n}
          x={n * 10}
          y={n * 9}
          width="260"
          height="159"
          rx="11"
          stroke="#24222a"
          strokeWidth="2"
          fill={["#1c202a", "#ff9e65", "#ffebcb"][n]}
        />
      ))}
      {[0, 1, 2].map((i) => (
        <circle
          key={i}
          cx={16 + i * 12}
          cy={15}
          r="3.2"
          fill={["#ff7654", "#fec574", "#a8d9b1"][i]}
        />
      ))}
      <path d="M0 29H260" stroke="#505059" />
      <g fontFamily="JetBrains Mono, monospace" fontSize="12.7" fill="#fff9ec">
        <text x="15" y="56">
          <tspan fill="#faae71">$ </tspan>python cli.py list
        </text>
        <text x="15" y="79" fill="#c3c1db">
          git status
        </text>
        <text x="15" y="110">
          <tspan fill="#faae71">$ </tspan>python -m pytest …
        </text>
        <text x="15" y="134" fill="#90e9aa">
          31 passed
        </text>
      </g>
      <circle
        cx="243"
        cy="137"
        r="31"
        stroke="#20222d"
        strokeWidth="2"
        fill="#ffefe2"
      />
      <path
        d="M236 127l-10 10 10 10m14-20 10 10-10 10m-4-22-6 24"
        fill="none"
        strokeWidth="3.1"
        stroke="#20222d"
        strokeLinejoin="round"
      />
    </g>
  )
}

function Campus() {
  return (
    <g stroke="#13375f" strokeWidth="1.6" strokeLinejoin="round">
      <path fill="#6d98dc" d="M38 169L199 94 362 169V177L201 251 38 177Z" />
      <path fill="#e6f6ff" d="M38 169L199 94 362 169 201 243Z" />
      <path
        d="M92 194L166 159M130 211L196 179M281 204L222 176M316 188L251 158"
        opacity=".5"
      />
      {[
        [115, 110, 46],
        [218, 113, 43],
        [166, 93, 86],
      ].map(([x, y, h], idx) => (
        <g key={idx} transform={"translate(" + x + " " + y + ")"}>
          <path
            fill="#f9f8e5"
            d={"M-49 0L0 23V" + (23 + h) + "L-49 " + h + "Z"}
          />
          <path
            fill="#80b4ff"
            d={"M49 0L0 23V" + (23 + h) + "L49 " + h + "Z"}
          />
          <path fill="#f8fffb" d="M-53 -3L0 -27 53 -3 0 21Z" />
          <path fill="#527ed7" d="M-53 -3L0 21 53 -3V3L0 27 -53 3Z" />
          <path fill="#9fc6ff" d="M-35 -3L0 -19 35 -3 0 13Z" />
          {[1, -1].map((side) => (
            <g
              key={side}
              transform={"matrix(" + side + " .46 0 1 0 0)"}
              fill="#254b7e"
              stroke="none"
            >
              {Array.from({ length: idx === 2 ? 4 : 2 }, (_, j) =>
                [8, 21, 34].map((k) => (
                  <rect
                    key={k + "-" + j}
                    x={k}
                    y={33 + j * 18}
                    width="7.8"
                    height="11"
                  />
                )),
              )}
            </g>
          ))}
        </g>
      ))}
      {[
        [85, 163],
        [108, 176],
        [277, 177],
        [308, 161],
      ].map(([x, y]) => (
        <g key={x} transform={"translate(" + x + " " + y + ")"}>
          <path d="M0 4v-15" />
          <path
            d="M-9 -15Q-7 -53 2 -47Q9 -43 10 -15Q4 -4 -9 -15Z"
            fill="#48b29f"
          />
        </g>
      ))}
      <g transform="translate(247 49) rotate(11)">
        <path
          d="M0 47Q-32 17 -32 0a32 32 0 1 1 64 0Q32 17 0 47Z"
          fill="#ff6743"
        />
        <circle r="12" fill="#fff4d7" />
      </g>
    </g>
  )
}

function Network() {
  return (
    <g transform="translate(200 131)" stroke="#133b37" strokeWidth="1.7">
      <circle r="106" fill="#cdffe3" />
      <g fill="none">
        {[-72, -36, 0, 36, 72].map((y, i) => (
          <path
            key={i}
            d={`M${-Math.sqrt(106 ** 2 - y ** 2)} ${y} Q0 ${y * 1.42} ${Math.sqrt(106 ** 2 - y ** 2)} ${y}`}
          />
        ))}
        {[38, 74].map((x) => (
          <ellipse key={x} rx={x} ry={106} />
        ))}
        <path d="M0-106V106" />
        <ellipse
          rx="177"
          ry="48"
          transform="rotate(-22)"
          strokeDasharray="5 5"
        />
      </g>
      <circle cx="-135" cy="18" r="9" fill="#ffb950" />
      <circle cx="108" cy="-78" r="9" fill="#fff" />
      <g transform="translate(-115 -31) rotate(-6)">
        <rect width="231" height="83" x="5" y="6" rx="13" fill="#ffe791" />
        <rect width="231" height="83" rx="13" fill="#12342f" />
        <path
          d="M14 48H40L52 30L64 51L75 40L89 44L103 13L118 69L132 41L144 46L159 27L169 48H218"
          fill="none"
          stroke="#7fffc3"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <circle cx="214" cy="48" r="6" fill="#ffe791" />
      </g>
    </g>
  )
}

export default function Artwork({ id }: { id: string }) {
  return (
    <svg className={"art " + id} viewBox="0 0 400 260" aria-hidden="true">
      {id === "linkwatch" ? (
        <Network />
      ) : id === "isl" ? (
        <Hand />
      ) : id === "snippetvault" ? (
        <Terminal />
      ) : (
        <Campus />
      )}
    </svg>
  )
}
