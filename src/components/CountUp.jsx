import { useEffect, useRef, useState } from "react";

// Finds every run of digits in the string, e.g. "24/7" -> ["24", "7"]
function getDigitRuns(value) {
  return [...value.matchAll(/\d+/g)];
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

/**
 * Animates the digits inside `value`: rapidly flickers random digits
 * (slot-machine style) then settles smoothly onto the real value, once
 * the element scrolls into view. Non-digit characters (+, /, ∞, etc.)
 * are left untouched.
 */
export default function CountUp({ value, duration = 1600, className = "" }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(() => {
    const runs = getDigitRuns(value);
    if (runs.length === 0) return value;
    let out = "";
    let last = 0;
    runs.forEach((m) => {
      out += value.slice(last, m.index) + "0".repeat(m[0].length);
      last = m.index + m[0].length;
    });
    out += value.slice(last);
    return out;
  });
  const done = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const runs = getDigitRuns(value);
    if (runs.length === 0) return; // nothing numeric to animate (e.g. "∞")

    const build = (digitsPerRun) => {
      let out = "";
      let last = 0;
      runs.forEach((m, i) => {
        out += value.slice(last, m.index) + digitsPerRun[i];
        last = m.index + m[0].length;
      });
      out += value.slice(last);
      return out;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || done.current) return;
          done.current = true;

          const start = performance.now();
          const SCRAMBLE_END = 0.6; // 0-60% of duration: rapid random flicker
          let lastScrambleAt = 0;

          const tick = (now) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);

            let digitsPerRun;
            if (progress < SCRAMBLE_END) {
              // Rapid flicker — re-randomize roughly every 45ms
              if (now - lastScrambleAt > 45) {
                lastScrambleAt = now;
                digitsPerRun = runs.map((m) =>
                  Array.from({ length: m[0].length }, () =>
                    Math.floor(Math.random() * 10)
                  ).join("")
                );
                setDisplay(build(digitsPerRun));
              }
            } else {
              // Settle phase — smoothly count from a random point to the target
              const settleProgress = easeOutCubic(
                (progress - SCRAMBLE_END) / (1 - SCRAMBLE_END)
              );
              digitsPerRun = runs.map((m) => {
                const target = parseInt(m[0], 10);
                const current = Math.round(target * settleProgress);
                return String(current).padStart(m[0].length, "0");
              });
              setDisplay(build(digitsPerRun));
            }

            if (progress < 1) {
              requestAnimationFrame(tick);
            } else {
              setDisplay(value); // guarantee exact final string
            }
          };

          requestAnimationFrame(tick);
          observer.unobserve(el);
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -10% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, duration]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
