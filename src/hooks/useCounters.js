import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function runCounter(el) {
  const target = parseFloat(el.getAttribute("data-count"));
  const suffix = el.getAttribute("data-suffix") || "";
  const dur = 1400;
  let start = null;
  el._counterToken = (el._counterToken || 0) + 1;
  const token = el._counterToken;

  function step(ts) {
    if (el._counterToken !== token) return;
    if (!start) start = ts;
    const p = Math.min((ts - start) / dur, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    const val = target * eased;
    el.textContent = (target % 1 === 0 ? Math.floor(val) : val.toFixed(1)) + suffix;
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

export default function useCounters() {
  const location = useLocation();

  useEffect(() => {
    const counters = document.querySelectorAll("[data-count]");
    if (!counters.length) return;

    if (!("IntersectionObserver" in window)) {
      counters.forEach(runCounter);
      return;
    }

    const cio = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            runCounter(e.target);
          } else {
            e.target._counterToken = (e.target._counterToken || 0) + 1;
            e.target.textContent = "0" + (e.target.getAttribute("data-suffix") || "");
          }
        });
      },
      { threshold: 0.4 }
    );

    counters.forEach((c) => cio.observe(c));
    return () => cio.disconnect();
  }, [location.pathname]);
}
