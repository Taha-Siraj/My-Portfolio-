import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  profile,
  projects,
  services,
  experience,
  education,
  skills,
  socials,
  contactInfo,
} from '../../data/content';

/* ETCHED-GLASS PORTFOLIO
   The whole site lives behind frosted glass. A shadowed hand tracks the
   cursor from the other side; press to flatten it against the glass
   (soft diffusion -> crisp black), drag to physically move the page.
   Typography flips contrast wherever the fingers touch:
   white hand + mix-blend-mode: difference over ink on paper. */

const EXPERIMENTS = [
  ['Etched Glass Hand', 'CURSOR · DRAG · BLEND', 'YOU ARE HERE'],
  ['Dual Wheel', 'GSAP · WHEEL', 'ARCHIVE'],
  ['Torn Wipe', 'TRANSITION', 'ARCHIVE'],
  ['Pendulum Badge', 'DRAG · ELASTIC', 'ARCHIVE'],
  ['Letterform Rollover', 'TYPOGRAPHY', 'ARCHIVE'],
  ['Desk Collage', 'LAYOUT', 'ARCHIVE'],
  ['Command Palette', 'CMD-K', 'ARCHIVE'],
  ['Theme Inversion', 'THEME', 'LIVE — TOP RIGHT'],
  ['Letter Form', 'FORM', 'LIVE — CONTACT'],
];

function HandShape() {
  return (
    <svg viewBox="0 0 200 250" className="block h-full w-full" aria-hidden="true">
      <g fill="#ffffff">
        <rect x="38" y="102" width="28" height="94" rx="14" transform="rotate(-27 58 190)" />
        <rect x="56" y="40" width="25" height="92" rx="12.5" transform="rotate(-5 68 130)" />
        <rect x="87" y="24" width="26" height="108" rx="13" />
        <rect x="119" y="34" width="25" height="98" rx="12.5" transform="rotate(4 131 130)" />
        <rect x="149" y="60" width="21" height="74" rx="10.5" transform="rotate(8 159 132)" />
        <rect x="50" y="98" width="122" height="116" rx="42" />
        <rect x="76" y="192" width="70" height="52" rx="16" />
      </g>
    </svg>
  );
}

const caps = 'text-[10px] font-medium uppercase tracking-[0.22em] md:text-[11px]';
const hairline = 'border-t border-[var(--g-line)]';

function SectionHead({ index, label, title }) {
  return (
    <div className="gs-reveal">
      <div className={`${hairline} flex items-baseline justify-between pt-5`}>
        <p className={`${caps} text-[var(--g-muted)]`}>
          {index} — {label}
        </p>
        <p className={`${caps} hidden text-[var(--g-muted)] md:block`}>TAHA SIRAJ · PORTFOLIO</p>
      </div>
      <div className="mt-8 overflow-hidden md:mt-12" style={{ perspective: '900px' }}>
        <h2
          className="gs-title font-light leading-[1.04] tracking-[-0.02em]"
          style={{ fontSize: 'clamp(34px, 8.5vw, 92px)' }}
        >
          {title}
        </h2>
      </div>
    </div>
  );
}

const LEGIT_PROJECTS = projects.filter((p) => p.image);

function ProjectRow({ p, i, measure }) {
  const initials = p.title
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
  const hue = [...p.title].reduce((a, c) => a + c.charCodeAt(0), 0) % 360;
  return (
    <article
      data-href={p.liveLink}
      className="gs-reveal group grid cursor-pointer grid-cols-[auto_1fr] items-start gap-x-5 gap-y-4 border-t border-[var(--g-line)] py-8 md:grid-cols-[64px_1fr_auto] md:gap-x-10 md:py-10"
      style={{ transitionDelay: `${(i % 3) * 70}ms` }}
      role="link"
      aria-label={`${p.title} — open live site`}
    >
      <p className={`${caps} pt-2 text-[var(--g-muted)]`}>{String(i + 1).padStart(2, '0')}</p>
      <div className="min-w-0">
        <h3
          className="break-words font-light leading-[1.08] tracking-[-0.015em] transition-transform duration-500 group-hover:translate-x-2"
          style={{ fontSize: 'clamp(24px, 6.5vw, 58px)' }}
        >
          {p.title}
          <span className="ml-3 inline-block align-top text-[0.45em] text-[var(--g-muted)]">↗</span>
        </h3>
        <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[var(--g-muted)]">
          {p.description}
        </p>
        <p className={`${caps} mt-4 text-[var(--g-muted)]`}>{p.tech.join(' · ')}</p>
      </div>
      <div className="col-span-2 md:col-span-1" style={{ perspective: '900px' }}>
        {p.image ? (
          <div
            className="gs-thumb relative overflow-hidden border border-[var(--g-line)] will-change-transform md:w-60"
            onPointerMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              const rx = ((e.clientY - r.top) / r.height - 0.5) * -14;
              const ry = ((e.clientX - r.left) / r.width - 0.5) * 16;
              gsap.to(e.currentTarget, { rotateX: rx, rotateY: ry, scale: 1.04, duration: 0.5, ease: 'power2.out' });
              const glare = e.currentTarget.querySelector('.gs-glare');
              if (glare) glare.style.background = `radial-gradient(420px circle at ${e.clientX - r.left}px ${e.clientY - r.top}px, rgba(255,255,255,0.35), transparent 65%)`;
            }}
            onPointerLeave={(e) => {
              gsap.to(e.currentTarget, { rotateX: 0, rotateY: 0, scale: 1, duration: 0.9, ease: 'elastic.out(1, 0.55)' });
              const glare = e.currentTarget.querySelector('.gs-glare');
              if (glare) glare.style.background = 'transparent';
            }}
          >
            <img
              src={p.image}
              alt={p.title}
              loading="lazy"
              decoding="async"
              onLoad={measure}
              className="aspect-[4/3] w-full object-cover object-top grayscale transition duration-700 group-hover:grayscale-0"
            />
            <div className="gs-glare pointer-events-none absolute inset-0" />
          </div>
        ) : (
          <div
            className="flex aspect-[4/3] w-full items-center justify-center border border-[var(--g-line)] md:w-60"
            style={{
              background: `linear-gradient(135deg, hsl(${hue} 18% 82%), hsl(${(hue + 40) % 360} 14% 68%))`,
            }}
          >
            <span className="text-4xl font-light tracking-[0.2em] text-black/50">{initials}</span>
          </div>
        )}
      </div>
    </article>
  );
}

/* THREE.js extreme glass world: shader fog pane + floating glass shards
   + dust depth layers + hand light. Scroll drives the camera through
   the glass; pressing sends a ripple ring across the pane. Lazy-loaded. */
function GlassScene3D({ simRef, theme }) {
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;
  const apiRef = useRef(null);

  useEffect(() => {
    if (apiRef.current) apiRef.current.setTheme(theme);
  }, [theme]);

  useEffect(() => {
    let raf;
    let renderer;
    let onResize;
    let disposed = false;
    (async () => {
      let THREE;
      try {
        THREE = await import('three');
      } catch {
        return;
      }
      if (disposed || !canvasRef.current) return;
      const canvas = canvasRef.current;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const mobile = window.innerWidth < 768;
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(mobile ? 1.5 : 2, window.devicePixelRatio || 1));
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
      camera.position.z = 14;

      /* --- shader fog pane --- */
      const fogUniforms = {
        uTime: { value: 0 },
        uHand: { value: new THREE.Vector2(0.62, 0.56) },
        uPress: { value: 0 },
        uDark: { value: themeRef.current === 'dark' ? 1 : 0 },
        uRes: { value: new THREE.Vector2(1, 1) },
      };
      const fog = new THREE.Mesh(
        new THREE.PlaneGeometry(60, 36),
        new THREE.ShaderMaterial({
          uniforms: fogUniforms,
          transparent: true,
          depthWrite: false,
          vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
          fragmentShader: `
            uniform float uTime; uniform vec2 uHand; uniform float uPress;
            uniform float uDark; uniform vec2 uRes; varying vec2 vUv;
            float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
            float noise(vec2 p){
              vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
              return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                         mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
            }
            float fbm(vec2 p){
              float v = 0.0; float a = 0.5;
              for (int i = 0; i < 4; i++){ v += a * noise(p); p *= 2.03; a *= 0.5; }
              return v;
            }
            void main(){
              vec2 asp = vec2(uRes.x / uRes.y, 1.0);
              vec2 uv = vUv;
              float n = fbm(uv * asp * 3.0 + vec2(uTime * 0.02, uTime * 0.013));
              float n2 = fbm(uv * asp * 6.5 - vec2(uTime * 0.016, uTime * 0.008));
              vec3 col = mix(mix(vec3(0.90), vec3(1.0), n), mix(vec3(0.04), vec3(0.14), n), uDark);
              float alpha = 0.10 + 0.24 * n + 0.10 * n2;
              float d = distance(uv * asp, uHand * asp);
              float glow = smoothstep(0.55, 0.0, d);
              alpha += glow * (0.04 + uPress * 0.10);
              float ring = smoothstep(0.025, 0.0, abs(d - (0.15 + uPress * 0.12))) * uPress;
              col += ring * 0.3;
              alpha += ring * 0.3;
              float vig = smoothstep(1.25, 0.45, distance(uv, vec2(0.5)));
              gl_FragColor = vec4(col, alpha * (0.55 + 0.45 * vig));
            }`,
        })
      );
      fog.position.z = -7;
      scene.add(fog);

      /* --- lights --- */
      scene.add(new THREE.AmbientLight(0xffffff, 1.1));
      const key = new THREE.DirectionalLight(0xffffff, 2.2);
      key.position.set(6, 8, 10);
      scene.add(key);
      const handLight = new THREE.PointLight(0xffffff, 40, 34, 2);
      handLight.position.set(0, 0, 6);
      scene.add(handLight);

      /* --- floating glass shards --- */
      const world = new THREE.Group();
      scene.add(world);
      const shardMat = new THREE.MeshPhysicalMaterial({
        color: 0xf5f5f2,
        transparent: true,
        opacity: 0.16,
        roughness: 0.12,
        metalness: 0,
        clearcoat: 1,
        clearcoatRoughness: 0.1,
        side: THREE.DoubleSide,
      });
      const edgeMat = new THREE.LineBasicMaterial({
        color: themeRef.current === 'dark' ? 0xcfcfc8 : 0x55554f,
        transparent: true,
        opacity: 0.4,
      });
      const geos = [
        new THREE.IcosahedronGeometry(1, 0),
        new THREE.OctahedronGeometry(1, 0),
        new THREE.TetrahedronGeometry(1, 0),
        new THREE.TorusGeometry(0.8, 0.28, 10, 28),
      ];
      const shards = [];
      const shardCount = mobile ? 9 : 16;
      for (let i = 0; i < shardCount; i++) {
        const geo = geos[i % geos.length];
        const mesh = new THREE.Mesh(geo, shardMat);
        const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 18), edgeMat);
        mesh.add(edges);
        const sc = 0.35 + Math.random() * 1.05;
        mesh.scale.setScalar(sc);
        mesh.position.set(
          (Math.random() - 0.5) * 27,
          (Math.random() - 0.5) * 15,
          -4 + Math.random() * 6
        );
        mesh.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
        world.add(mesh);
        shards.push({
          mesh,
          baseY: mesh.position.y,
          speed: 0.15 + Math.random() * 0.5,
          phase: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.35,
        });
      }

      /* --- dust depth layers --- */
      const dustLayers = [];
      const sprite = (() => {
        const c = document.createElement('canvas');
        c.width = c.height = 64;
        const g = c.getContext('2d');
        const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
        grad.addColorStop(0, 'rgba(255,255,255,1)');
        grad.addColorStop(0.4, 'rgba(255,255,255,0.5)');
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = grad;
        g.fillRect(0, 0, 64, 64);
        return new THREE.CanvasTexture(c);
      })();
      [
        { n: mobile ? 260 : 600, size: 0.13, z: 2 },
        { n: mobile ? 160 : 380, size: 0.24, z: -2 },
      ].forEach(({ n, size, z }) => {
        const pos = new Float32Array(n * 3);
        for (let i = 0; i < n; i++) {
          pos[i * 3] = (Math.random() - 0.5) * 36;
          pos[i * 3 + 1] = (Math.random() - 0.5) * 21;
          pos[i * 3 + 2] = z + (Math.random() - 0.5) * 4;
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        const mat = new THREE.PointsMaterial({
          size,
          map: sprite,
          transparent: true,
          opacity: 0.5,
          depthWrite: false,
          color: themeRef.current === 'dark' ? 0xcfcfc8 : 0x8a8a84,
        });
        const points = new THREE.Points(geo, mat);
        world.add(points);
        dustLayers.push({ points, mat, baseSize: size });
      });

      apiRef.current = {
        setTheme(t) {
          fogUniforms.uDark.value = t === 'dark' ? 1 : 0;
          edgeMat.color.set(t === 'dark' ? 0xcfcfc8 : 0x55554f);
          dustLayers.forEach(({ mat }) => mat.color.set(t === 'dark' ? 0xcfcfc8 : 0x8a8a84));
          shardMat.color.set(t === 'dark' ? 0x2a2a2a : 0xf5f5f2);
        },
      };
      apiRef.current.setTheme(themeRef.current);

      onResize = () => {
        const w = canvas.clientWidth || 1;
        const h = canvas.clientHeight || 1;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        fogUniforms.uRes.value.set(w, h);
      };
      onResize();
      window.addEventListener('resize', onResize);

      let px = 0;
      let py = 0;
      const loop = (t) => {
        if (disposed) return;
        const sim = simRef.current;
        const w = canvas.clientWidth || 1;
        const h = canvas.clientHeight || 1;
        const nx = (sim.hx / w - 0.5) * 2;
        const ny = (sim.hy / h - 0.5) * 2;
        px += (nx - px) * 0.045;
        py += (ny - py) * 0.045;
        const prog = sim.minY < 0 ? Math.min(1, Math.max(0, sim.y / sim.minY)) : 0;
        const time = t * 0.001;

        fogUniforms.uTime.value = time;
        fogUniforms.uHand.value.set(sim.hx / w, 1 - sim.hy / h);
        fogUniforms.uPress.value += (sim.press - fogUniforms.uPress.value) * 0.18;

        world.rotation.y = px * 0.24;
        world.rotation.x = py * 0.15;
        world.position.x = -px * 0.8;
        world.position.y = py * 0.55 + prog * 2.2;
        camera.position.z = 14 - prog * 2.6;
        camera.rotation.z = prog * 0.025;

        handLight.position.set(px * 11, -py * 7, 6);
        handLight.intensity = 40 + sim.press * 90;

        shards.forEach((sh) => {
          sh.mesh.rotation.y += (0.0016 + sh.spin * 0.004) * (1 + sim.press * 2.2);
          sh.mesh.rotation.x += 0.0011 * sh.speed * (1 + sim.press * 1.6);
          sh.mesh.position.y = sh.baseY + Math.sin(time * sh.speed + sh.phase) * 0.45;
        });
        dustLayers.forEach(({ points, mat, baseSize }, i) => {
          points.rotation.y = px * (0.1 + i * 0.08) + time * 0.004 * (i + 1);
          mat.size = baseSize * (1 + sim.press * 0.8);
          mat.opacity = 0.5 + sim.press * 0.3;
        });

        renderer.render(scene, camera);
        if (!reduced) raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    })();
    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      if (onResize) window.removeEventListener('resize', onResize);
      if (renderer) renderer.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[3] h-full w-full"
    />
  );
}

export default function GlassSite() {
  const sceneRef = useRef(null);
  const contentRef = useRef(null);
  const handRef = useRef(null);
  const progressRef = useRef(null);
  const pctRef = useRef(null);
  const sectionRefs = useRef({});
  const [theme, setTheme] = useState('light');
  const [loading, setLoading] = useState(true);
  const [count, setCount] = useState(0);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const sim = useRef({
    tx: -999, ty: -999, hx: -999, hy: -999,
    press: 0, pressTarget: 0,
    y: 0, vy: 0, minY: 0,
    dragging: false, startX: 0, startY: 0, startContentY: 0,
    lastMoveY: 0, lastMoveT: 0, dragDist: 0,
    seenPointer: false, tilt: 0, formHover: false,
    tween: null,
  });

  const measureRef = useRef(() => {});
  measureRef.current = () => {
    const scene = sceneRef.current;
    const content = contentRef.current;
    if (!scene || !content) return;
    const s = sim.current;
    s.minY = Math.min(0, scene.clientHeight - content.scrollHeight);
    if (s.y < s.minY) s.y = s.minY;
    if (s.y > 0) s.y = 0;
  };
  const measure = () => measureRef.current();

  const scrollToId = (id) => {
    const s = sim.current;
    let target = 0;
    if (id !== 'top') {
      const el = sectionRefs.current[id];
      const content = contentRef.current;
      if (!el || !content) return;
      let top = 0;
      let node = el;
      while (node && node !== content) {
        top += node.offsetTop;
        node = node.offsetParent;
      }
      target = Math.max(s.minY, Math.min(0, -(top - 76)));
    }
    s.vy = 0;
    s.tween = gsap.to(s, {
      y: target,
      duration: 1.15,
      ease: 'power4.out',
      overwrite: 'auto',
      onComplete: () => { s.tween = null; },
    });
  };

  /* preloader */
  useEffect(() => {
    const start = performance.now();
    let raf;
    const step = (t) => {
      const p = Math.min(1, (t - start) / 850);
      setCount(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(step);
      else setTimeout(() => setLoading(false), 180);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  /* physics + hand */
  useEffect(() => {
    const scene = sceneRef.current;
    const content = contentRef.current;
    const hand = handRef.current;
    const s = sim.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    measure();
    const t1 = setTimeout(measure, 500);
    const t2 = setTimeout(measure, 1600);
    window.addEventListener('resize', measure);

    s.hx = s.tx = scene.clientWidth * 0.62;
    s.hy = s.ty = scene.clientHeight * 0.44;

    let io = null;
    let ioTimer = null;
    if (!reduced) {
      const revealEls = content.querySelectorAll('.gs-reveal');
      gsap.set(revealEls, { opacity: 0, y: 34 });
      gsap.set(content.querySelectorAll('.gs-title'), { yPercent: 115, rotateX: -72, transformOrigin: '50% 100%' });
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            io.unobserve(e.target);
            const delay = parseFloat(e.target.style.transitionDelay || 0) / 1000;
            gsap.to(e.target, {
              opacity: 1, y: 0, duration: 1, delay, ease: 'power3.out', overwrite: 'auto',
            });
            const title = e.target.querySelector('.gs-title');
            if (title)
              gsap.to(title, { yPercent: 0, rotateX: 0, duration: 1.25, delay: delay + 0.08, ease: 'power4.out' });
            e.target.querySelectorAll('[data-count]').forEach((el) => {
              const end = parseFloat(el.dataset.count);
              const obj = { v: 0 };
              gsap.to(obj, {
                v: end, duration: 1.4, delay, ease: 'power2.out',
                onUpdate: () => { el.textContent = Math.round(obj.v); },
              });
            });
          });
        },
        { threshold: 0.08 }
      );
      ioTimer = setTimeout(() => revealEls.forEach((el) => io.observe(el)), 900);
    }

    let raf;
    let t0 = performance.now();
    const loop = (now) => {
      const dt = Math.min(50, now - t0);
      t0 = now;
      const frame = dt / 16.7;

      if (!s.seenPointer && !reduced) {
        s.tx = scene.clientWidth * 0.62 + Math.sin(now / 1700) * 30;
        s.ty = scene.clientHeight * 0.44 + Math.cos(now / 2200) * 20;
      }

      const follow = reduced ? 1 : s.dragging || s.pressTarget ? 0.42 : 0.19;
      const px = s.hx;
      s.hx += (s.tx - s.hx) * Math.min(1, follow * frame);
      s.hy += (s.ty - s.hy) * Math.min(1, follow * frame);
      s.tilt += (Math.max(-7, Math.min(7, (s.hx - px) * 0.55)) - s.tilt) * 0.08;

      s.press += (s.pressTarget - s.press) * Math.min(1, (reduced ? 1 : 0.24) * frame);
      const p = s.press;

      if (s.tween && s.tween.isActive()) {
        /* gsap owns s.y during nav tweens */
      } else if (!s.dragging) {
        s.y += s.vy * frame;
        s.vy *= Math.pow(0.95, frame);
        if (s.y > 0) { s.y += (0 - s.y) * Math.min(1, 0.14 * frame); s.vy = 0; }
        if (s.y < s.minY) { s.y += (s.minY - s.y) * Math.min(1, 0.14 * frame); s.vy = 0; }
        if (Math.abs(s.vy) < 0.02) s.vy = 0;
      }

      const scale = 0.94 + p * 0.06;
      const dim = s.formHover ? 0.35 : 1;
      hand.style.transform =
        `translate3d(${s.hx.toFixed(1)}px, ${s.hy.toFixed(1)}px, 0) rotate(${s.tilt.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      hand.style.filter = `blur(${(15 - p * 14).toFixed(1)}px)`;
      hand.style.opacity = ((0.46 + p * 0.5) * dim).toFixed(3);
      const skew = reduced ? 0 : Math.max(-2.4, Math.min(2.4, s.vy * -0.055));
      content.style.transform = `translate3d(0, ${s.y.toFixed(1)}px, 0) skewY(${skew.toFixed(3)}deg)`;

      const prog = s.minY < 0 ? Math.min(1, Math.max(0, s.y / s.minY)) : 0;
      if (progressRef.current)
        progressRef.current.style.transform = `scaleX(${prog.toFixed(4)})`;
      if (pctRef.current) pctRef.current.textContent = `${String(Math.round(prog * 100)).padStart(3, '0')}%`;

      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onKey = (e) => {
      if (e.target.matches('input, textarea')) return;
      if (e.key === 'ArrowDown') { if (s.tween) { s.tween.kill(); s.tween = null; } s.vy -= 16; }
      if (e.key === 'ArrowUp') { if (s.tween) { s.tween.kill(); s.tween = null; } s.vy += 16; }
      if (e.key === 'PageDown') { if (s.tween) { s.tween.kill(); s.tween = null; } s.vy -= 46; }
      if (e.key === 'PageUp') { if (s.tween) { s.tween.kill(); s.tween = null; } s.vy += 46; }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t1);
      clearTimeout(t2);
      if (io) io.disconnect();
      if (ioTimer) clearTimeout(ioTimer);
      window.removeEventListener('resize', measure);
      window.removeEventListener('keydown', onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onPointerMove = (e) => {
    const s = sim.current;
    const rect = sceneRef.current.getBoundingClientRect();
    s.tx = e.clientX - rect.left;
    s.ty = e.clientY - rect.top;
    s.seenPointer = true;
    if (!s.dragging) return;
    const dy = e.clientY - s.startY;
    s.dragDist = Math.max(s.dragDist, Math.hypot(e.clientX - s.startX, dy));
    const raw = s.startContentY + dy;
    s.y = raw > 0 ? raw * 0.35 : raw < s.minY ? s.minY + (raw - s.minY) * 0.35 : raw;
    const now = performance.now();
    const dt = Math.max(1, now - s.lastMoveT);
    s.vy = ((e.clientY - s.lastMoveY) / dt) * 16.7;
    s.lastMoveY = e.clientY;
    s.lastMoveT = now;
  };

  const onPointerDown = (e) => {
    if (e.target.closest('input, textarea, select')) return;
    const s = sim.current;
    const rect = sceneRef.current.getBoundingClientRect();
    s.tx = e.clientX - rect.left;
    s.ty = e.clientY - rect.top;
    s.seenPointer = true;
    s.dragging = true;
    s.pressTarget = 1;
    if (s.tween) { s.tween.kill(); s.tween = null; }
    s.startX = e.clientX;
    s.startY = e.clientY;
    s.startContentY = s.y;
    s.lastMoveY = e.clientY;
    s.lastMoveT = performance.now();
    s.dragDist = 0;
    s.vy = 0;
    s.downTarget = e.target;
    sceneRef.current.setPointerCapture?.(e.pointerId);
  };

  const endPress = (e) => {
    const s = sim.current;
    if (!s.dragging) return;
    s.dragging = false;
    s.pressTarget = 0;
    s.vy = Math.max(-46, Math.min(46, s.vy));
    if (s.dragDist < 7 && e && s.downTarget) {
      const link = s.downTarget.closest?.('[data-href]');
      const jump = s.downTarget.closest?.('[data-scroll]');
      if (link) window.open(link.dataset.href, '_blank', 'noopener');
      else if (jump) scrollToId(jump.dataset.scroll);
    }
    s.downTarget = null;
  };

  const onWheel = (e) => {
    const s = sim.current;
    if (s.tween) { s.tween.kill(); s.tween = null; }
    s.vy = Math.max(-46, Math.min(46, s.vy - e.deltaY * 0.09));
  };

  const submit = (e) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `Hello Taha,\n\nName: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.open(`https://wa.me/${profile.whatsapp}?text=${text}`, '_blank');
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const inputCls =
    'w-full border-b border-[var(--g-line)] bg-transparent py-3 text-base font-light outline-none transition-colors placeholder:text-[var(--g-muted)] focus:border-[var(--g-ink)]';
  const btnSolid =
    'inline-block bg-[var(--g-ink)] px-6 py-3.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--g-bg)] shadow-[0_14px_34px_rgba(0,0,0,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_42px_rgba(0,0,0,0.2)] active:translate-y-0 active:scale-[0.98] md:text-[11px]';
  const btnGhost =
    'inline-block border border-[var(--g-ink)] px-6 py-3.5 text-[10px] font-medium uppercase tracking-[0.22em] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--g-ink)] hover:text-[var(--g-bg)] active:translate-y-0 active:scale-[0.98] md:text-[11px]';

  return (
    <div
      data-glass-theme={theme}
      className="glass-site relative h-[100dvh] w-full overflow-hidden bg-[var(--g-bg)] font-light text-[var(--g-ink)]"
      style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      {/* preloader */}
      <div
        className="fixed inset-0 z-[100] flex flex-col justify-between bg-[var(--g-bg)] p-5 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] md:p-12"
        style={{ transform: loading ? 'translateY(0)' : 'translateY(-100%)', pointerEvents: loading ? 'auto' : 'none' }}
      >
        <p className={`${caps} text-[var(--g-muted)]`}>T A H A&nbsp;&nbsp;S I R A J</p>
        <div className="flex items-end justify-between">
          <p className={`${caps} text-[var(--g-muted)]`}>ETCHING THE GLASS</p>
          <p className="text-[18vw] font-light leading-[0.8] md:text-[10vw]">{count}</p>
        </div>
      </div>

      {/* scene: page behind glass + hand */}
      <div
        ref={sceneRef}
        className="absolute inset-0 touch-none select-none overflow-hidden"
        style={{
          cursor: 'none',
          background:
            theme === 'light'
              ? 'radial-gradient(120% 90% at 50% 38%, #f7f7f4 0%, #f1f1ee 55%, #e7e7e2 100%)'
              : 'radial-gradient(120% 90% at 50% 38%, #171717 0%, #111111 55%, #0b0b0b 100%)',
        }}
        onPointerMove={onPointerMove}
        onPointerDown={onPointerDown}
        onPointerUp={endPress}
        onPointerCancel={() => endPress(null)}
        onPointerLeave={() => endPress(null)}
        onWheel={onWheel}
        onContextMenu={(e) => e.preventDefault()}
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              theme === 'light'
                ? 'repeating-linear-gradient(90deg, rgba(17,17,16,0.022) 0 1px, transparent 1px 3px)'
                : 'repeating-linear-gradient(90deg, rgba(242,242,238,0.03) 0 1px, transparent 1px 3px)',
          }}
        />

        <GlassScene3D simRef={sim} theme={theme} />

        {/* draggable page */}
        <div ref={contentRef} className="absolute inset-x-0 top-0 z-[2] will-change-transform">
          {/* HERO */}
          <section className="flex min-h-[100dvh] flex-col px-5 pb-28 pt-28 md:px-12 md:pt-36 lg:px-16">
            <p className={`${caps} gs-reveal text-[var(--g-muted)]`}>
              CREATIVE DEVELOPER · KARACHI, PAKISTAN
            </p>
            <h1
              className="gs-reveal mt-8 max-w-[1150px] font-light leading-[1.04] tracking-[-0.02em] md:mt-12"
              style={{ fontSize: 'clamp(38px, 9.5vw, 110px)', transitionDelay: '80ms' }}
            >
              I make websites you can touch through the glass.
            </h1>
            <div className="mt-auto flex flex-wrap items-end justify-between gap-8 pt-16">
              <p className="gs-reveal max-w-sm text-[15px] leading-relaxed text-[var(--g-muted)]" style={{ transitionDelay: '160ms' }}>
                {profile.tagline}
              </p>
              <div className="gs-reveal flex w-full flex-wrap gap-3 sm:w-auto" style={{ transitionDelay: '220ms' }}>
                <span data-scroll="work" className={`${btnSolid} flex-1 cursor-pointer text-center sm:flex-none`}>EXPLORE WORK</span>
                <span data-scroll="services" className={`${btnGhost} flex-1 cursor-pointer text-center sm:flex-none`}>HOW I WORK</span>
              </div>
            </div>
          </section>

          {/* WORK */}
          <section ref={(el) => (sectionRefs.current.work = el)} className="px-5 pb-28 pt-10 md:px-12 lg:px-16">
            <SectionHead index="01" label="SELECTED WORK" title="Work, pressed flat." />
            <div className="mt-10 md:mt-16">
              {LEGIT_PROJECTS.map((p, i) => (
                <ProjectRow key={p.title} p={p} i={i} measure={measure} />
              ))}
              <div className={hairline} />
            </div>
            <p className={`${caps} mt-8 text-[var(--g-muted)]`}>
              PRESS A PROJECT TO OPEN IT LIVE · {LEGIT_PROJECTS.length} SELECTED
            </p>
          </section>

          {/* ABOUT */}
          <section ref={(el) => (sectionRefs.current.about = el)} className="px-5 pb-28 pt-10 md:px-12 lg:px-16">
            <SectionHead index="02" label="ABOUT" title="Behind the glass." />
            <div className="mt-10 grid gap-12 md:mt-16 lg:grid-cols-[380px_1fr] lg:gap-20">
              <figure className="gs-reveal">
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  onLoad={measure}
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  className="aspect-[4/5] w-full border border-[var(--g-line)] object-cover object-top grayscale"
                />
                <figcaption className={`${caps} mt-4 flex justify-between text-[var(--g-muted)]`}>
                  <span>{profile.name.toUpperCase()}</span>
                  <span>KARACHI, PK</span>
                </figcaption>
              </figure>
              <div>
                <p className="gs-reveal max-w-2xl text-xl font-light leading-relaxed md:text-2xl">
                  {profile.tagline} Currently {experience[0].title} at {experience[0].company} —
                  building full-stack products, Shopify stores and motion-first interfaces.
                </p>
                <p className={`${caps} gs-reveal mt-8 text-[var(--g-muted)]`}>
                  {profile.roles.join(' · ').toUpperCase()}
                </p>
                <div className="gs-reveal mt-12 grid grid-cols-2 gap-y-10 border-t border-[var(--g-line)] pt-10 md:grid-cols-4">
                  {profile.stats.map((s) => (
                    <div key={s.label}>
                      <p className="text-4xl font-light sm:text-5xl md:text-6xl">
                        <span data-count={s.value}>{s.value}</span>
                        <span className="text-[var(--g-muted)]">{s.suffix}</span>
                      </p>
                      <p className={`${caps} mt-2 text-[var(--g-muted)]`}>{s.label.toUpperCase()}</p>
                    </div>
                  ))}
                </div>
                <div className="gs-reveal mt-12 flex flex-wrap gap-3">
                  <span data-href={profile.cv} className={`${btnSolid} cursor-pointer`}>DOWNLOAD CV</span>
                  {socials.map((s) => (
                    <span key={s.label} data-href={s.href} className={`${btnGhost} cursor-pointer`}>
                      {s.label.toUpperCase()}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* SERVICES */}
          <section ref={(el) => (sectionRefs.current.services = el)} className="px-5 pb-28 pt-10 md:px-12 lg:px-16">
            <SectionHead index="03" label="SERVICES" title="What I do." />
            <div className="mt-10 md:mt-16">
              {services.map((s, i) => (
                <div
                  key={s.title}
                  className="gs-reveal grid gap-3 border-t border-[var(--g-line)] py-8 md:grid-cols-[64px_1fr_1fr_auto] md:items-baseline md:gap-10 md:py-10"
                  style={{ transitionDelay: `${(i % 3) * 70}ms` }}
                >
                  <p className={`${caps} text-[var(--g-muted)]`}>{String(i + 1).padStart(2, '0')}</p>
                  <h3 className="min-w-0 break-words text-2xl font-light tracking-[-0.01em] md:text-4xl">{s.title}</h3>
                  <p className="max-w-md text-[15px] leading-relaxed text-[var(--g-muted)]">{s.desc}</p>
                  <p className={`${caps} text-[var(--g-muted)]`}>{s.tags.join(' · ')}</p>
                </div>
              ))}
              <div className={hairline} />
            </div>
          </section>

          {/* JOURNEY */}
          <section className="px-5 pb-28 pt-10 md:px-12 lg:px-16">
            <SectionHead index="04" label="JOURNEY" title="Experience + education." />
            <div className="mt-10 md:mt-16">
              {[
                ...experience.map((e) => ({ ...e, org: e.company, kind: 'WORK' })),
                ...education.map((e) => ({ ...e, org: e.institution, kind: 'STUDY' })),
              ].map((e, i) => (
                <div
                  key={e.title}
                  className="gs-reveal grid gap-2 border-t border-[var(--g-line)] py-8 md:grid-cols-[64px_220px_1fr_1fr] md:gap-10 md:py-9"
                  style={{ transitionDelay: `${(i % 3) * 70}ms` }}
                >
                  <p className={`${caps} text-[var(--g-muted)]`}>{e.kind}</p>
                  <p className={`${caps} text-[var(--g-muted)]`}>{e.period.toUpperCase()}</p>
                  <div>
                    <h3 className="break-words text-xl font-light leading-tight md:text-[28px]">{e.title}</h3>
                    <p className="mt-1 text-sm text-[var(--g-muted)]">{e.org}</p>
                  </div>
                  <p className="max-w-md text-[15px] leading-relaxed text-[var(--g-muted)]">{e.desc}</p>
                </div>
              ))}
              <div className={hairline} />
            </div>
          </section>

          {/* SKILLS */}
          <section className="px-5 pb-28 pt-10 md:px-12 lg:px-16">
            <SectionHead index="05" label="TOOLS" title="Loaded and ready." />
            <div className="mt-10 grid gap-x-16 md:mt-16 md:grid-cols-2">
              {skills.map((s, i) => (
                <div
                  key={s.name}
                  className="gs-reveal flex items-baseline justify-between border-t border-[var(--g-line)] py-4"
                  style={{ transitionDelay: `${(i % 4) * 50}ms` }}
                >
                  <span className="min-w-0 break-words text-lg font-light md:text-2xl">{s.name}</span>
                  <span className={`${caps} text-[var(--g-muted)]`}>{s.level}%</span>
                </div>
              ))}
            </div>
          </section>

          {/* LAB */}
          <section className="px-5 pb-28 pt-10 md:px-12 lg:px-16">
            <SectionHead index="06" label="LAB" title="Experiments." />
            <div className="mt-10 md:mt-16">
              {EXPERIMENTS.map(([title, tags, state], i) => (
                <div
                  key={title}
                  className="gs-reveal grid grid-cols-[auto_1fr_auto] items-baseline gap-5 border-t border-[var(--g-line)] py-5 md:grid-cols-[64px_1fr_auto_auto] md:gap-10"
                  style={{ transitionDelay: `${(i % 3) * 60}ms` }}
                >
                  <p className={`${caps} text-[var(--g-muted)]`}>{String(i + 1).padStart(2, '0')}</p>
                  <h3 className="min-w-0 break-words text-xl font-light md:text-3xl">{title}</h3>
                  <p className={`${caps} hidden text-[var(--g-muted)] md:block`}>{tags}</p>
                  <p className={`${caps} ${state === 'YOU ARE HERE' ? '' : 'text-[var(--g-muted)]'}`}>{state}</p>
                </div>
              ))}
              <div className={hairline} />
            </div>
          </section>

          {/* CONTACT */}
          <section ref={(el) => (sectionRefs.current.contact = el)} className="px-5 pb-16 pt-10 md:px-12 lg:px-16">
            <SectionHead index="07" label="CONTACT" title="Say hello." />
            <div className="mt-10 grid gap-14 md:mt-16 lg:grid-cols-2 lg:gap-24">
              <form
                onSubmit={submit}
                className="gs-reveal"
                onPointerEnter={() => { sim.current.formHover = true; }}
                onPointerLeave={() => { sim.current.formHover = false; }}
                style={{ cursor: 'auto' }}
              >
                <label className={`${caps} text-[var(--g-muted)]`}>YOUR NAME</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Jane Cooper"
                  className={`${inputCls} mb-8 mt-1`}
                />
                <label className={`${caps} text-[var(--g-muted)]`}>YOUR EMAIL</label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="jane@company.com"
                  className={`${inputCls} mb-8 mt-1`}
                />
                <label className={`${caps} text-[var(--g-muted)]`}>THE PROJECT</label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me what we are building..."
                  className={`${inputCls} mt-1 resize-none`}
                />
                <button type="submit" className={`${btnSolid} mt-10 w-full cursor-pointer md:w-auto`}>
                  {sent ? 'SENT — TALK SOON' : 'SEND VIA WHATSAPP'}
                </button>
              </form>
              <div className="gs-reveal" style={{ transitionDelay: '100ms' }}>
                <p className="max-w-md text-xl font-light leading-relaxed">
                  A project, a role, or just a weird idea — write it plainly, it lands on my
                  WhatsApp.
                </p>
                <div className="mt-10">
                  {contactInfo.map((c) => (
                    <div
                      key={c.label}
                      {...(c.href ? { 'data-href': c.href } : {})}
                      className={`flex flex-col gap-1 border-t border-[var(--g-line)] py-5 sm:flex-row sm:items-baseline sm:justify-between ${c.href ? 'cursor-pointer' : ''}`}
                    >
                      <span className={`${caps} text-[var(--g-muted)]`}>{c.label.toUpperCase()}</span>
                      <span className="break-all text-lg font-light md:text-xl">{c.value}</span>
                    </div>
                  ))}
                  <div className={hairline} />
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  {socials.map((s) => (
                    <span key={s.label} data-href={s.href} className={`${btnGhost} cursor-pointer`}>
                      {s.label.toUpperCase()} ↗
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <footer className="mt-24 border-t border-[var(--g-line)] pb-20 pt-6">
              <div className={`${caps} flex flex-wrap items-center justify-between gap-4 text-[var(--g-muted)]`}>
                <span>© 2026 TAHA SIRAJ</span>
                <span className="hidden md:inline">ETCHED BY HAND · BUILT WITH REACT</span>
                <span data-scroll="top" className="cursor-pointer text-[var(--g-ink)]">
                  BACK TO TOP ↑
                </span>
              </div>
            </footer>
          </section>
        </div>

        {/* the hand */}
        <div
          ref={handRef}
          className="pointer-events-none absolute left-0 top-0 z-[5]"
          style={{
            width: 'clamp(200px, 26vw, 350px)',
            aspectRatio: '200 / 250',
            mixBlendMode: 'difference',
            willChange: 'transform, filter, opacity',
            opacity: 0,
          }}
        >
          <div style={{ transform: 'translate(-55.5%, -60.8%)' }} className="h-full w-full">
            <HandShape />
          </div>
        </div>
      </div>

      {/* chrome: header + bottom bar, difference blend so they survive the hand */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 text-white" style={{ mixBlendMode: 'difference' }}>
        <div ref={progressRef} className="h-[2px] origin-left bg-white" style={{ transform: 'scaleX(0)' }} />
        <header className="pointer-events-auto flex items-center justify-between gap-4 px-5 py-5 md:px-12 lg:px-16">
          <button
            onClick={() => scrollToId('top')}
            className="text-[11px] font-medium uppercase tracking-[0.28em] md:text-[12px] md:tracking-[0.35em]"
          >
            Taha&nbsp;&nbsp;Siraj
          </button>
          <nav className="hidden items-center gap-9 md:flex">
            {[
              ['work', 'WORK'],
              ['about', 'ABOUT'],
              ['services', 'SERVICES'],
              ['contact', 'CONTACT'],
            ].map(([id, label]) => (
              <button key={id} onClick={() => scrollToId(id)} className={`${caps} opacity-80 transition-opacity hover:opacity-100`}>
                {label}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-4 md:gap-5">
            <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} className={`${caps} opacity-80 transition-opacity hover:opacity-100`}>
              + {theme === 'light' ? 'DARK' : 'LIGHT'}
            </button>
            <a
              href={`https://wa.me/${profile.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="whitespace-nowrap border border-white px-3 py-2.5 text-[10px] font-medium uppercase tracking-[0.18em] transition-colors hover:bg-white hover:text-black md:px-4 md:text-[11px] md:tracking-[0.22em]"
            >
              BOOK A CALL
            </a>
          </div>
        </header>
        <div className="mx-5 border-t border-white/25 md:mx-12 lg:mx-16" />
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 text-white"
        style={{ mixBlendMode: 'difference' }}
      >
        <div className="mx-5 border-t border-white/25 md:mx-12 lg:mx-16" />
        <div className={`${caps} flex items-center justify-between gap-4 px-5 py-4 md:px-12 lg:px-16`}>
          <span className="hidden sm:inline">MOVE — THE HAND FOLLOWS · PRESS TO TOUCH · DRAG TO SCROLL</span>
          <span className="tracking-[0.16em] sm:hidden">PRESS + DRAG</span>
          <span className="flex items-center gap-5">
            <span className="hidden md:inline">OPEN TO WORK</span>
            <span ref={pctRef}>000%</span>
          </span>
        </div>
      </div>
    </div>
  );
}
