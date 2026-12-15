import {useEffect, useRef, useState} from "react";
import "./SplitFlap.css";

/*
 * Split-flap figure, adapted from React Bits' SplitFlapText (David Haz,
 * MIT + Commons Clause, github.com/DavidHDev/react-bits). Trimmed to one job:
 * the first time the figure scrolls into view each tile flips through a few
 * digits and lands on its character, once. Nothing loops. With reduced motion
 * the figure is simply there. Screen readers get the text, never the flips.
 */
const DIGITS = "0123456789";
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function SplitFlap({text, flips = 5, flipMs = 70, staggerMs = 50, className = ""}) {
  const chars = [...text];
  const ref = useRef(null);
  // The board starts settled when motion is reduced; otherwise blank until it is seen.
  const [tiles, setTiles] = useState(() => chars.map(c => ({cur: reduced() ? c : " ", next: null, tick: 0})));

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    let raf = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const plans = chars.map((c, i) => ({
        seq: [...Array.from({length: flips}, () => DIGITS[Math.floor(Math.random() * 10)]), c],
        start: i * staggerMs,
        step: -1
      }));
      const t0 = performance.now();
      const tick = now => {
        let running = false;
        const updates = [];
        plans.forEach((p, i) => {
          const local = now - t0 - p.start;
          if (local < 0) { running = true; return; }
          const step = Math.floor(local / flipMs);
          if (step < p.seq.length) {
            running = true;
            if (step !== p.step) {
              updates.push([i, step === 0 ? " " : p.seq[step - 1], p.seq[step]]);
              p.step = step;
            }
          } else if (p.step !== Infinity) {
            p.step = Infinity;
            updates.push([i, chars[i], null]);
          }
        });
        if (updates.length) {
          setTiles(prev => {
            const nextTiles = prev.slice();
            updates.forEach(([i, cur, next]) => { nextTiles[i] = {cur, next, tick: prev[i].tick + 1}; });
            return nextTiles;
          });
        }
        if (running) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, {threshold: 0.6});
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [text]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <span ref={ref} className={`flap ${className}`} style={{"--flap-ms": `${flipMs}ms`}}>
      <span className="sr-only">{text}</span>
      {tiles.map((t, i) => {
        const flipping = t.next !== null;
        return (
          <span className="flap-tile" aria-hidden="true" key={i}>
            <span className="flap-half flap-top"><span className="flap-char">{flipping ? t.next : t.cur}</span></span>
            <span className="flap-half flap-bottom"><span className="flap-char">{t.cur}</span></span>
            {flipping && (
              <>
                <span className="flap-leaf flap-front" key={`f${t.tick}`}><span className="flap-char">{t.cur}</span></span>
                <span className="flap-leaf flap-back" key={`b${t.tick}`}><span className="flap-char">{t.next}</span></span>
              </>
            )}
          </span>
        );
      })}
    </span>
  );
}
