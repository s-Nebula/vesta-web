"use client";

import { useEffect, useRef } from "react";

/**
 * Nebulosa de la portada, dibujada con caracteres hexadecimales: la densidad de la
 * nube decide el carácter (· : 0-9 a-f) y su opacidad; los núcleos más densos van en
 * el violeta de la marca. Unas pocas celdas cambian de dígito por segundo (datos que
 * pasan) y el cursor «escanea» las que tiene cerca.
 *
 * Rendimiento: la densidad se calcula una sola vez; cada paso (10 por segundo) solo
 * redibuja las celdas que cambian; se pausa fuera de pantalla y con movimiento
 * reducido se dibuja una vez y queda quieta.
 */
const CELDA = 11;
const CHARS = "··::0123456789abcdef";

function ruido(seed: number) {
  // Ruido de valor con interpolación suave + 4 octavas (fbm). Determinista.
  const h = (x: number, y: number) => {
    const s = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453;
    return s - Math.floor(s);
  };
  const suave = (t: number) => t * t * (3 - 2 * t);
  const v = (x: number, y: number) => {
    const xi = Math.floor(x), yi = Math.floor(y);
    const xf = suave(x - xi), yf = suave(y - yi);
    const a = h(xi, yi), b = h(xi + 1, yi), c = h(xi, yi + 1), d = h(xi + 1, yi + 1);
    return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf;
  };
  return (x: number, y: number) => {
    let t = 0, amp = 0.5, f = 1;
    for (let o = 0; o < 4; o++, amp /= 2, f *= 2) t += amp * v(x * f, y * f);
    return t;
  };
}

export function NebulosaHex({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fbm = ruido(7);

    let cols = 0, rows = 0, dpr = 1;
    let dens: Float32Array = new Float32Array(0);
    let glifo: Uint8Array = new Uint8Array(0);
    let brillo: Float32Array = new Float32Array(0); // 0..1, lo que deja el cursor
    let tinta = "18,20,28", acento = "109,91,200";

    const colores = () => {
      const oscuro = document.documentElement.dataset.tema === "oscuro";
      tinta = oscuro ? "163,169,184" : "18,20,28";
      acento = oscuro ? "198,188,244" : "109,91,200";
    };

    const celda = (i: number) => {
      const d = dens[i];
      const x = (i % cols) * CELDA, y = Math.floor(i / cols) * CELDA;
      ctx.clearRect(x, y, CELDA, CELDA);
      if (d < 0.12 && brillo[i] < 0.05) return;
      const b = brillo[i];
      const nucleo = d > 0.78 || b > 0.35;
      const alfa = Math.min(1, 0.06 + d * 0.45 + b * 0.6);
      ctx.fillStyle = `rgba(${nucleo ? acento : tinta},${nucleo ? Math.min(1, alfa + 0.15) : alfa * 0.75})`;
      const c = d < 0.3 && b < 0.2 ? CHARS[d < 0.2 ? 0 : 2] : CHARS[4 + glifo[i]];
      ctx.fillText(c, x + CELDA / 2, y + CELDA / 2 + 0.5);
    };

    const preparar = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `500 ${CELDA - 1}px ui-monospace, "SFMono-Regular", Menlo, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      cols = Math.ceil(r.width / CELDA);
      rows = Math.ceil(r.height / CELDA);
      const n = cols * rows;
      dens = new Float32Array(n);
      glifo = new Uint8Array(n);
      brillo = new Float32Array(n);
      // Forma: una banda inclinada (como el disco del logo, −15°) a la derecha,
      // deshilachada por el ruido, que se apaga hacia el lado del texto.
      const ang = (-15 * Math.PI) / 180, ca = Math.cos(ang), sa = Math.sin(ang);
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const u = x / cols, v = y / rows;
          const ry = (u - 0.66) * sa + (v - 0.5) * ca; // distancia al eje de la banda
          const banda = Math.exp(-(ry * ry) / 0.07);
          const lado = Math.min(1, Math.max(0, (u - 0.52) / 0.22));
          const abajo = Math.min(1, Math.max(0, (0.8 - v) / 0.18)); // no pisar las cifras
          const n1 = fbm(x * 0.035, y * 0.06);
          const n2 = fbm(x * 0.012 + 3, y * 0.02 + 9);
          const d = Math.max(0, banda * lado * abajo * (n1 * 1.2 + n2 * 0.9 - 0.62) * 1.9);
          const i = y * cols + x;
          dens[i] = Math.min(1, d);
          glifo[i] = Math.floor(n1 * 997) % 16;
        }
      }
      colores();
      for (let i = 0; i < n; i++) celda(i);
    };

    preparar();
    let raf = 0, last = 0, visible = true;
    const sucias = new Set<number>();

    const paso = (now: number) => {
      raf = requestAnimationFrame(paso);
      if (!visible || now - last < 100) return;
      last = now;
      // ~1,5 % de las celdas visibles cambian de dígito
      const cambios = Math.ceil(cols * rows * 0.015);
      for (let k = 0; k < cambios; k++) {
        const i = (Math.random() * dens.length) | 0;
        if (dens[i] > 0.3) {
          glifo[i] = (Math.random() * 16) | 0;
          sucias.add(i);
        }
      }
      for (let i = 0; i < brillo.length; i++) {
        if (brillo[i] > 0) {
          brillo[i] = Math.max(0, brillo[i] - 0.08);
          sucias.add(i);
        }
      }
      sucias.forEach(celda);
      sucias.clear();
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const cx = (e.clientX - r.left) / CELDA, cy = (e.clientY - r.top) / CELDA;
      if (cx < -6 || cy < -6 || cx > cols + 6 || cy > rows + 6) return;
      const R = 6;
      for (let y = Math.max(0, (cy - R) | 0); y < Math.min(rows, cy + R); y++) {
        for (let x = Math.max(0, (cx - R) | 0); x < Math.min(cols, cx + R); x++) {
          const d = Math.hypot(x - cx, y - cy);
          if (d > R) continue;
          const i = y * cols + x;
          if (dens[i] < 0.12) continue;
          brillo[i] = Math.max(brillo[i], 1 - d / R);
          glifo[i] = (Math.random() * 16) | 0;
          sucias.add(i);
        }
      }
    };

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    const tema = new MutationObserver(() => {
      colores();
      for (let i = 0; i < dens.length; i++) celda(i);
    });
    tema.observe(document.documentElement, { attributes: true, attributeFilter: ["data-tema"] });
    let t: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(t);
      t = setTimeout(preparar, 150);
    };
    window.addEventListener("resize", onResize);
    if (!quieto) {
      raf = requestAnimationFrame(paso);
      window.addEventListener("pointermove", onMove, { passive: true });
    }
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      tema.disconnect();
      clearTimeout(t);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={`nebulosa-hex pointer-events-none ${className}`} />;
}
