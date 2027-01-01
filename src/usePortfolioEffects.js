import { useEffect } from "react";

const names = ["React","Node.js","Express","MongoDB","Java","Spring","Postgres","JavaScript","Tailwind","Whisper","Ollama","Git","Nginx","Linux"];
const points = Array.from({ length: 90 }, (_, i) => {
  const y = 1 - (2 * (i + 0.5)) / 90, q = Math.sqrt(1 - y * y), a = i * 2.39996;
  return [q * Math.cos(a), y, q * Math.sin(a), i % 6 === 0 ? names[i / 6] : null];
});

export default function usePortfolioEffects() {
  useEffect(() => {
    const root = document.documentElement;
    const controller = new AbortController();
    const options = { signal: controller.signal };
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canvas = document.getElementById("orb");
    const ctx = canvas.getContext("2d");
    let frame;

    function draw(t) {
      const w = canvas.clientWidth, d = window.devicePixelRatio || 1;
      if (canvas.width !== Math.round(w * d)) canvas.width = canvas.height = Math.round(w * d);
      ctx.setTransform(d, 0, 0, d, 0, 0);
      ctx.clearRect(0, 0, w, w);
      ctx.fillStyle = ctx.strokeStyle = getComputedStyle(root).getPropertyValue("--p");
      const c = Math.cos(t / 4000), s = Math.sin(t / 4000);
      points.forEach(([px, py, pz, label]) => {
        const x = px * c + pz * s, z = pz * c - px * s, k = 3 / (3.6 - z);
        const X = w / 2 + x * w * 0.34 * k, Y = w / 2 + py * w * 0.34 * k;
        ctx.globalAlpha = 0.2 + (z + 1) * 0.4;
        if (label) {
          ctx.font = `${Math.round(12 * k)}px JetBrains Mono, monospace`;
          ctx.textAlign = "center";
          ctx.fillText(label, X, Y);
        } else {
          ctx.beginPath();
          ctx.arc(X, Y, 2 * k, 0, 7);
          ctx.fill();
        }
      });
      ctx.globalAlpha = 0.35;
      [0, 1, 2].forEach((n) => {
        ctx.beginPath();
        ctx.ellipse(w / 2, w / 2, w * 0.47, w * 0.12, t / 5000 + n * 1.05, 0, 7);
        ctx.stroke();
      });
      if (!still) frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);

    try {
      const saved = localStorage.getItem("theme");
      if (saved) root.dataset.theme = saved;
    } catch {}
    document.getElementById("theme").addEventListener("click", () => {
      const dark = root.dataset.theme ? root.dataset.theme === "dark" : !matchMedia("(prefers-color-scheme: light)").matches;
      root.dataset.theme = dark ? "light" : "dark";
      try { localStorage.setItem("theme", root.dataset.theme); } catch {}
      if (still) frame = requestAnimationFrame(draw);
    }, options);

    const send = document.getElementById("send");
    send.addEventListener("click", () => {
      const subject = encodeURIComponent(document.getElementById("s").value);
      const body = encodeURIComponent(document.getElementById("m").value);
      send.href = `mailto:navadeepakaswin007@gmail.com?subject=${subject}&body=${body}`;
    }, options);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.animate([{ opacity: 0, translate: "0 36px" }, { opacity: 1, translate: "0 0" }], { duration: 700, easing: "ease-out" });
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.15 });

    if (!still) {
      document.querySelectorAll("h2, .card, .job").forEach((el) => observer.observe(el));
      if (matchMedia("(hover: hover)").matches) {
        document.querySelectorAll(".card, .job").forEach((el) => {
          el.addEventListener("pointermove", (e) => {
            const r = el.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
            el.style.transform = `perspective(900px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg)`;
          }, options);
          el.addEventListener("pointerleave", () => { el.style.transform = ""; }, options);
        });
      }
    }

    return () => {
      controller.abort();
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
}
