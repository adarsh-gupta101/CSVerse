"use client";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play, RotateCcw, SkipBack, SkipForward, Shuffle } from "lucide-react";

export function useStepper<T>(steps: T[], baseDelay = 700) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setI(0);
    setPlaying(false);
  }, [steps]);

  useEffect(() => {
    if (!playing) return;
    if (i >= steps.length - 1) {
      setPlaying(false);
      return;
    }
    timer.current = setTimeout(() => setI((x) => Math.min(x + 1, steps.length - 1)), baseDelay / speed);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [playing, i, steps.length, speed, baseDelay]);

  const toggle = useCallback(() => {
    if (i >= steps.length - 1) setI(0);
    setPlaying((p) => !p);
  }, [i, steps.length]);

  return {
    i,
    step: steps[Math.min(i, steps.length - 1)],
    total: steps.length,
    playing,
    speed,
    setSpeed,
    toggle,
    next: () => setI((x) => Math.min(x + 1, steps.length - 1)),
    prev: () => setI((x) => Math.max(x - 1, 0)),
    reset: () => {
      setPlaying(false);
      setI(0);
    },
    seek: (n: number) => setI(n),
  };
}

export type Stepper = ReturnType<typeof useStepper>;

export function VizShell({
  title,
  stepper,
  children,
  message,
  toolbar,
  onShuffle,
  legend,
}: {
  title: string;
  stepper: Pick<Stepper, "i" | "total" | "playing" | "speed" | "setSpeed" | "toggle" | "next" | "prev" | "reset" | "seek">;
  children: ReactNode;
  message?: ReactNode;
  toolbar?: ReactNode;
  onShuffle?: () => void;
  legend?: { label: string; tone: string }[];
}) {
  const s = stepper;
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
      <div className="viz-message" aria-live="polite">
        {message}
      </div>
      <div className="viz-controls">
        <button type="button" onClick={s.reset} aria-label="Reset" className="viz-btn">
          <RotateCcw size={15} />
        </button>
        <button type="button" onClick={s.prev} aria-label="Previous step" className="viz-btn">
          <SkipBack size={15} />
        </button>
        <button type="button" onClick={s.toggle} aria-label={s.playing ? "Pause" : "Play"} className="viz-btn viz-play">
          {s.playing ? <Pause size={16} /> : <Play size={16} />}
        </button>
        <button type="button" onClick={s.next} aria-label="Next step" className="viz-btn">
          <SkipForward size={15} />
        </button>
        {onShuffle && (
          <button type="button" onClick={onShuffle} aria-label="New input" className="viz-btn">
            <Shuffle size={15} />
          </button>
        )}
        <input
          type="range"
          min={0}
          max={Math.max(0, s.total - 1)}
          value={s.i}
          onChange={(e) => s.seek(Number(e.target.value))}
          className="viz-range"
          aria-label="Scrub steps"
        />
        <span className="viz-count">
          {s.i + 1}/{s.total}
        </span>
        <select value={s.speed} onChange={(e) => s.setSpeed(Number(e.target.value))} className="viz-select" aria-label="Speed">
          <option value={0.5}>0.5×</option>
          <option value={1}>1×</option>
          <option value={2}>2×</option>
          <option value={4}>4×</option>
        </select>
      </div>
    </div>
  );
}

export function randomArray(n: number, max = 99, min = 5) {
  return Array.from({ length: n }, () => Math.floor(Math.random() * (max - min)) + min);
}

/** Simple array-cell row used by several visualizers. */
export function CellRow({
  values,
  tones = {},
  labels = {},
  above = {},
  cell = 44,
}: {
  values: (number | string)[];
  tones?: Record<number, string>;
  labels?: Record<number, string>;
  above?: Record<number, string>;
  cell?: number;
}) {
  return (
    <div className="cellrow" style={{ ["--cell" as string]: `${cell}px` }}>
      {values.map((v, i) => (
        <div key={i} className={`cellrow-item ${tones[i] ? `tone-${tones[i]}` : ""}`}>
          <div className="cellrow-above">{above[i] ?? ""}</div>
          <div className={`cellrow-cell ${tones[i] ? "is-hl" : ""}`}>{v}</div>
          <div className="cellrow-idx">{i}</div>
          <div className="cellrow-label">{labels[i] ?? ""}</div>
        </div>
      ))}
    </div>
  );
}
