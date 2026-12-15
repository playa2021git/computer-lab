import React from "react";
const each = (n, f) =>
  Array.from({ length: n }, (_, i) => <g key={i}>{f(i)}</g>);
const plane = (y) => "translate(500 " + y + ") matrix(1 .53 -1 .53 0 0)";
function tile(s, y, h, color, edge) {
  return (
    <g>
      {each(h, (i) => (
        <rect
          transform={plane(y + h - i)}
          x={-s}
          y={-s}
          width={2 * s}
          height={2 * s}
          rx="13"
          fill={edge}
        />
      ))}
      <rect
        transform={plane(y)}
        x={-s}
        y={-s}
        width={2 * s}
        height={2 * s}
        rx="13"
        fill={color}
        stroke="#9eeaff"
        strokeWidth="2"
      />
    </g>
  );
}
function Chip() {
  return (
    <svg
      className="chip"
      viewBox="-200 -180 1400 1260"
      aria-label="集積回路の模式図"
    >
      <defs>
        {[
          [
            "metal",
            "#0e2847",
            "#507caa",
            "#071126",
            "#275283",
            "#050d22",
            "#84c4fd",
          ],
          ["face", "#3864ad", "#132c62", "#081637", "#040e27", "#0a2044"],
          ["silicon", "#0b70ff", "#103891", "#05ddff", "#176aff", "#63ffff"],
          ["pin", "#143278", "#91daff", "#296ce5", "#062573"],
        ].map(([id, ...colors]) => (
          <linearGradient
            id={id}
            key={id}
            x2="100%"
            y2={id === "face" ? "75%" : "0%"}
          >
            {colors.map((c, i) => (
              <stop
                key={c + i}
                offset={i / (colors.length - 1)}
                stopColor={c}
              />
            ))}
          </linearGradient>
        ))}
        <filter id="shine" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <pattern id="dots" width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="#589dff" />
        </pattern>
      </defs>
      <g transform={plane(550)}>
        {each(4, (k) => (
          <g transform={"rotate(" + k * 90 + ")"}>
            {each(37, (i) => {
              const y = i * 11 - 198,
                x = 205 + ((i * 47 + k * 21) % 160),
                d = y > 0 ? 1 : -1,
                z = 24 + ((i * 31) % 110),
                end = 70 + ((i * 173 + k * 41) % 420);
              const path =
                "M170 " + y + " H" + x + " l" + z + " " + z * d + " h" + end;
              return (
                <g
                  fill="none"
                  stroke={i % 4 ? "#246aff" : "#23edff"}
                  opacity={i % 4 ? 0.46 : 0.95}
                >
                  <path d={path} strokeWidth={i % 4 ? 1.5 : 3} />
                  <circle
                    cx={x + z + end}
                    cy={y + z * d}
                    r="4"
                    fill="#68ffff"
                  />
                  {i % 4 === 0 && (
                    <>
                      <path d={path} filter="url(#shine)" strokeWidth="8" />
                      <path
                        d={path}
                        className="current"
                        stroke="white"
                        strokeWidth="3"
                        style={{ animationDelay: -i / 10 + "s" }}
                      />
                    </>
                  )}
                </g>
              );
            })}
          </g>
        ))}
      </g>
      {tile(198, 535, 14, "url(#face)", "url(#metal)")}
      {tile(187, 512, 14, "url(#silicon)", "#052358")}
      {tile(181, 503, 9, "#061841", "#21ecff")}
      <g transform={plane(503)}>
        <rect x="-170" y="-170" width="340" height="340" fill="url(#dots)" />
      </g>
      {each(4, (k) => (
        <g transform={plane(460) + " rotate(" + k * 90 + ")"}>
          {each(29, (i) => (
            <path
              transform={"translate(" + (i * 10 - 140) + " 156)"}
              d="M-3 0v14l40 40h9v-6h-6L3 10V0"
              fill="url(#pin)"
              stroke="#72eaff"
            />
          ))}
        </g>
      ))}
      {tile(171, 405, 53, "url(#face)", "url(#metal)")}
      {tile(172, 426, 6, "url(#silicon)", "#41ffff")}
      {tile(172, 386, 36, "url(#face)", "url(#metal)")}
      <g transform={plane(386)}>
        {each(4, (k) => (
          <g transform={"rotate(" + k * 90 + ")"}>
            {each(32, (j) => (
              <g transform={"translate(" + (j * 9 - 140) + " 0)"}>
                <path
                  d="M0 105v28l4 5v23"
                  stroke="#4b9fff"
                  fill="none"
                  strokeWidth="2"
                />
                <rect x="-2" y="152" width="5" height="10" fill="#98e4ff" />
                <circle cy="142" r="2.5" fill="#09ebff" />
              </g>
            ))}
          </g>
        ))}
      </g>
      {tile(134, 362, 16, "url(#silicon)", "url(#metal)")}
      {tile(129, 348, 12, "url(#face)", "#4fffff")}
      <g transform={plane(348)}>
        <rect
          x="-122"
          y="-122"
          width="244"
          height="244"
          rx="9"
          stroke="#4684cd"
          strokeWidth="2"
          fill="url(#dots)"
          fillOpacity=".28"
        />
        {each(4, (k) => (
          <path
            transform={"rotate(" + k * 90 + ")"}
            stroke="#61ffff"
            strokeWidth="3"
            fill="none"
            d="M-118 -76v-32q0 -10 10 -10h32"
          />
        ))}
        <g transform="rotate(-90)">
          <text
            textAnchor="middle"
            y="19"
            fontFamily="Orbitron"
            fontSize="61"
            fill="#b4ffff"
          >
            CPU
          </text>
          {each(17, (i) => (
            <rect
              x={i * 7 - 58}
              y="39"
              width={i % 3 ? 3 : 5}
              height="9"
              fill="#308dfe"
            />
          ))}
        </g>
      </g>
      {each(65, (i) => (
        <circle
          cx={(i * 473) % 1000}
          cy={((i * i * 163) % 790) + 40}
          r={i % 4 ? 1.5 : 3}
          fill="#73faff"
          opacity=".8"
        />
      ))}
    </svg>
  );
}
export default React.memo(Chip);
