import { ownerModelPalette as ice } from "../../ownerModelPalette.js";
import { useLayoutEffect, useRef } from "react";
import { RoomMarkers } from "./RoomMarkers.jsx";
import { positionMarkers } from "./markerLayout.js";
import { roomPlanters } from "./plan.js";
import "./roomView.css";

// Local coordinates are metres, with +Z pointing down the page. Beds and
// cabinets face down at zero rotation, just as in the perspective view.
const rect = (w, h, x, z, color, r = .025) =>
  <rect x={x - w / 2} y={z - h / 2} width={w} height={h} rx={r} fill={color} />;
const pair = [-1, 1];

function Bed({ twin }) {
  const w = twin ? .98 : 1.84;
  return <>
    {rect(w + .09, 2.11, 0, .025, "#795338", .1)}
    {rect(w + .1, .15, 0, -1.01, "#ab8560", .045)}
    {rect(w + .02, 2.04, 0, .03, "url(#rp-linen)", .1)}
    {rect(w + .02, .09, 0, -.31, "#ddd2c0")}
    {rect(w + .04, .1, 0, -.35, "#faf6ed")}
    {rect(w + .05, .49, 0, .62, ice.selectedFloor)}
    {rect(w + .05, .39, 0, .62, ice.sky)}
    {[-.195,.195].map(y => <path key={y} d={`M${-w/2} ${.62+y}h${w}`} stroke="#e5c897" strokeWidth=".017"/>)}
    {(twin ? [0] : pair).map(s =>
      <g key={s} transform={`translate(${s*.442} -.66) rotate(${s * 4})`}>
        {rect(.81, .48, 0, .05, "#c9bba5", .08)}
        {rect(.81, .48, 0, 0, "url(#rp-linen)", .09)}
        {rect(.46, .27, -s*.06, .25, "#ae9074", .07)}
      </g>)}
  </>;
}

function Fixture({ item, twin, fitted }) {
  const { type, x, z, ry } = item;
  let shape;
  switch (type) {
    case "bed": shape = <Bed twin={twin}/>; break;
    case "washroom unit": shape = <>
      {rect(1.1, .62, 0, 0, "url(#rp-stone)")}
      {rect(.65, .4, 0, 0, "#fffdf8", .09)}
      {rect(.56, .31, 0, 0, "#d1ddd9", .06)}
      <circle r=".036" fill="#786d59" />
      {rect(.05,.14,0,-.19,"#ac8654")}
    </>; break;
    case "TV": shape = <>
      {rect(fitted ? 1.97 : 1.4, .49, 0, .205, "#79583f")}
      {rect(1.46,.09,0,.23,"#242b32")}
      {rect(1.33,.012,0,.28,"#b5c3c5")}
    </>; break;
    case "AC": shape = <>
      {rect(1.38,.22,0,0,"#eee7d6")}
      {rect(1.29,.055,0,.047,"#675643")}
    </>; break;
    case "WiFi router": shape = rect(.345,.186,0,0,"#eee9df"); break;
    case "socket": shape = rect(.18,.07,0,0,"#493826"); break;
    default: {
      const w = type === "wardrobe" ? 1.4 : .87;
      shape = <>{rect(w,.55,0,0,"#8a6144")}{rect(w-.07,.47,0,0,"#b89068")}{rect(.03,.5,0,0,"#73563d")}</>;
    }
  }
  return <g transform={`translate(${x} ${z}) rotate(${-ry * 180 / Math.PI})`}>{shape}</g>;
}

function Lounge({ x, z, rotation = 0 }) {
  return <g transform={`translate(${x} ${z}) rotate(${rotation})`}>
    <ellipse rx=".59" ry=".44" cy=".065" fill="#9e7855" />
    <ellipse rx=".57" ry=".43" fill="url(#rp-linen)" />
    <path d="M-.49 .18 Q-.62 -.36 0 -.39 Q.62 -.36 .49 .18" fill="none"
      stroke="#cfb99d" strokeWidth=".18" strokeLinecap="round" />
    {rect(.32,.18,0,-.216,"#b29274",.05)}
  </g>;
}

function TeaTable({ x, z, r = .3 }) {
  return <g transform={`translate(${x} ${z})`}>
    <circle r={r} fill="url(#rp-stone)" stroke="#ad8e5f" strokeWidth=".023"/>
    <circle r=".1" fill="#546047" />
    <circle r=".065" cy="-.025" fill="#fff6da" />
  </g>;
}

function Details({ plan }) {
  const { key, left: l, back: b } = plan;
  const suite = key === "suite", twin = key === "twin", compact = key === "compact";
  const seat = l + (twin ? 1.12 : suite ? 3.37 : 3.84);
  const planters = roomPlanters(plan);
  const bed = plan.items.find(a => a.type === "bed");
  if (!key || !bed) return null;
  const rug = compact ? [2.97,3.06,-1.22,-3.21] : [3.2,suite ? 3.3 : 3.6,l+(twin ? 3.55 : 1.85),b+(suite ? 2.05 : 2.35)];
  const bathX = l + (suite ? 1.49 : twin ? 4.07 : 1.23);
  const bathZ = b + (suite ? 5.29 : twin ? 5.23 : 6.17);
  const tub = bathX + (twin ? -.63 : .6);
  return <>
    {rect(...rug,"url(#rp-rug)",.06)}
    {compact ? <>
      {rect(1.41,.55,-1.46,-.395,"url(#rp-linen)",.08)}
      {rect(.26,.3,-1.08,-.4,"#50645e")}
      {rect(.518,1.29,-2.432,-.882,"#906847")}
      {pair.map(s => <g key={s}>{rect(.445,.566,-2.432,-.882+s*.312,"#b89570")}</g>)}
      {rect(.7,.411,-1.699,-.384,"#623729",.066)}
      {pair.map(s => <g key={s}>{rect(.038,.41,-1.699+s*.215,-.384,"#c89e62")}</g>)}
      {rect(.47,.47,1.52,-1.015,"url(#rp-linen)",.1)}
      {rect(.47,.08,1.52,-1.22,"#83654c")}
      {rect(1.685,.647,1.68,-.417,"#75523e",.06)}
      {rect(.805,.441,1.52,-.415,"#b59577")}
      {rect(.324,.198,1.52,-.415,"#fff8e8")}
      <circle cx="2.195" cy="-.457" r=".09" fill="#fff8e8"/>
      <circle cx="2.195" cy="-.457" r=".042" fill="#4c3227"/>
      <circle cx="1.108" cy="-.32" r=".114" fill="#ffefbb" stroke="#bf925f" strokeWidth=".023"/>
      <Lounge x={.39} z={-4.64} rotation={18}/>
      <TeaTable x={1.29} z={-4.36}/>
      <g transform="translate(2.01 -4.81)">
        {Array.from({length:10}, (_,i) => <ellipse key={i} cy="-.16" rx=".084" ry=".219"
          transform={`rotate(${i * 36})`} fill={i%2 ? "#46583a" : "#7e8a5d"}/>)}
      </g>
    </> : <>
      {!plan.hasEnsuite && <>
        {rect(suite ? 2.96 : twin ? 2.61 : 2.43, suite ? 2.16 : twin ? 2.26 : 2.78,bathX,bathZ,"#e0d9cb")}
        {rect(.91,1.65,tub,bathZ,"#fffaf1",.17)}
        {rect(.72,1.44,tub,bathZ,"#cfdfdc",.13)}
      </>}
      <Lounge x={seat} z={b+.93} rotation={twin ? -30 : 30}/>
      <TeaTable x={seat-.85} z={b+1.08}/>
      {planters.map(({ x, z }, i) => <g key={i} transform={`translate(${x} ${z})`}>
        {[0, 60, 120].map((angle, j) =>
          <ellipse key={j} cy="-.12" rx=".13" ry=".34" transform={`rotate(${angle})`}
            fill={j === i ? "#718755" : "#506b43"}/>)}
        <circle r=".155" fill="#936a48"/>
        <circle r=".115" fill="#566a49"/>
      </g>)}
    </>}
    {plan.items.filter(item => item.type==="bed").map(({x,z,ry},i) =>
      <g key={i} transform={`translate(${x} ${z}) rotate(${-ry*180/Math.PI})`}>
        {pair.map(s => <g key={s} transform={`translate(${s*(twin ? .745 : 1.22)} -.79)`}>
          {rect(.47,.44,0,0,"#926a48")}
          <circle r=".128" fill="#f8eac4" stroke="#be935a" strokeWidth=".028"/>
        </g>)}
      </g>)}
    {suite && <g transform={`translate(${l} ${b})`}>
      {rect(.13,2.76,4.64,1.38,"#916a46")}
      {rect(.13,2.48,4.64,5.28,"#916a46")}
      {rect(4.12,3.87,7.64,2.57,"url(#rp-rug)")}
      {rect(1.07,3.09,8.98,2.43,"url(#rp-linen)",.2)}
      <TeaTable x={7.28} z={2.43} r={.58}/>
      {pair.map(s => <g key={s}>
        <Lounge x={6.12} z={2.38+s*1.24} rotation={-90-46*s}/>
        {pair.map(k => <g key={k}>{rect(.55,.55,8.12+s*.88,6.39+k*.53,"#c5ac8b",.1)}</g>)}
      </g>)}
      {rect(1.37,2.03,8.12,6.39,"#865937",.1)}
    </g>}
  </>;
}

function WashroomDrawing({ bathtub = true }) {
  return <>
    {rect(2.95,5.4,4.225,-2.7,"url(#rp-tile)",0)}
    {rect(.641,1.596,4.514,-2.79,"url(#rp-linen)",.04)}
    {pair.map(s => <g key={s}>{rect(.6,.027,4.514,-2.79+s*.684,"#b99c73")}</g>)}
    <g filter="url(#rp-depth)">
      {bathtub ? <>
        {rect(1.848,.885,4.18,-4.49,"#fffdf8",.42)}
        {rect(1.709,.756,4.18,-4.49,"url(#rp-bowl)",.37)}
        <circle cx="4.18" cy="-4.49" r=".042" fill="#a78249"/>
        <circle cx="3.13" cy="-4.51" r=".078" fill="#a78249"/>
        {rect(.35,.05,3.29,-4.51,"#b69158")}
        {Array.from({length:7},(_,i) => <g key={i}>{rect(.046,.932,4.489+i*.051,-4.49,"#76523a")}</g>)}
        {pair.map(s => <g key={s}>{rect(.284,.136,4.65,-4.49+.079*s,"url(#rp-linen)")}</g>)}
        {rect(.395,.484,5.352,-4.398,"#966d50")}
      </> : <>
        {rect(1.72,.52,4.225,-4.73,"#96724f",.04)}
        {rect(1.79,.07,4.225,-4.39,"url(#rp-stone)",.025)}
        {rect(1.5,.04,4.225,-4.455,"#9b805f",.015)}
        {pair.map(s => <g key={s}>{rect(1.4,.035,4.225,-4.455+s*.23,"#f1e9dc",.01)}</g>)}
        {rect(.395,.484,5.352,-4.398,"#966d50")}
      </>}
      <g transform="translate(5.335 -5.016)">
        {[0,56,121,185,246,314].map(a =>
          <ellipse key={a} cy="-.108" rx=".057" ry=".151" transform={`rotate(${a})`} fill="#61704a"/>)}
      </g>
      {rect(.22,1.12,2.89,-3.12,"#836040")}
      {rect(.105,.79,3.012,-3.12,"url(#rp-linen)")}
      {rect(.677,1.96,5.327,-2.79,"url(#rp-stone)")}
      {[-3.26,-2.32].map(z => <g key={z}>
        {rect(.41,.635,5.26,z,"#fffdf8",.2)}
        {rect(.342,.561,5.26,z,"url(#rp-bowl)",.17)}
        <circle cx="5.26" cy={z} r=".028" fill="#a78249"/>
        {rect(.23,.04,5.427,z,"#b69158")}
      </g>)}
      {rect(.187,.294,5.187,-2.79,"#966d50")}
      {[5.35,5.19].map(x => <g key={x}>{[-1,0,1].map(i =>
        <circle key={i} cx={x} cy={(x>5.2?-4.398:-2.79)+.083*i} r=".032" fill={i?"#593e28":"#fffdf8"}/>)}</g>)}
      {rect(.408,.59,3.75,-.565,"#fffdf8",.2)}
      {rect(.294,.426,3.75,-.578,"url(#rp-bowl)",.14)}
      {rect(1.186,.26,3.69,-.17,"url(#rp-stone)")}
      {rect(.243,.037,3.75,-.31,"#a78249")}
    </g>
    {rect(1.199,1.548,5.026,-.861,"#b9ccc9",0)}
    <path d="M4.427 -.06V-1.632H5.626" fill="none" stroke="#769391" strokeWidth=".05"/>
    <path d="M4.427 -.62v-1" stroke="#effffe" strokeWidth=".035"/>
    {rect(.774,.063,5.03,-.197,"#6c7068")}
    {rect(.52,.044,5.313,-.85,"#9c773e")}
    <circle cx="5.06" cy="-.85" r=".179" fill="#e2d4b6" stroke="#a78249" strokeWidth=".024"/>
  </>;
}

function Wall({ edge }) {
  const { x, z, angle, type, length, entry } = edge;
  if (type === "partition") {
    const opening = Math.min(edge.opening || 1.04, length * .42);
    const door = edge.doorOffset ?? length * .24;
    const start = -length / 2, end = length / 2;
    const leftWidth = Math.max(0, door - opening / 2 - start);
    const rightWidth = Math.max(0, end - door - opening / 2);
    const leaf = door - opening * .77;
    return <g transform={`translate(${x} ${z}) rotate(${-angle*180/Math.PI})`}>
      {leftWidth > .04 && rect(leftWidth,.137,start+leftWidth/2,0,ice.cream,0)}
      {rightWidth > .04 && rect(rightWidth,.137,door+opening/2+rightWidth/2,0,ice.cream,0)}
      {rect(.04,1.8,door-opening/2,0,"#b59262",0)}
      {rect(.04,1.8,door+opening/2,0,"#b59262",0)}
      {rect(opening*.48,.09,leaf,0,"#96724f",.015)}
      {Array.from({length:5},(_,i) =>
        <g key={i}>{rect(.014,.075,leaf+(i-2)*opening*.06,0,"#c9aa7b",0)}</g>)}
    </g>;
  }
  const width = Math.min(length,1.24);
  return <g transform={`translate(${x} ${z}) rotate(${-angle*180/Math.PI})`}>
    {entry ? <>
      {pair.map(s => <g key={s}>{rect((length-width)/2,.115,s*(length+width)/4,0,ice.cream,0)}</g>)}
    </> : type === "window" ? <>
      {rect(length,.1,0,0,ice.glass,0)}
      {rect(length,.036,0,0,"#d9f0ef",0)}
      {pair.map(s => <g key={s}>{rect(.32,.16,s*(length/2-.16),0,ice.cream)}</g>)}
    </> : rect(length+.09,.115,0,0,ice.cream,.012)}
  </g>;
}

export default function RoomPlan({ plan, pins, report }) {
  const host = useRef(null), layer = useRef(null);
  const twin = plan.items.filter(a => a.type === "bed").length > 1;
  const margin = .32;
  const width = plan.width + 2 * margin, depth = plan.depth + 2 * margin;
  const outline = plan.outline.map(p => p.x + "," + p.z).join(" ");
  const door = plan.edges.find(e => e.entry);
  const bathTransform = plan.key === "washroom" ? plan.bathTransform : plan.ensuite?.bathTransform;
  const hasBathtub = plan.key === "washroom" ? plan.bathtub !== false : plan.ensuite?.bathtub !== false;
  useLayoutEffect(() => {
    if (!pins) return;
    const observer = new ResizeObserver(([{ contentRect: box }]) => {
      const scale = Math.min(box.width / width, box.height / depth);
      const points = plan.items.map(({ x, z }) => ({
        x: box.width / 2 + (x - plan.cx) * scale,
        y: box.height / 2 + (z - plan.cz) * scale,
      }));
      positionMarkers(layer.current, points, box.width, box.height);
    });
    observer.observe(host.current);
    return () => observer.disconnect();
  }, [pins, plan, width, depth]);
  return <div className="mh-plan">
    <div ref={host} className="mh-plan-art">
      <svg role="img" aria-label={plan.key === "washroom" ? "Washroom floor plan" : "Furnished room floor plan"} viewBox={[plan.left-margin,plan.back-margin,width,depth].join(" ")}>
        <defs>
          <pattern id="rp-tile" x="2.75" width=".59" height=".6" patternUnits="userSpaceOnUse">
            <rect width=".59" height=".6" fill="#e6ddcd" stroke="#b7ad9f" strokeWidth=".008"/>
          </pattern>
          <radialGradient id="rp-bowl" cx=".59" cy=".68" r=".69">
            <stop stopColor="#fbf8ef"/><stop offset="1" stopColor="#b6b1a3"/>
          </radialGradient>
          <linearGradient id="rp-linen" x2="0" y2="1">
            <stop stopColor="#d8cbb8"/><stop offset=".26" stopColor="#fffaf0"/>
            <stop offset=".76" stopColor="#f5eddd"/><stop offset="1" stopColor="#bfac92"/>
          </linearGradient>
          <linearGradient id="rp-stone" x2="1" y2=".25">
            <stop stopColor="#9b846e"/><stop offset=".5" stopColor="#e7d9bf"/><stop offset="1" stopColor="#b1997c"/>
          </linearGradient>
          <pattern id="rp-oak" width="1.8" height=".48" patternUnits="userSpaceOnUse">
            <rect width="1.8" height=".48" fill={ice.floor}/>
            <path d="M0 .08h1.8M0 .398h1.8" stroke={ice.limestone} strokeWidth=".146"/>
            <path d="M0 .16h1.8M0 .32h1.8M0 0h1.8M.37 0v.16M1.21 .16v.16M.84 .32v.16" stroke={ice.trim} strokeWidth=".008"/>
          </pattern>
          <pattern id="rp-rug" width=".06" height=".06" patternUnits="userSpaceOnUse">
            <rect width=".06" height=".06" fill="#dfd1b9"/>
            <path d="M0 0L.06 .06M0 .06L.06 0" stroke="#cbbba0" strokeWidth=".008"/>
          </pattern>
          <clipPath id="rp-room"><polygon points={outline}/></clipPath>
          <filter id="rp-depth" x="-20%" y="-20%" width="140%" height="150%" primitiveUnits="userSpaceOnUse">
            <feDropShadow dx=".04" dy=".065" stdDeviation=".06" floodColor="#321e0a" floodOpacity=".45" />
          </filter>
        </defs>
        <polygon points={outline} fill="#7c6043" stroke="#917453" strokeWidth=".14" transform="translate(0 .074)" />
        <g clipPath="url(#rp-room)">
          <polygon points={outline} fill="url(#rp-oak)"/>
          <polygon points={outline} stroke="#6d4b28" strokeOpacity=".14" strokeWidth=".37" fill="none"/>
          <Details plan={plan}/>
          {bathTransform ? (
            <g transform={`translate(${bathTransform.position[0]} ${bathTransform.position[2]}) scale(${bathTransform.scale[0]} ${bathTransform.scale[2]})`}>
              <WashroomDrawing bathtub={hasBathtub}/>
            </g>
          ) : (plan.ensuite || plan.key === "washroom") &&
            <WashroomDrawing bathtub={hasBathtub}/>}
          <g filter="url(#rp-depth)">
            {plan.items.map((item,i) => item.type === "washroom unit" && (plan.ensuite || item.fixture) ? null :
              <Fixture item={item} key={i} twin={twin} fitted={!!plan.key}/>)}
          </g>
          {door && <g transform={`scale(${Math.min(1,door.length/1.24)})`}>
            <path d="M-.62 0v-1.24" stroke="#744e32" strokeWidth=".06"/>
            <path d="M-.62 -1.24A1.24 1.24 0 0 1 .62 0" fill="none" stroke="#704c34" strokeDasharray=".05 .04" strokeWidth=".014"/>
          </g>}
        </g>
        {plan.edges.map((e,i) => <Wall key={i} edge={e}/>)}
        <g fill="#f5e0bc" textAnchor="middle" fontSize={Math.max(width,depth) * .022} fontFamily="Manrope Variable, sans-serif">
          <text x={plan.cx} y={plan.back - .22}>{plan.width.toFixed(2)} m</text>
          <text transform={`translate(${plan.left - .16} ${plan.cz}) rotate(-90)`}>{plan.depth.toFixed(2)} m</text>
        </g>
      </svg>
      {pins && <RoomMarkers layer={layer} items={plan.items} report={report}/>}
    </div>
  </div>;
}
