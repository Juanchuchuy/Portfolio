import { useEffect, useRef, useState } from "react";
import './ui/styles/components.css';

const PARTICULAS_ESCRITORIO = 1800;
const PARTICULAS_MOBILE = 420;
const PARTICULAS_ESTATICAS = 140;
const CAMARA = 1000; // más chico = más diferencia de tamaño por profundidad
const REVELAR = 1.2; // segundos hasta que aparece el home (subilo para que aparezca más tarde)
// ángulo (en radianes) del cono en cada página, de arriba hacia abajo:
// 0 = horizontal, 1.15 = apuntando casi hacia abajo. Una por sección (4 secciones).
const ANGULOS = [0, 0.2, 0.35, 0.50];
const ITEMS = [
  { nombre: "Inicio", href: "#inicio" },
  { nombre: "Proyectos", href: "#proyectos" },
  { nombre: "Sobre mí", href: "#sobre-mi" },
  { nombre: "Contacto", href: "#contacto" },
];


// número aleatorio con forma de campana (concentrado en el centro)
const gauss = () =>
  (Math.random() + Math.random() + Math.random() + Math.random() - 2) * 2;

// arranca y frena suave
const suave = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);

export default function PaginaParticulas({ children }) {
  const canvasRef = useRef(null);
  const [listo, setListo] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const esMobile = window.matchMedia("(max-width: 768px), (pointer: coarse)").matches;
    const cantidadParticulas = reducirMovimiento
      ? PARTICULAS_ESTATICAS
      : esMobile ? PARTICULAS_MOBILE : PARTICULAS_ESCRITORIO;
    const intervaloFrame = esMobile ? 1000 / 30 : 1000 / 60;
    const tiempoRevelar = esMobile ? 0.45 : REVELAR;
    let W = 0;
    let H = 0;
    let x0 = 0;
    let y0 = 0;
    let largo = 0;
    let revelado = false;
    let angulo = 0; // ángulo actual del cono (se acerca suave al objetivo)
    let objetivo = 0; // ángulo que le corresponde según el scroll

    const mouse = { x: -9999, y: -9999, rapidez: 0 };
    const onda = { x: 0, y: 0, r: 0, fuerza: 0 };

    // cada partícula tiene su lugar fijo dentro del cono
    const ps = Array.from({ length: cantidadParticulas }, () => {
      const d = Math.pow(Math.random(), 1.2); // más densidad cerca del origen
      const suelta = Math.random() < 0.07; // algunas se dispersan más lejos
      return {
        d,
        lado: gauss() * (suelta ? 5 : 1), // posición lateral (campana)
        z: (Math.random() - 0.5) * 400,
        fase: Math.random() * Math.PI * 2,
        vel: 0.1 + Math.random() * 0.9,
        delay: 0.3 + d * 0.9 + Math.random() * 0.4, // las cercanas salen primero
        dur: 1 + Math.random() * 0.8, // duración de su recorrido
        along: 0, // distancia a lo largo del cono
        lat: 0, // distancia hacia el costado del cono
        hx: 0,
        hy: 0,
        ox: 0,
        oy: 0,
        vx: 0,
        vy: 0,
      };
    });

    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
      x0 = W * 0.001; // origen del cono (borde izquierdo)
      y0 = H * 0.47;
      largo = W * 0.95; // hasta dónde llega el polvo
      for (const p of ps) {
        // el cono se abre a medida que se aleja del origen
        p.along = p.d * largo;
        p.lat = p.lado * (2 + p.d * largo * 0.06);
      }
    };
    resize();

    // el scroll define hacia dónde apunta el cono
    const alScrollear = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const prog = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      const pos = prog * (ANGULOS.length - 1);
      const i = Math.min(ANGULOS.length - 2, Math.floor(pos));
      objetivo = ANGULOS[i] + (ANGULOS[i + 1] - ANGULOS[i]) * (pos - i);
    };
    alScrollear();

    let t = reducirMovimiento ? REVELAR + 1 : 0;
    let raf;
    let ultimoFrame = 0;
    const loop = (ahora = 0) => {
      if (document.hidden) return;
      if (!reducirMovimiento && ahora - ultimoFrame < intervaloFrame) {
        raf = requestAnimationFrame(loop);
        return;
      }
      ultimoFrame = ahora;
      if (!reducirMovimiento) t += intervaloFrame / 1000;

      if (!revelado && t > tiempoRevelar) {
        revelado = true;
        setListo(true);
      }

      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, W, H);

      // los puntos se suman: donde hay muchos juntos se funden en blanco
      ctx.globalCompositeOperation = "lighter";
      ctx.fillStyle = "#fff";

      mouse.rapidez *= 0.85;

      if (onda.fuerza > 0.02) {
        onda.r += 18;
        onda.fuerza *= 0.97;
      } else {
        onda.fuerza = 0;
      }

      const xs = x0 + 40; // dónde están juntas al principio

      // el cono gira suave hacia el ángulo del scroll
      angulo += (objetivo - angulo) * 0.08;
      const cosA = Math.cos(angulo);
      const sinA = Math.sin(angulo);

      for (const p of ps) {
        // lugar de la partícula en el cono ya girado
        p.hx = x0 + p.along * cosA - p.lat * sinA;
        p.hy = y0 + p.along * sinA + p.lat * cosA;

        // progreso de este recorrido (0 = juntas, 1 = en su lugar)
        const prog = Math.min(1, Math.max(0, (t - p.delay) / p.dur));
        const e = suave(prog);
        const asentada = prog >= 1;

        // mouse y onda: solo cuando ya están en su lugar
        if (asentada) {
          const px = p.hx + p.ox;
          const py = p.hy + p.oy;

          if (mouse.rapidez > 0.5) {
            const dx = px - mouse.x;
            const dy = py - mouse.y;
            const d = Math.hypot(dx, dy);
            if (d < 180 && d > 1) {
              const fm = Math.pow(1 - d / 180, 2) * Math.min(mouse.rapidez, 40) * 0.12;
              p.vx += (dx / d) * fm - (dy / d) * fm * 0.4;
              p.vy += (dy / d) * fm + (dx / d) * fm * 0.4;
            }
          }

          if (onda.fuerza > 0) {
            const dx = px - onda.x;
            const dy = py - onda.y;
            const d = Math.hypot(dx, dy);
            const g = Math.abs(d - onda.r);
            if (g < 140 && d > 1) {
              const fo = (1 - g / 140) * onda.fuerza * 7;
              p.vx += (dx / d) * fo;
              p.vy += (dy / d) * fo;
            }
          }
        }

        // resorte: vuelve a su lugar
        p.vx += -p.ox * 0.02;
        p.vy += -p.oy * 0.02;
        p.vx *= 0.9;
        p.vy *= 0.9;
        p.ox += p.vx;
        p.oy += p.vy;

        // posición en reposo (con su movimiento suave)
        const amp = 1.5 + p.d * 7;
        const rx = p.hx + p.ox + Math.sin(t * p.vel + p.fase) * amp;
        const ry = p.hy + p.oy + Math.cos(t * p.vel * 0.8 + p.fase * 1.3) * amp;

        // posición de salida: nube que gira despacio cerca del origen
        const rad = 4 + p.d * 30;
        const ang = p.fase + t * p.vel * 0.8;
        const cx = xs + Math.cos(ang) * rad;
        const cy = y0 + Math.sin(ang) * rad * 0.6;

        // mezcla suave entre la nube y su lugar
        const x = cx + (rx - cx) * e;
        const y = cy + (ry - cy) * e;

        // 3D: perspectiva con vaivén de profundidad
        const z = p.z + Math.sin(t * 0.9 + p.fase) * 30;
        const f = CAMARA / (CAMARA + z);
        const titileo = 0.8 + Math.sin(t * 1.5 + p.fase * 2) * 0.2;
        const alphaBase = Math.min(1, f * 0.8) * (0.3 + (1 - p.d) * 0.3) * titileo;
        const alpha = alphaBase * (0.2 + 0.8 * e); // aparecen con fundido
        const s = Math.max(0.9, f * 1.5);

        ctx.globalAlpha = alpha;
        ctx.fillRect(x, y, s, s);
      }

      if (!reducirMovimiento) raf = requestAnimationFrame(loop);
    };
    loop();

    const alMover = (e) => {
      mouse.rapidez = Math.hypot(e.movementX, e.movementY);
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const alClickear = (e) => {
      const item = e.target.closest?.(".liquid-item");
      if (item) {
        const r = item.getBoundingClientRect();
        Object.assign(onda, {
          x: r.left + r.width / 2,
          y: r.top + r.height / 2,
          r: 0,
          fuerza: 1,
        });
      }
    };

    window.addEventListener("resize", resize);
    window.addEventListener("resize", alScrollear);
    window.addEventListener("scroll", alScrollear, { passive: true });
    if (!esMobile && !reducirMovimiento) window.addEventListener("pointermove", alMover);
    window.addEventListener("pointerdown", alClickear);
    const alCambiarVisibilidad = () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else if (!reducirMovimiento) raf = requestAnimationFrame(loop);
      else loop();
    };
    document.addEventListener("visibilitychange", alCambiarVisibilidad);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("resize", alScrollear);
      window.removeEventListener("scroll", alScrollear);
      if (!esMobile && !reducirMovimiento) window.removeEventListener("pointermove", alMover);
      window.removeEventListener("pointerdown", alClickear);
      document.removeEventListener("visibilitychange", alCambiarVisibilidad);
    };
  }, []);

  return (
    <div className="particle-shell" style={{ background: "#000", minHeight: "100svh", color: "#fff" }}>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
      />

      {/* <Nav items={ITEMS} visible={listo} /> */}

      {/* el home aparece con un fundido suave cuando la animación va avanzada */}
      <main
        className="portfolio-main"
        style={{
          position: "relative",
          zIndex: 1,
          opacity: listo ? 1 : 0,
          visibility: listo ? "visible" : "hidden",
          transition: "opacity 1.6s ease",
        }}
      >
        {children}
      </main>
    </div>
  );
}
