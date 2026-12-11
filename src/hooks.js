import {useEffect, useRef, useState} from "react";

/** Theme preference persisted in localStorage, defaulting to the OS setting. */
export function useTheme() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);
  return [theme, () => setTheme(t => (t === "dark" ? "light" : "dark"))];
}

/** Adds the `visible` class once the element scrolls into view. */
export function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      }),
      {threshold: 0.12}
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Counts a metric like "2M+" or "~87%" up from zero the first time it scrolls
 * into view. Prefix and suffix text are kept; decimals are preserved.
 */
export function useCountUp(value, duration = 1400) {
  const ref = useRef(null);
  const match = /^(\D*)(\d+(?:\.\d+)?)(.*)$/.exec(value);
  const [text, setText] = useState(() => (match && !reducedMotion() ? `${match[1]}0${match[3]}` : value));

  useEffect(() => {
    const el = ref.current;
    if (!el || !match || reducedMotion()) return;
    const [, prefix, num, suffix] = match;
    const target = Number(num);
    const decimals = (num.split(".")[1] || "").length;
    let raf;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = now => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        setText(`${prefix}${(target * eased).toFixed(decimals)}${suffix}`);
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, {threshold: 0.4});
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]); // eslint-disable-line react-hooks/exhaustive-deps

  return [ref, text];
}

/** Returns the id of the section currently in the middle band of the viewport. */
export function useScrollSpy(ids) {
  const [active, setActive] = useState("");
  useEffect(() => {
    const els = ids.map(id => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }),
      {rootMargin: "-45% 0px -50% 0px"}
    );
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [ids.join(",")]); // eslint-disable-line react-hooks/exhaustive-deps
  return active;
}

/** Page scroll progress from 0 to 1, written to a CSS variable on <html>. */
export function useScrollProgress() {
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty("--scroll", max > 0 ? String(window.scrollY / max) : "0");
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, {passive: true});
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
}

/**
 * One delegated pointer listener that lets every `.card` show a soft
 * spotlight where the cursor is, via --mx / --my custom properties.
 */
export function useCardSpotlight() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    const onMove = e => {
      const card = e.target.closest?.(".card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove, {passive: true});
    return () => document.removeEventListener("pointermove", onMove);
  }, []);
}
