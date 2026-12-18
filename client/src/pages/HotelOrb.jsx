import { memo } from "react";

// The front and return faces share a corner. Each wing rises behind the lobby.
function Wing({ x, y, width, depth, floors, tower = false }) {
  const height = floors * 14 + (tower ? 45 : 22);
  const columns = tower ? 5 : 4;
  const pane = (width - 8) / columns;
  const rows = Array.from({ length: floors }, (_, i) => i);
  const trim = tower ? 25 : 7;
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="orb-wing" style={{ "--rise": tower ? "1s" : x < 100 ? ".74s" : ".86s" }}>
        <g transform={`translate(0 ${-height})`}>
          <path fill="#f1fbff" d={`M0 0 l${-width} ${-width * .18} ${depth} ${-depth * .48} ${width} ${width * .18} Z`} />
          <g transform="skewY(-25.64)">
            <rect width={depth} height={height} fill="url(#orb-side)" />
            {rows.map(i => <path key={i} d={`M3 ${trim + i * 14 + 4} h${depth - 6}`}
              stroke="#0f4390" strokeWidth="8" strokeDasharray="4 3" />)}
            <path d={`M0 2 H${depth} M0 ${trim - 3} H${depth}`} stroke="#87b9fd" strokeWidth="2" />
          </g>
          <g transform={`skewY(10.2) translate(${-width} 0)`}>
            <rect width={width} height={height} fill="url(#orb-front)" />
            <path d={`M0 1 H${width} M0 ${trim - 3} H${width}`} stroke="white" strokeWidth="2" />
            {tower && <text x={width / 2 + 1} y="16" textAnchor="middle" fill="#10428b"
              fontSize="11" letterSpacing="2" fontWeight="900">HOTEL</text>}
            {rows.map(i => (
              <g key={i} transform={`translate(4 ${trim + i * 14})`}>
                {Array.from({ length: columns }, (_, j) => (
                  <rect key={j} x={j * pane + 1} width={pane - 3} height="9" rx=".6"
                    fill="url(#orb-window)" className={(i + 2 * j) % 4 ? "orb-window" : ""}
                    style={{ "--light": `${1.65 + (floors - i) * .14 + j * .08}s` }} />
                ))}
                <path d={`M-3 10 H${width - 5}`} stroke="white" strokeWidth="1.5" />
              </g>
            ))}
            {tower && <g transform={`translate(${width / 2} ${height})`}>
              <path d="M-14 0V-20H14V0Z" fill="#0f4088" />
              <path d="M-10 -1V-18H10V-1Z" fill="url(#orb-light)" />
              <path d="M0 0V-18" stroke="#245399" strokeWidth="2" />
              <path d="M-19 -17V-21H19L14 -17Z" fill="#3266aa" />
              <path d="M-19 -21L-14 -25H23L19 -21Z" fill="white" />
            </g>}
          </g>
        </g>
      </g>
    </g>
  );
}

function HotelOrb() {
  return (
    <svg className="orb-building" viewBox="0 0 256 256" aria-hidden="true">
      <defs>
        {[
          ["front", "#ffffff", "#89bcff"], ["side", "#639be5", "#2858a0"],
          ["window", "#194279", "#4c8ae0"], ["light", "#ffcd7b", "#fff3c7"],
          ["base", "#87c3ff", "#235cbb"], ["tree", "#99edff", "#126ab6"],
        ].map(([id, start, end]) => (
          <linearGradient key={id} id={`orb-${id}`} x2=".4" y2="1">
            <stop stopColor={start} /><stop offset="1" stopColor={end} />
          </linearGradient>
        ))}
        <clipPath id="orb-lot"><path d="M15 0H241V176Q128 226 15 176Z" /></clipPath>
      </defs>
      <ellipse cx="128" cy="190" rx="97" ry="26" fill="#0a327d" opacity=".36" />
      <ellipse cx="128" cy="185" rx="96" ry="25" fill="url(#orb-base)" />
      <ellipse cx="128" cy="179" rx="96" ry="25" fill="#b7ddff" stroke="#edfaff" strokeWidth="2" />
      <ellipse cx="132" cy="177" rx="83" ry="17" fill="#538bd9" />
      <g clipPath="url(#orb-lot)">
        <Wing x={100} y={181} width={52} depth={25} floors={4} />
        <Wing x={192} y={180} width={48} depth={19} floors={5} />
        <Wing x={152} y={190} width={68} depth={24} floors={6} tower />
      </g>
      <path d="M93 191L104 181L130 186L117 199Z" fill="#fcfdff" />
      {[60, 78, 166, 184].map((x, i) => (
        <g key={x} transform={`translate(${x} ${[178,184,189,185][i]})`}>
          <ellipse rx="9" ry="3" fill="#326ac5" opacity=".6" />
          <path d="M0 0V-11" stroke="#16438b" strokeWidth="2" />
          <ellipse cy="-15" rx="6" ry={i % 2 ? 10 : 13} fill="url(#orb-tree)" />
        </g>
      ))}
    </svg>
  );
}

export default memo(HotelOrb);
