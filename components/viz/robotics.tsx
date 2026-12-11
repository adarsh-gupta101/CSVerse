"use client";
/**
 * Interactive robotics visualisers: PID tuning, 2-link arm FK/IK, differential drive + odometry drift,
 * 1D Kalman filter, particle-filter localisation, grid path planning and pure-pursuit path following.
 * All simulations are deterministic (seeded RNG) so a lesson's text can refer to what the reader sees.
 */
import { useMemo, useRef, useState, type ReactNode } from "react";
import clsx from "clsx";
import { VizShell, useStepper } from "./shell";

/* ───────────── shared helpers ───────────── */
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function gauss(r: () => number) {
  const u = Math.max(1e-9, r()), v = r();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const wrapAngle = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
const deg = (r: number) => (r * 180) / Math.PI;
const rad = (d: number) => (d * Math.PI) / 180;

function Panel({
  title,
  toolbar,
  children,
  message,
  legend,
  controls,
}: {
  title: string;
  toolbar?: ReactNode;
  children: ReactNode;
  message?: ReactNode;
  legend?: { label: string; tone: string }[];
  controls?: ReactNode;
}) {
  return (
    <div className="viz not-prose">
      <div className="viz-head">
        <span className="viz-badge">Interactive</span>
        <span className="viz-title">{title}</span>
        <div className="viz-toolbar">{toolbar}</div>
      </div>
      <div className="viz-stage">{children}</div>
      {legend && (
        <div className="viz-legend">
          {legend.map((l) => (
            <span key={l.label} className={`tone-${l.tone}`}>
              <i className="viz-swatch" />
              {l.label}
            </span>
          ))}
        </div>
      )}
      {message && (
        <div className="viz-message" aria-live="polite">
          {message}
        </div>
      )}
      {controls && <div className="rviz-sliders">{controls}</div>}
    </div>
  );
}

function Slider({
  label,
  value,
  min,
  max,
  step = 0.1,
  onChange,
  fmt = (v: number) => v.toFixed(1),
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
  fmt?: (v: number) => string;
}) {
  return (
    <label className="rviz-slider">
      <span>{label}</span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
      <b>{fmt(value)}</b>
    </label>
  );
}

/** World→screen mapping for a square-ish world view with y pointing up. */
function fitView(pts: [number, number][], w: number, h: number, pad = 0.5, minHalf = 1) {
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (const [x, y] of pts) {
    x0 = Math.min(x0, x); x1 = Math.max(x1, x);
    y0 = Math.min(y0, y); y1 = Math.max(y1, y);
  }
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const hx = Math.max(minHalf, (x1 - x0) / 2 + pad), hy = Math.max(minHalf, (y1 - y0) / 2 + pad);
  const s = Math.min(w / (2 * hx), h / (2 * hy));
  return { s, X: (x: number) => w / 2 + (x - cx) * s, Y: (y: number) => h / 2 - (y - cy) * s };
}

const poly = (pts: [number, number][], X: (x: number) => number, Y: (y: number) => number) =>
  pts.map(([x, y], i) => `${i ? "L" : "M"}${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join(" ");

/* ═════════════════════════ PID controller tuner ═════════════════════════ */
type PidRun = { t: number[]; y: number[]; u: number[]; overshoot: number; rise: number | null; settle: number | null; finalErr: number };

function simulatePid(kp: number, ki: number, kd: number, disturb: boolean, noise: boolean): PidRun {
  // Plant: a 1 kg cart with viscous friction b = 1 N·s/m. Control input u is a force (N), saturated at ±10 N.
  const dt = 0.01, T = 10, n = Math.round(T / dt), umax = 10;
  const r = rng(7);
  let x = 0, v = 0, I = 0, yPrev = 0;
  const t: number[] = [], y: number[] = [], u: number[] = [];
  for (let k = 0; k <= n; k++) {
    const time = k * dt;
    const meas = x + (noise ? 0.004 * gauss(r) : 0);
    const e = 1 - meas;
    const d = k === 0 ? 0 : -(meas - yPrev) / dt; // derivative on measurement: no "derivative kick"
    yPrev = meas;
    const raw = kp * e + ki * I + kd * d;
    const uc = clamp(raw, -umax, umax);
    if (uc === raw || Math.sign(e) !== Math.sign(raw)) I += e * dt; // anti-windup: conditional integration
    const force = uc + (disturb && time >= 5 ? -2 : 0);
    const a = force - 1 * v;
    v += a * dt;
    x += v * dt;
    t.push(time); y.push(x); u.push(uc);
  }
  const win = disturb ? Math.round(5 / dt) : n;
  let peak = -Infinity, rise: number | null = null, settle: number | null = 0;
  for (let k = 0; k <= win; k++) {
    peak = Math.max(peak, y[k]);
    if (rise === null && y[k] >= 0.9) rise = t[k];
    if (Math.abs(y[k] - 1) > 0.02) settle = t[k];
  }
  if (settle !== null && settle >= t[win] - 0.02) settle = null;
  return { t, y, u, overshoot: Math.max(0, peak - 1) * 100, rise, settle, finalErr: Math.abs(1 - y[n]) };
}

const PID_PRESETS: Record<string, [number, number, number]> = {
  "P only": [4, 0, 0],
  PD: [4, 0, 2.5],
  PID: [6, 3, 3],
  "Too aggressive": [20, 10, 0.4],
};

export function PidViz() {
  const [kp, setKp] = useState(4);
  const [ki, setKi] = useState(0);
  const [kd, setKd] = useState(0);
  const [disturb, setDisturb] = useState(false);
  const [noise, setNoise] = useState(false);
  const run = useMemo(() => simulatePid(kp, ki, kd, disturb, noise), [kp, ki, kd, disturb, noise]);

  const W = 640, H = 230, UH = 90, L = 40, R = 12, T = 12;
  const yMin = Math.min(-0.1, ...run.y), yMax = clamp(Math.max(1.4, ...run.y), 1.4, 3);
  const X = (t: number) => L + (t / 10) * (W - L - R);
  const Y = (v: number) => T + (1 - (clamp(v, yMin, yMax) - yMin) / (yMax - yMin)) * (H - T - 24);
  const UY = (v: number) => H + 8 + (1 - (v + 10) / 20) * (UH - 16);
  const path = (vals: number[], f: (v: number) => number) =>
    vals.map((v, i) => (i % 2 && i !== vals.length - 1 ? "" : `${i ? "L" : "M"}${X(run.t[i]).toFixed(1)},${f(v).toFixed(1)}`)).join(" ");

  const f2 = (v: number) => v.toFixed(2);
  return (
    <Panel
      title="Tune a PID controller: move a cart to position 1.0 m"
      toolbar={
        <>
          {Object.entries(PID_PRESETS).map(([name, [p, i, d]]) => (
            <button key={name} type="button" className="viz-pill" onClick={() => { setKp(p); setKi(i); setKd(d); }}>
              {name}
            </button>
          ))}
        </>
      }
      legend={[{ label: "position y(t)", tone: "blue" }, { label: "setpoint", tone: "green" }, { label: "motor command u(t)", tone: "violet" }]}
      message={
        <>
          Overshoot <b>{run.overshoot.toFixed(0)}%</b> · rise time (to 90%) <b>{run.rise === null ? "never" : run.rise.toFixed(2) + " s"}</b> · settling (±2%){" "}
          <b>{run.settle === null ? "not settled" : run.settle.toFixed(2) + " s"}</b> · error at t = 10 s <b>{run.finalErr.toFixed(3)} m</b>.{" "}
          {disturb && ki === 0 && kp > 0 && run.finalErr > 0.05 && <>The push at t = 5 s leaves a steady error of about 2 / K<sub>p</sub> = {(2 / kp).toFixed(2)} m: only an integral term removes it. </>}
          {kd === 0 && run.overshoot > 25 && <>Lots of overshoot: add K<sub>d</sub> to brake as the cart approaches. </>}
          {noise && kd > 1.5 && <>See the jittery command: the derivative amplifies sensor noise. </>}
        </>
      }
      controls={
        <>
          <Slider label="Kp" value={kp} min={0} max={25} step={0.5} onChange={setKp} />
          <Slider label="Ki" value={ki} min={0} max={10} step={0.25} onChange={setKi} fmt={f2} />
          <Slider label="Kd" value={kd} min={0} max={8} step={0.1} onChange={setKd} />
          <label className="viz-inline"><input type="checkbox" checked={disturb} onChange={(e) => setDisturb(e.target.checked)} /> push the cart at t = 5 s</label>
          <label className="viz-inline"><input type="checkbox" checked={noise} onChange={(e) => setNoise(e.target.checked)} /> noisy sensor</label>
        </>
      }
    >
      <svg viewBox={`0 0 ${W} ${H + UH}`} width="100%" style={{ maxWidth: W }} className="diagram-svg" role="img" aria-label="Step response plot">
        {[0, 2, 4, 6, 8, 10].map((s) => (
          <g key={s}>
            <line x1={X(s)} x2={X(s)} y1={T} y2={H + UH - 8} className="rviz-grid" />
            <text x={X(s)} y={H - 8} textAnchor="middle" className="d-small d-muted">{s}s</text>
          </g>
        ))}
        {[0, 0.5, 1, 1.5, 2, 2.5].filter((v) => v >= yMin && v <= yMax).map((v) => (
          <text key={v} x={L - 6} y={Y(v) + 4} textAnchor="end" className="d-small d-muted">{v}</text>
        ))}
        <line x1={L} x2={W - R} y1={Y(0)} y2={Y(0)} className="d-edge" />
        <g className="tone-green"><line x1={L} x2={W - R} y1={Y(1)} y2={Y(1)} className="d-edge-accent d-dashed" /></g>
        {disturb && <text x={X(5) + 4} y={T + 12} className="d-small d-muted">push −2 N</text>}
        <g className="tone-blue"><path d={path(run.y, Y)} className="d-edge-accent" style={{ strokeWidth: 2.4 }} /></g>
        <text x={L} y={H + 4} className="d-small d-muted">motor command (±10 N limit)</text>
        <line x1={L} x2={W - R} y1={UY(0)} y2={UY(0)} className="rviz-grid" />
        <g className="tone-violet"><path d={path(run.u, UY)} className="d-edge-accent" style={{ strokeWidth: 1.4 }} /></g>
      </svg>
    </Panel>
  );
}

/* ═════════════════════════ 2-link arm: forward + inverse kinematics ═════════════════════════ */
const L1 = 1.0, L2 = 0.7;

export function ArmViz() {
  const [t1, setT1] = useState(40);
  const [t2, setT2] = useState(50);
  const [mode, setMode] = useState<"fk" | "ik">("fk");
  const [elbowUp, setElbowUp] = useState(true);
  const [target, setTarget] = useState<[number, number] | null>(null);
  const [reach, setReach] = useState(true);
  const svg = useRef<SVGSVGElement>(null);

  const W = 460, S = 120, O = W / 2;
  const X = (x: number) => O + x * S, Y = (y: number) => O - y * S;
  const a1 = rad(t1), a2 = rad(t2);
  const ex = L1 * Math.cos(a1), ey = L1 * Math.sin(a1);
  const px = ex + L2 * Math.cos(a1 + a2), py = ey + L2 * Math.sin(a1 + a2);

  function solve(x: number, y: number, up: boolean) {
    let d = Math.hypot(x, y);
    const ok = d <= L1 + L2 && d >= Math.abs(L1 - L2);
    const dd = clamp(d, Math.abs(L1 - L2) + 1e-6, L1 + L2 - 1e-6);
    if (d < 1e-9) { x = dd; y = 0; d = dd; }
    const tx = (x / d) * dd, ty = (y / d) * dd;
    const c2 = (tx * tx + ty * ty - L1 * L1 - L2 * L2) / (2 * L1 * L2);
    const q2 = (up ? 1 : -1) * Math.acos(clamp(c2, -1, 1));
    const q1 = Math.atan2(ty, tx) - Math.atan2(L2 * Math.sin(q2), L1 + L2 * Math.cos(q2));
    setT1(Math.round(deg(wrapAngle(q1))));
    setT2(Math.round(deg(q2)));
    setReach(ok);
  }

  function click(e: React.MouseEvent<SVGSVGElement>) {
    if (mode !== "ik" || !svg.current) return;
    const pt = svg.current.createSVGPoint();
    pt.x = e.clientX; pt.y = e.clientY;
    const m = svg.current.getScreenCTM();
    if (!m) return;
    const p = pt.matrixTransform(m.inverse());
    const x = (p.x - O) / S, y = (O - p.y) / S;
    setTarget([x, y]);
    solve(x, y, elbowUp);
  }

  return (
    <Panel
      title="Two-link robot arm"
      toolbar={
        <>
          <select className="viz-select" value={mode} onChange={(e) => setMode(e.target.value as "fk" | "ik")} aria-label="Mode">
            <option value="fk">Forward kinematics: move the joints</option>
            <option value="ik">Inverse kinematics: click a target</option>
          </select>
          {mode === "ik" && (
            <label className="viz-inline">
              <input type="checkbox" checked={elbowUp} onChange={(e) => { setElbowUp(e.target.checked); if (target) solve(target[0], target[1], e.target.checked); }} /> elbow up
            </label>
          )}
        </>
      }
      legend={[{ label: "link 1 (1.0 m)", tone: "blue" }, { label: "link 2 (0.7 m)", tone: "violet" }, { label: "reachable workspace", tone: "green" }, { label: "target", tone: "rose" }]}
      message={
        <>
          θ₁ = <b>{t1}°</b>, θ₂ = <b>{t2}°</b> → gripper at <b>x = {px.toFixed(2)} m, y = {py.toFixed(2)} m</b>.{" "}
          {mode === "fk" ? (
            <>Forward kinematics: x = L₁cos θ₁ + L₂cos(θ₁+θ₂), y = L₁sin θ₁ + L₂sin(θ₁+θ₂). Switch to IK mode and click anywhere.</>
          ) : !target ? (
            <>Click inside the green ring to place a target.</>
          ) : reach ? (
            <>Solved with the law of cosines. Toggle "elbow up" to see the <b>second solution</b> for the same point.</>
          ) : (
            <><b>Out of reach!</b> The arm stretches as close as it can. Points outside {Math.abs(L1 - L2).toFixed(1)} m ≤ r ≤ {(L1 + L2).toFixed(1)} m have no solution.</>
          )}
          {Math.abs(Math.sin(a2)) < 0.05 && <> Near θ₂ = 0° or 180° the arm is at a <b>singularity</b>: it cannot move the gripper along the arm's line.</>}
        </>
      }
      controls={
        <>
          <Slider label="θ₁ shoulder" value={t1} min={-180} max={180} step={1} onChange={(v) => { setT1(v); setTarget(null); }} fmt={(v) => `${v}°`} />
          <Slider label="θ₂ elbow" value={t2} min={-180} max={180} step={1} onChange={(v) => { setT2(v); setTarget(null); }} fmt={(v) => `${v}°`} />
        </>
      }
    >
      <svg ref={svg} viewBox={`0 0 ${W} ${W}`} width="100%" style={{ maxWidth: W, cursor: mode === "ik" ? "crosshair" : "default" }} className="diagram-svg" onClick={click} role="img" aria-label="Two-link arm">
        {[-1.5, -1, -0.5, 0, 0.5, 1, 1.5].map((g) => (
          <g key={g}>
            <line x1={X(g)} x2={X(g)} y1={0} y2={W} className="rviz-grid" />
            <line y1={Y(g)} y2={Y(g)} x1={0} x2={W} className="rviz-grid" />
          </g>
        ))}
        <g className="tone-green">
          <circle cx={O} cy={O} r={(L1 + L2) * S} className="rviz-ws" />
          <circle cx={O} cy={O} r={Math.abs(L1 - L2) * S} className="rviz-ws-hole" />
        </g>
        <line x1={0} x2={W} y1={O} y2={O} className="d-edge" />
        <line y1={0} y2={W} x1={O} x2={O} className="d-edge" />
        <text x={W - 8} y={O - 6} textAnchor="end" className="d-small d-muted">x</text>
        <text x={O + 6} y={14} className="d-small d-muted">y</text>
        {target && (
          <g className="tone-rose">
            <circle cx={X(target[0])} cy={Y(target[1])} r={9} className="d-edge-accent" />
            <line x1={X(target[0]) - 13} x2={X(target[0]) + 13} y1={Y(target[1])} y2={Y(target[1])} className="d-edge-accent" />
            <line y1={Y(target[1]) - 13} y2={Y(target[1]) + 13} x1={X(target[0])} x2={X(target[0])} className="d-edge-accent" />
          </g>
        )}
        <g className="tone-blue"><line x1={X(0)} y1={Y(0)} x2={X(ex)} y2={Y(ey)} className="rviz-link" /></g>
        <g className="tone-violet"><line x1={X(ex)} y1={Y(ey)} x2={X(px)} y2={Y(py)} className="rviz-link" /></g>
        <rect x={O - 18} y={O - 4} width={36} height={18} rx={4} className="d-box" />
        <circle cx={X(0)} cy={Y(0)} r={8} className="rviz-joint" />
        <circle cx={X(ex)} cy={Y(ey)} r={7} className="rviz-joint" />
        <g className="tone-amber">
          <circle cx={X(px)} cy={Y(py)} r={6} className="d-box" />
        </g>
        <text x={X(0) + 12} y={Y(0) + 26} className="d-small d-muted">base (0, 0)</text>
      </svg>
    </Panel>
  );
}

/* ═════════════════════════ Differential drive + odometry drift ═════════════════════════ */
const WHEELBASE = 0.4;

function driveSim(vl: number, vr: number, slip: number) {
  const dt = 0.02, T = 6;
  let ox = 0, oy = 0, oth = Math.PI / 2; // odometry (what the robot believes)
  let ax = 0, ay = 0, ath = Math.PI / 2; // actual
  const odo: [number, number][] = [[0, 0]], act: [number, number][] = [[0, 0]];
  const ghosts: [number, number, number][] = [];
  for (let k = 1; k <= T / dt; k++) {
    const v = (vr + vl) / 2, w = (vr - vl) / WHEELBASE;
    ox += v * Math.cos(oth) * dt; oy += v * Math.sin(oth) * dt; oth += w * dt;
    const vrA = vr * (1 - slip);
    const va = (vrA + vl) / 2, wa = (vrA - vl) / WHEELBASE;
    ax += va * Math.cos(ath) * dt; ay += va * Math.sin(ath) * dt; ath += wa * dt;
    odo.push([ox, oy]); act.push([ax, ay]);
    if (k % 50 === 0) ghosts.push([ax, ay, ath]);
  }
  return { odo, act, ghosts, final: [ax, ay, ath] as [number, number, number], odoFinal: [ox, oy, oth] as [number, number, number] };
}

function RobotShape({ x, y, th, X, Y, s, ghost }: { x: number; y: number; th: number; X: (v: number) => number; Y: (v: number) => number; s: number; ghost?: boolean }) {
  const len = 0.36 * s, wid = 0.3 * s;
  return (
    <g transform={`translate(${X(x)},${Y(y)}) rotate(${-deg(th)})`} className={clsx("tone-blue", ghost && "rviz-ghost")}>
      <rect x={-len / 2} y={-wid / 2} width={len} height={wid} rx={4} className="d-box" />
      <rect x={-len * 0.25} y={-wid / 2 - 4} width={len * 0.5} height={5} rx={2} className="rviz-wheel" />
      <rect x={-len * 0.25} y={wid / 2 - 1} width={len * 0.5} height={5} rx={2} className="rviz-wheel" />
      <path d={`M${len / 2 - 2},0 L${len * 0.05},${-wid * 0.28} L${len * 0.05},${wid * 0.28} z`} className="rviz-heading" />
    </g>
  );
}

export function DiffDriveViz() {
  const [vl, setVl] = useState(0.4);
  const [vr, setVr] = useState(0.6);
  const [slip, setSlip] = useState(0);
  const sim = useMemo(() => driveSim(vl, vr, slip / 100), [vl, vr, slip]);
  const W = 560, H = 380;
  const view = fitView([...sim.act, ...sim.odo, [0, 0]], W, H, 0.6, 1);
  const { X, Y, s } = view;
  const v = (vr + vl) / 2, w = (vr - vl) / WHEELBASE;
  const R = Math.abs(w) < 1e-6 ? Infinity : v / w;
  const drift = Math.hypot(sim.final[0] - sim.odoFinal[0], sim.final[1] - sim.odoFinal[1]);
  const f2 = (x: number) => x.toFixed(2);
  return (
    <Panel
      title="Drive a differential-drive robot for 6 seconds"
      toolbar={
        <>
          <button type="button" className="viz-pill" onClick={() => { setVl(0.5); setVr(0.5); }}>Straight</button>
          <button type="button" className="viz-pill" onClick={() => { setVl(0.3); setVr(0.6); }}>Arc left</button>
          <button type="button" className="viz-pill" onClick={() => { setVl(-0.3); setVr(0.3); }}>Spin</button>
        </>
      }
      legend={slip > 0 ? [{ label: "where odometry thinks it went", tone: "violet" }, { label: "where it really went", tone: "blue" }] : [{ label: "path (snapshots every 1 s)", tone: "blue" }]}
      message={
        <>
          v = (v<sub>R</sub> + v<sub>L</sub>)/2 = <b>{f2(v)} m/s</b> · ω = (v<sub>R</sub> − v<sub>L</sub>)/L = <b>{f2(w)} rad/s</b> ·{" "}
          turning radius <b>{R === Infinity ? "∞ (straight)" : Math.abs(R) < 0.005 ? "0 (spins on the spot)" : f2(Math.abs(R)) + " m"}</b>.{" "}
          {slip > 0 ? (
            <>With {slip}% slip on the right wheel, the encoders lie: after 6 s the robot is <b>{f2(drift)} m</b> from where odometry says it is, and the error keeps growing.</>
          ) : (
            <>Add wheel slip to see why odometry alone drifts.</>
          )}
        </>
      }
      controls={
        <>
          <Slider label="left wheel" value={vl} min={-1} max={1} step={0.05} onChange={setVl} fmt={(x) => `${x.toFixed(2)} m/s`} />
          <Slider label="right wheel" value={vr} min={-1} max={1} step={0.05} onChange={setVr} fmt={(x) => `${x.toFixed(2)} m/s`} />
          <Slider label="right-wheel slip" value={slip} min={0} max={25} step={1} onChange={setSlip} fmt={(x) => `${x}%`} />
        </>
      }
    >
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth: W }} className="diagram-svg" role="img" aria-label="Robot path">
        <rect x={0} y={0} width={W} height={H} className="rviz-floor" />
        {Array.from({ length: 41 }, (_, i) => i - 20).map((g) => (
          <g key={g}>
            <line x1={X(g)} x2={X(g)} y1={0} y2={H} className="rviz-grid" />
            <line y1={Y(g)} y2={Y(g)} x1={0} x2={W} className="rviz-grid" />
          </g>
        ))}
        {slip > 0 && <g className="tone-violet"><path d={poly(sim.odo, X, Y)} className="d-edge-accent d-dashed" /></g>}
        <g className="tone-blue"><path d={poly(sim.act, X, Y)} className="d-edge-accent" style={{ strokeWidth: 2.4 }} /></g>
        <RobotShape x={0} y={0} th={Math.PI / 2} X={X} Y={Y} s={s} ghost />
        {sim.ghosts.slice(0, -1).map(([x, y, th], i) => <RobotShape key={i} x={x} y={y} th={th} X={X} Y={Y} s={s} ghost />)}
        <RobotShape x={sim.final[0]} y={sim.final[1]} th={sim.final[2]} X={X} Y={Y} s={s} />
        <text x={X(0) + 10} y={Y(0) + 26} className="d-small d-muted">start</text>
        <text x={8} y={H - 8} className="d-small d-muted">grid = 1 m</text>
      </svg>
    </Panel>
  );
}

/* ═════════════════════════ 1D Kalman filter ═════════════════════════ */
type KFrame = { kind: "init" | "predict" | "update"; step: number; prior?: [number, number]; pred?: [number, number]; meas?: [number, number]; post?: [number, number]; truth: number; K?: number };

function kalmanFrames(R: number): KFrame[] {
  const Q = 0.4, truth = [0, 1.1, 2.0, 3.2, 3.9, 5.1], z = [0, 1.6, 1.5, 3.7, 3.5, 5.6];
  let x = 0, P = 1;
  const frames: KFrame[] = [{ kind: "init", step: 0, post: [x, P], truth: 0 }];
  for (let k = 1; k < truth.length; k++) {
    const prior: [number, number] = [x, P];
    const xp = x + 1, Pp = P + Q;
    frames.push({ kind: "predict", step: k, prior, pred: [xp, Pp], truth: truth[k] });
    const K = Pp / (Pp + R);
    x = xp + K * (z[k] - xp);
    P = (1 - K) * Pp;
    frames.push({ kind: "update", step: k, pred: [xp, Pp], meas: [z[k], R], post: [x, P], truth: truth[k], K });
  }
  return frames;
}

export function KalmanViz() {
  const [R, setR] = useState(0.5);
  const frames = useMemo(() => kalmanFrames(R), [R]);
  const st = useStepper(frames, 1300);
  const f = st.step;
  const W = 640, H = 230, x0 = -2, x1 = 8;
  const X = (x: number) => 20 + ((x - x0) / (x1 - x0)) * (W - 40);
  const pdf = (x: number, m: number, v: number) => Math.exp(-((x - m) ** 2) / (2 * v)) / Math.sqrt(2 * Math.PI * v);
  const curves: { g: [number, number]; tone: string; dashed?: boolean; label: string }[] = [];
  if (f.kind === "init") curves.push({ g: f.post!, tone: "green", label: "belief" });
  if (f.kind === "predict") curves.push({ g: f.prior!, tone: "slate", dashed: true, label: "last belief" }, { g: f.pred!, tone: "violet", label: "prediction" });
  if (f.kind === "update") curves.push({ g: f.pred!, tone: "violet", dashed: true, label: "prediction" }, { g: f.meas!, tone: "amber", label: "measurement" }, { g: f.post!, tone: "green", label: "new belief" });
  const peak = Math.max(...curves.map((c) => pdf(c.g[0], c.g[0], c.g[1])));
  const Y = (p: number) => H - 30 - (p / peak) * (H - 60);
  const curvePath = (m: number, v: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 200; i++) {
      const x = x0 + ((x1 - x0) * i) / 200;
      pts.push(`${i ? "L" : "M"}${X(x).toFixed(1)},${Y(pdf(x, m, v)).toFixed(1)}`);
    }
    return pts.join(" ");
  };
  const n = (v: number) => v.toFixed(2);
  return (
    <VizShell
      title="Kalman filter: a robot driving down a corridor"
      stepper={st}
      toolbar={
        <select className="viz-select" value={R} onChange={(e) => setR(Number(e.target.value))} aria-label="Sensor noise">
          <option value={0.1}>precise sensor (R = 0.1)</option>
          <option value={0.5}>normal sensor (R = 0.5)</option>
          <option value={3}>very noisy sensor (R = 3)</option>
        </select>
      }
      legend={[{ label: "prediction", tone: "violet" }, { label: "measurement", tone: "amber" }, { label: "belief", tone: "green" }, { label: "true position", tone: "rose" }]}
      message={
        f.kind === "init" ? (
          <>Start: the robot thinks it is at <b>x = 0</b> with variance <b>P = 1</b>. Each step it drives forward 1 m (motion noise Q = 0.4) and then measures its position with a range sensor.</>
        ) : f.kind === "predict" ? (
          <>Step {f.step}, <b>predict</b>: x⁻ = x + 1 = <b>{n(f.pred![0])}</b>, P⁻ = P + Q = <b>{n(f.pred![1])}</b>. Moving without looking always <b>widens</b> the belief.</>
        ) : (
          <>Step {f.step}, <b>update</b>: the sensor reads z = <b>{n(f.meas![0])}</b>. Kalman gain K = P⁻/(P⁻+R) = <b>{n(f.K!)}</b>, so the new estimate x = x⁻ + K(z − x⁻) = <b>{n(f.post![0])}</b> with P = (1−K)P⁻ = <b>{n(f.post![1])}</b>. {f.K! > 0.7 ? "High gain: trust the sensor." : f.K! < 0.3 ? "Low gain: trust the prediction." : "The answer lands between the two, nearer the more certain one."}</>
        )
      }
    >
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth: W }} className="diagram-svg" role="img" aria-label="Gaussian beliefs">
        <line x1={20} x2={W - 20} y1={H - 30} y2={H - 30} className="d-edge" />
        {Array.from({ length: 11 }, (_, i) => i - 2).map((v) => (
          <g key={v}>
            <line x1={X(v)} x2={X(v)} y1={H - 30} y2={H - 25} className="d-edge" />
            <text x={X(v)} y={H - 12} textAnchor="middle" className="d-small d-muted">{v} m</text>
          </g>
        ))}
        {curves.map((c) => (
          <g key={c.label} className={`tone-${c.tone}`}>
            <path d={curvePath(c.g[0], c.g[1])} className={clsx("d-edge-accent", c.dashed && "d-dashed")} style={{ strokeWidth: c.dashed ? 1.6 : 2.6 }} />
            <line x1={X(c.g[0])} x2={X(c.g[0])} y1={Y(pdf(c.g[0], c.g[0], c.g[1]))} y2={H - 30} className="d-edge-accent d-dashed" style={{ strokeWidth: 1 }} />
          </g>
        ))}
        <g className="tone-rose">
          <path d={`M${X(f.truth)},${H - 32} l-7,-12 h14 z`} className="d-box" />
          <text x={X(f.truth)} y={H - 50} textAnchor="middle" className="d-small d-tone-text d-bold">true</text>
        </g>
      </svg>
    </VizShell>
  );
}

/* ═════════════════════════ Particle filter (Monte Carlo localisation) ═════════════════════════ */
const DOORS = [2.0, 3.0, 6.0];
const DOOR_HALF = 0.4;
const doorAt = (x: number) => DOORS.some((d) => Math.abs(x - d) < DOOR_HALF);
type PFrame = { kind: "init" | "sense" | "resample" | "move"; p: number[]; w: number[]; truth: number; z?: boolean; it: number };

function particleFrames(): PFrame[] {
  const r = rng(11), N = 160;
  let p = Array.from({ length: N }, () => r() * 10);
  let w = p.map(() => 1 / N);
  let truth = 0.6;
  const frames: PFrame[] = [{ kind: "init", p: [...p], w: [...w], truth, it: 0 }];
  for (let it = 1; it <= 14; it++) {
    const z = doorAt(truth);
    // off the map is (almost) impossible; otherwise: does the map agree with what the robot saw?
    w = p.map((x) => (x < 0 || x > 10 ? 0.001 : doorAt(x) === z ? 0.85 : 0.06));
    const sum = w.reduce((a, b) => a + b, 0);
    w = w.map((x) => x / sum);
    frames.push({ kind: "sense", p: [...p], w: [...w], truth, z, it });
    // low-variance (systematic) resampling
    const out: number[] = [];
    let c = w[0], i = 0;
    const r0 = r() / N;
    for (let m = 0; m < N; m++) {
      const U = r0 + m / N;
      while (U > c && i < N - 1) { i++; c += w[i]; }
      out.push(p[i]);
    }
    p = out;
    w = p.map(() => 1 / N);
    frames.push({ kind: "resample", p: [...p], w: [...w], truth, z, it });
    truth += 0.5;
    p = p.map((x) => x + 0.5 + 0.09 * gauss(r));
    frames.push({ kind: "move", p: [...p], w: [...w], truth, it });
  }
  return frames;
}

export function ParticleFilterViz() {
  const frames = useMemo(() => particleFrames(), []);
  const jitter = useMemo(() => { const r = rng(5); return Array.from({ length: 160 }, () => r()); }, []);
  const st = useStepper(frames, 900);
  const f = st.step;
  const W = 660, H = 250, X = (x: number) => 20 + (x / 10) * (W - 40);
  const bins = Array(25).fill(0);
  f.p.forEach((x, i) => { if (x >= 0 && x < 10) bins[Math.floor((x / 10) * 25)] += f.w[i]; });
  const bmax = Math.max(...bins, 0.05);
  const mean = f.p.reduce((a, x, i) => a + x * f.w[i], 0);
  const sd = Math.sqrt(f.p.reduce((a, x, i) => a + (x - mean) ** 2 * f.w[i], 0));
  const N = f.p.length;
  return (
    <VizShell
      title="Particle filter: where in the corridor am I?"
      stepper={st}
      legend={[{ label: "door", tone: "amber" }, { label: "particle (guess)", tone: "blue" }, { label: "true robot", tone: "rose" }, { label: "belief histogram", tone: "violet" }]}
      message={
        f.kind === "init" ? (
          <>The robot knows the map (doors at 2.0, 3.0 and 6.0 m) but not where it is. 160 particles are spread <b>uniformly</b>: every position is equally likely.</>
        ) : f.kind === "sense" ? (
          <>Round {f.it}, <b>sense</b>: the robot sees {f.z ? <b>a door</b> : <b>a wall</b>}. Particles where the map agrees get high weight (big dots); others get low weight.</>
        ) : f.kind === "resample" ? (
          <>Round {f.it}, <b>resample</b>: draw 160 new particles in proportion to weight. Likely guesses are copied; unlikely ones die out.</>
        ) : (
          <>Round {f.it}, <b>move</b>: the robot drives 0.5 m, and every particle moves 0.5 m <b>plus a little random noise</b>, because motion is uncertain.</>
        )
      }
    >
      <div className="viz-meta">
        <span>estimate <b>{mean.toFixed(2)} m</b></span>
        <span>spread (σ) <b>{sd.toFixed(2)} m</b></span>
        <span>true position <b>{f.truth.toFixed(2)} m</b></span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth: W }} className="diagram-svg" role="img" aria-label="Corridor with particles">
        <rect x={20} y={20} width={W - 40} height={40} rx={6} className="d-box tone-slate" />
        {DOORS.map((d) => (
          <g key={d} className="tone-amber">
            <rect x={X(d - DOOR_HALF)} y={20} width={X(2 * DOOR_HALF) - X(0)} height={40} rx={4} className="d-box" />
            <text x={X(d)} y={44} textAnchor="middle" className="d-small d-tone-text d-bold">door</text>
          </g>
        ))}
        <g className="tone-rose">
          <rect x={X(f.truth) - 10} y={66} width={20} height={14} rx={4} className="d-box" />
          <text x={X(f.truth)} y={94} textAnchor="middle" className="d-small d-tone-text d-bold">robot</text>
        </g>
        <g className="tone-blue">
          {f.p.map((x, i) => (x < 0 || x > 10 ? null : (
            <circle key={i} cx={X(x)} cy={104 + jitter[i] * 40} r={1.4 + 2.2 * Math.sqrt(f.w[i] * N)} className="rviz-particle" />
          )))}
        </g>
        <g className="tone-violet">
          {bins.map((b, i) => {
            const h = (b / bmax) * 80;
            return <rect key={i} x={X(i * 0.4) + 1} y={H - 10 - h} width={X(0.4) - X(0) - 2} height={h} rx={2} className="d-box" />;
          })}
        </g>
        <line x1={20} x2={W - 20} y1={H - 10} y2={H - 10} className="d-edge" />
      </svg>
    </VizShell>
  );
}

/* ═════════════════════════ Grid path planner ═════════════════════════ */
const GC = 16, GR = 10;
const G_START = 1 + 5 * GC, G_GOAL = 14 + 4 * GC;
// A wall down the middle with a muddy shortcut through it, and an open gap along the bottom row.
const INITIAL_WALLS = [
  ...[0, 1, 2, 7, 8].map((r) => 8 + r * GC),
  ...[0, 1, 2].map((r) => 7 + r * GC), ...[7, 8].map((r) => 9 + r * GC),
  ...[1, 2, 3].map((r) => 12 + r * GC),
  ...[6, 7, 8].map((r) => 4 + r * GC),
];
const INITIAL_MUD = [3, 4, 5, 6].flatMap((r) => [7 + r * GC, 8 + r * GC, 9 + r * GC]);
type Algo = "bfs" | "dijkstra" | "greedy" | "astar";
type GFrame = { visited: number[]; frontier: number[]; current?: number; path?: number[]; cost?: number; expanded: number };

function plan(algo: Algo, walls: Set<number>, mud: Set<number>): GFrame[] {
  const h = (i: number) => Math.abs((i % GC) - (G_GOAL % GC)) + Math.abs(Math.floor(i / GC) - Math.floor(G_GOAL / GC));
  const cost = (i: number) => (mud.has(i) ? 5 : 1);
  const g = new Map<number, number>([[G_START, 0]]);
  const parent = new Map<number, number>();
  const open: { id: number; pr: number; seq: number }[] = [{ id: G_START, pr: 0, seq: 0 }];
  const closed = new Set<number>();
  let seq = 1;
  const frames: GFrame[] = [];
  const prio = (id: number) => (algo === "bfs" ? seq : algo === "dijkstra" ? g.get(id)! : algo === "greedy" ? h(id) : g.get(id)! + h(id));
  while (open.length) {
    let bi = 0;
    for (let k = 1; k < open.length; k++) if (open[k].pr < open[bi].pr || (open[k].pr === open[bi].pr && open[k].seq < open[bi].seq)) bi = k;
    const { id: cur } = open.splice(bi, 1)[0];
    if (closed.has(cur)) continue;
    closed.add(cur);
    if (cur === G_GOAL) break;
    const cx = cur % GC, cy = Math.floor(cur / GC);
    for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) {
      const nx = cx + dx, ny = cy + dy;
      if (nx < 0 || ny < 0 || nx >= GC || ny >= GR) continue;
      const nb = nx + ny * GC;
      if (walls.has(nb) || closed.has(nb)) continue;
      const ng = g.get(cur)! + cost(nb);
      if (algo === "bfs" || algo === "greedy" ? !g.has(nb) : ng < (g.get(nb) ?? Infinity)) {
        g.set(nb, ng);
        parent.set(nb, cur);
        open.push({ id: nb, pr: prio(nb), seq: seq++ });
      }
    }
    frames.push({ visited: [...closed], frontier: [...new Set(open.map((o) => o.id))].filter((i) => !closed.has(i)), current: cur, expanded: closed.size });
  }
  if (closed.has(G_GOAL)) {
    const path = [G_GOAL];
    while (parent.has(path[0])) path.unshift(parent.get(path[0])!);
    const c = path.slice(1).reduce((a, i) => a + cost(i), 0);
    frames.push({ visited: [...closed], frontier: [], path, cost: c, expanded: closed.size });
  } else frames.push({ visited: [...closed], frontier: [], expanded: closed.size });
  return frames;
}

const ALGO_NAME: Record<Algo, string> = { bfs: "Breadth-first search", dijkstra: "Dijkstra", greedy: "Greedy best-first", astar: "A*" };

export function GridPlannerViz({ initial = "astar" }: { initial?: Algo }) {
  const [algo, setAlgo] = useState<Algo>(initial);
  const [walls, setWalls] = useState(() => new Set(INITIAL_WALLS));
  const [mud, setMud] = useState(() => new Set(INITIAL_MUD));
  const frames = useMemo(() => plan(algo, walls, mud), [algo, walls, mud]);
  const st = useStepper(frames, 90);
  const f = st.step;
  const last = frames[frames.length - 1];
  const C = 34;
  function cycle(i: number) {
    if (i === G_START || i === G_GOAL) return;
    const w = new Set(walls), m = new Set(mud);
    if (w.has(i)) { w.delete(i); m.add(i); } else if (m.has(i)) m.delete(i); else w.add(i);
    setWalls(w); setMud(m);
  }
  const vis = new Set(f.visited), fr = new Set(f.frontier), pth = new Set(f.path ?? []);
  return (
    <VizShell
      title="Grid path planning"
      stepper={st}
      toolbar={
        <select className="viz-select" value={algo} onChange={(e) => setAlgo(e.target.value as Algo)} aria-label="Algorithm">
          {(Object.keys(ALGO_NAME) as Algo[]).map((a) => <option key={a} value={a}>{ALGO_NAME[a]}</option>)}
        </select>
      }
      legend={[{ label: "start / goal", tone: "rose" }, { label: "explored", tone: "blue" }, { label: "frontier", tone: "violet" }, { label: "mud (cost 5)", tone: "amber" }, { label: "path", tone: "green" }]}
      message={
        f.path ? (
          <><b>{ALGO_NAME[algo]}</b> found a path of cost <b>{f.cost}</b> after exploring <b>{f.expanded}</b> cells. {algo === "bfs" && "BFS minimises the number of steps, not the cost, so it happily wades through mud."}{algo === "greedy" && "Greedy rushes toward the goal: few cells explored, but the path may not be the cheapest."}{algo === "dijkstra" && "Dijkstra's path is the cheapest, but it explored in every direction."}{algo === "astar" && "A* found the same cheapest path as Dijkstra but explored fewer cells: the heuristic pulls the search towards the goal. Remove the mud to see the gap grow."} Click cells to add walls or mud.</>
        ) : f === last ? (
          <>No path exists: the goal is walled off. Click walls to remove them.</>
        ) : (
          <>Expanding cell {f.expanded}. <b>Frontier</b> (violet) = cells discovered but not yet expanded. Click cells to cycle: empty → wall → mud.</>
        )
      }
    >
      <svg viewBox={`0 0 ${GC * C} ${GR * C}`} width="100%" style={{ maxWidth: GC * C }} className="diagram-svg" role="img" aria-label="Planning grid">
        {Array.from({ length: GC * GR }, (_, i) => {
          const x = (i % GC) * C, y = Math.floor(i / GC) * C;
          const tone = i === G_START || i === G_GOAL ? "rose" : pth.has(i) ? "green" : walls.has(i) ? "" : fr.has(i) ? "violet" : vis.has(i) ? "blue" : mud.has(i) ? "amber" : "";
          return (
            <g key={i} className={tone ? `tone-${tone}` : ""} onClick={() => cycle(i)} style={{ cursor: "pointer" }}>
              <rect x={x + 1} y={y + 1} width={C - 2} height={C - 2} rx={5} className={walls.has(i) ? "rviz-wall" : tone ? "d-box" : "d-grid"} />
              {mud.has(i) && tone !== "amber" && !walls.has(i) && <circle cx={x + C - 7} cy={y + 7} r={3} className="rviz-mud-dot" />}
              {(i === G_START || i === G_GOAL) && (
                <text x={x + C / 2} y={y + C / 2 + 1} textAnchor="middle" dominantBaseline="middle" className="d-small d-bold d-tone-text">{i === G_START ? "S" : "G"}</text>
              )}
              {i === f.current && !f.path && <circle cx={x + C / 2} cy={y + C / 2} r={5} className="rviz-current" />}
            </g>
          );
        })}
      </svg>
    </VizShell>
  );
}

/* ═════════════════════════ Pure pursuit path following ═════════════════════════ */
function makePath(kind: "s" | "corner"): [number, number][] {
  if (kind === "s") return Array.from({ length: 281 }, (_, i) => { const x = i * 0.05; return [x, 1.4 * Math.sin(0.45 * x)] as [number, number]; });
  const corners: [number, number][] = [[0, 0], [6, 0], [6, 4], [12, 4]];
  const out: [number, number][] = [];
  for (let k = 0; k < corners.length - 1; k++) {
    const [ax, ay] = corners[k], [bx, by] = corners[k + 1];
    const n = Math.round(Math.hypot(bx - ax, by - ay) / 0.05);
    for (let i = 0; i < n; i++) out.push([ax + ((bx - ax) * i) / n, ay + ((by - ay) * i) / n]);
  }
  out.push(corners[corners.length - 1]);
  return out;
}

function pursue(path: [number, number][], Ld: number) {
  let x = 0, y = -1.2, th = 0, ci = 0;
  const v = 1, dt = 0.02;
  const poses: { x: number; y: number; th: number; tx: number; ty: number; err: number }[] = [];
  let errSum = 0;
  for (let k = 0; k < 1500; k++) {
    let best = Infinity;
    for (let i = ci; i < Math.min(path.length, ci + 80); i++) {
      const d = Math.hypot(path[i][0] - x, path[i][1] - y);
      if (d < best) { best = d; ci = i; }
    }
    let ti = ci;
    while (ti < path.length - 1 && Math.hypot(path[ti][0] - x, path[ti][1] - y) < Ld) ti++;
    const [tx, ty] = path[ti];
    const alpha = wrapAngle(Math.atan2(ty - y, tx - x) - th);
    const kappa = (2 * Math.sin(alpha)) / Ld;
    const w = clamp(v * kappa, -2.5, 2.5);
    poses.push({ x, y, th, tx, ty, err: best });
    errSum += best;
    x += v * Math.cos(th) * dt; y += v * Math.sin(th) * dt; th += w * dt;
    if (ci >= path.length - 2 && Math.hypot(path[path.length - 1][0] - x, path[path.length - 1][1] - y) < 0.15) break;
  }
  const settled = poses.slice(Math.min(poses.length - 1, 150));
  return { poses, meanErr: settled.reduce((a, p) => a + p.err, 0) / Math.max(1, settled.length), maxErr: Math.max(...settled.map((p) => p.err)), errSum };
}

export function PurePursuitViz() {
  const [Ld, setLd] = useState(0.8);
  const [kind, setKind] = useState<"s" | "corner">("s");
  const [time, setTime] = useState(100);
  const path = useMemo(() => makePath(kind), [kind]);
  const sim = useMemo(() => pursue(path, Ld), [path, Ld]);
  const W = 640, H = 330;
  const { X, Y, s } = fitView([...path, [0, -1.2]], W, H, 0.9, 1);
  const k = Math.min(sim.poses.length - 1, Math.round((time / 100) * (sim.poses.length - 1)));
  const p = sim.poses[k];
  return (
    <Panel
      title="Pure pursuit: chase a point on the path"
      toolbar={
        <select className="viz-select" value={kind} onChange={(e) => setKind(e.target.value as "s" | "corner")} aria-label="Path">
          <option value="s">S-curve path</option>
          <option value="corner">Right-angle corners</option>
        </select>
      }
      legend={[{ label: "planned path", tone: "slate" }, { label: "robot's actual track", tone: "blue" }, { label: "lookahead circle and target", tone: "rose" }]}
      message={
        <>
          Lookahead <b>{Ld.toFixed(1)} m</b> → average tracking error <b>{(sim.meanErr * 100).toFixed(0)} cm</b>, worst <b>{(sim.maxErr * 100).toFixed(0)} cm</b> (after the first 3 s).{" "}
          {Ld < 0.5 ? "A short lookahead hugs the path but steers very sharply; on a real robot, with delays and slip, that turns into wobbling." : Ld > 1.6 ? "A long lookahead is smooth but cuts corners badly." : "A middle value balances smoothness against accuracy."} Drag the time slider to watch the robot steer toward the target point.
        </>
      }
      controls={
        <>
          <Slider label="lookahead" value={Ld} min={0.2} max={2.5} step={0.1} onChange={setLd} fmt={(v) => `${v.toFixed(1)} m`} />
          <Slider label="time" value={time} min={0} max={100} step={1} onChange={setTime} fmt={() => `${(k * 0.02).toFixed(1)} s`} />
        </>
      }
    >
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth: W }} className="diagram-svg" role="img" aria-label="Pure pursuit">
        <rect x={0} y={0} width={W} height={H} className="rviz-floor" />
        <path d={poly(path, X, Y)} className="d-edge d-dashed" style={{ strokeWidth: 3 }} />
        <g className="tone-blue"><path d={poly(sim.poses.slice(0, k + 1).map((q) => [q.x, q.y] as [number, number]), X, Y)} className="d-edge-accent" style={{ strokeWidth: 2.2 }} /></g>
        <g className="tone-rose">
          <circle cx={X(p.x)} cy={Y(p.y)} r={Ld * s} className="d-edge-accent d-dashed" style={{ strokeWidth: 1.2 }} />
          <line x1={X(p.x)} y1={Y(p.y)} x2={X(p.tx)} y2={Y(p.ty)} className="d-edge-accent" />
          <circle cx={X(p.tx)} cy={Y(p.ty)} r={5} className="d-box" />
        </g>
        <RobotShape x={p.x} y={p.y} th={p.th} X={X} Y={Y} s={s} />
      </svg>
    </Panel>
  );
}
