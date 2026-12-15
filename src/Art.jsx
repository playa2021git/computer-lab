import React from "react";
export default function Art({ i, size }) {
  const id = React.useId(),
    fill = "url(#" + id + ")";
  const screen = (x, y, w, h) => (
    <svg
      x={x}
      y={y}
      width={w}
      height={h}
      viewBox="0 0 100 80"
      preserveAspectRatio="none"
    >
      <rect width="100" height="80" fill={fill} />
      <circle cx="73" cy="25" r="13" fill="#ffda8b" />
      <path fill="#0759b6" d="M0 64L37 24L62 52L80 35L100 66V80H0" />
      <path fill="#052252" d="M0 50L48 70L100 42V80H0" />
    </svg>
  );
  const frame = (x, y, w, h) => (
    <>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="6"
        fill="#060f20"
        stroke="#a7c7eb"
        strokeWidth="2"
      />
      {screen(x + 4, y + 5, w - 8, h - 10)}
    </>
  );
  const row = (n, f) =>
    Array.from({ length: n }, (_, k) => <g key={k}>{f(k)}</g>);
  return (
    <svg
      viewBox="0 0 200 150"
      style={{
        width: size * 1.32 + "em",
        height: size + "em",
        verticalAlign: "middle",
      }}
    >
      <defs>
        <linearGradient id={id} x2="90%" y2="90%">
          <stop stopColor="#233cc5" />
          <stop offset=".5" stopColor="#15dffc" />
          <stop offset="1" stopColor="#8b5eff" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="138" rx="83" ry="6" fill="#2378fa40" />
      {
        [
          <>
            {frame(24, 16, 152, 100)}
            <path fill="#93aac8" d="M24 116H176L197 134H3Z" />
            <path fill="#465f85" d="M3 134H197L189 139H11Z" />
            {row(3, (j) => (
              <path
                d={
                  "M" + (31 - j * 4) + " " + (119 + j * 4) + "h" + (138 + j * 8)
                }
                stroke="#112035"
                strokeWidth="3"
                strokeDasharray="9 2"
              />
            ))}
          </>,
          <>
            {frame(2, 32, 135, 86)}
            <path fill="#8ea9ce" d="M61 118h18v11h22v5H39v-5h22Z" />
            <rect
              x="143"
              y="12"
              width="52"
              height="122"
              rx="5"
              stroke="#709fd3"
              fill="#102045"
            />
            {row(3, (j) => (
              <circle
                cx="169"
                cy={36 + j * 37}
                r="15"
                stroke={fill}
                strokeWidth="5"
                fill="#08132c"
              />
            ))}
          </>,
          <>
            {frame(9, 17, 174, 117)}
            <path
              stroke="white"
              strokeWidth="5"
              strokeLinecap="round"
              d="M193 29L174 128"
            />
          </>,
          <>
            {frame(65, 4, 70, 136)}
            <rect x="89" y="8" width="22" height="6" rx="3" />
            <path stroke="white" strokeWidth="2" d="M88 131h24" />
          </>,
          <>
            <rect x="74" width="52" height="143" rx="12" fill="#4486c6" />
            <rect
              x="58"
              y="31"
              width="84"
              height="84"
              rx="21"
              stroke="#a3bcdc"
              strokeWidth="4"
              fill="#09152a"
            />
            <circle
              cx="100"
              cy="73"
              r="32"
              stroke={fill}
              strokeWidth="5"
              fill="none"
            />
            <path stroke="white" strokeWidth="4" d="M100 49v24l19 10" />
          </>,
          <>
            <rect x="5" y="31" width="190" height="88" fill={fill} rx="21" />
            {frame(36, 31, 128, 88)}
            <circle cx="21" cy="57" r="10" />
            <circle cx="180" cy="89" r="10" />
            <path stroke="#061225" strokeWidth="6" d="M21 76v22M10 87h22" />
            {row(4, (k) => (
              <circle
                transform={"rotate(" + k * 90 + " 180 57)"}
                cx="180"
                cy="47"
                r="4"
              />
            ))}
          </>,
          <>
            <path
              stroke="#9bb6ce"
              strokeWidth="9"
              d="M10 62L65 22M190 62L140 22M10 62H190"
            />
            {[13, 111].map((x) => (
              <rect
                key={x}
                x={x}
                y="58"
                width="76"
                height="55"
                rx="18"
                fill={fill}
                stroke="#163767"
                strokeWidth="5"
              />
            ))}
          </>,
          ...Array(4)
            .fill(null)
            .map((_, j) =>
              row(j === 0 ? 4 : 1, (k) => (
                <g transform={"translate(" + (j ? 79 : k * 47 + 6) + " 7)"}>
                  <rect
                    width="44"
                    height="128"
                    fill="#0a1d3c"
                    stroke="#517cb4"
                    strokeWidth="2"
                  />
                  {row(14, (r) => (
                    <>
                      <rect
                        x="4"
                        y={5 + r * 8.6}
                        width="36"
                        height="6"
                        fill="#314969"
                      />
                      <circle cx="34" cy={8 + r * 8.6} r="1.5" fill="#26fff2" />
                    </>
                  ))}
                </g>
              )),
            ),
        ][i]
      }
    </svg>
  );
}
export function Room({ open, power }) {
  return (
    <svg viewBox="0 0 320 130" className="scene">
      <rect width="320" height="130" fill="#153865" />
      <path fill="#36609b" d="M0 110H320V130H0Z" />
      <rect
        x="16"
        y="15"
        width="80"
        height="74"
        fill="#4bcfff"
        stroke="white"
        strokeWidth="5"
      />
      <circle cx="35" cy="34" r="11" fill="#ffe383" />
      <path d="M16 86L56 44L95 86" fill="#16799e" />
      <path
        d={open ? "M56 15V89L83 103V27Z" : "M56 15V89"}
        stroke="white"
        strokeWidth="4"
        fill="#ffffff44"
      />
      <rect x="149" y="14" width="145" height="40" rx="6" fill="#cbe3ff" />
      <path stroke="#214573" strokeWidth="7" d="M160 48H282" />
      {power !== 0 &&
        [0, 1, 2].map((k) => (
          <path
            key={k}
            className="air"
            stroke={power > 0 ? "orange" : "#43f5ff"}
            fill="none"
            strokeWidth="4"
            d={"M" + (180 + k * 44) + " 58q-8 25 -47 42"}
          />
        ))}
      <g transform="translate(282 73) rotate(16)">
        <rect width="24" height="54" rx="4" fill="white" />
        <rect x="3" y="5" width="18" height="12" fill="#55758a" />
        <circle cx="12" cy="29" r="6" fill="#fc7949" />
      </g>
    </svg>
  );
}
export function Register({ n }) {
  return (
    <svg
      viewBox="0 0 420 175"
      style={{ height: "min(26vh,11em)", maxWidth: "95%" }}
    >
      <ellipse cx="210" cy="160" rx="205" ry="12" fill="#266dd955" />
      <rect x="110" y="116" width="206" height="42" rx="7" fill="#51678b" />
      <path fill="#afc7ea" d="M110 122l22-36h165l19 36" />
      <rect
        x="135"
        y="5"
        width="155"
        height="90"
        rx="5"
        fill="#111e3a"
        stroke={n === 4 ? "#31d891" : "#a2bde2"}
        strokeWidth="5"
      />
      <rect x="144" y="14" width="137" height="72" fill="#184589" />
      <text x="157" y="35" fill="#8bf4ff" fontSize="14">
        COMPUTER LAB
      </text>
      <text x="188" y="72" fontSize="28" fill="white">
        ¥ 270
      </text>
      <rect
        x="130"
        y="126"
        width="62"
        height="26"
        rx="3"
        fill={n === 2 ? "#ff9b39" : "#142847"}
      />
      <text x="142" y="145" fill="white">
        CPU
      </text>
      <rect
        x="223"
        y="126"
        width="72"
        height="26"
        rx="3"
        fill={n === 3 ? "#9c44ed" : "#142847"}
      />
      <text x="240" y="145" fill="white">
        RAM
      </text>
      <path
        fill={n === 1 ? "#489dff" : "#869ebd"}
        d="M28 67q0-33 27-33h46v43H68L53 148H30l11-69Z"
      />
      <path stroke="#ff365e" strokeWidth="4" d="M96 48v18" />
      <rect
        x="329"
        y="90"
        width="84"
        height="66"
        rx="12"
        fill={n === 4 ? "#31d891" : "#738aac"}
      />
      <rect x="340" y="39" width="60" height="76" fill="white" />
      {Array.from({ length: 7 }, (_, i) => (
        <path
          key={i}
          stroke="#213354"
          strokeWidth="3"
          strokeDasharray="21 7 10"
          d={"M349 " + (52 + i * 8) + "h40"}
        />
      ))}
    </svg>
  );
}
