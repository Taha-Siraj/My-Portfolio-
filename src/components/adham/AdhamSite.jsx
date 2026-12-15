import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  profile, socials, skills, experience, projects, services, education,
} from '../../data/content';

gsap.registerPlugin(ScrollTrigger);

const LIME = '#c8ff00';
const clean = (t = '') => t.replace(/—/g, '·').replace(/\s+/g, ' ').trim();
const PROJECT_LINES = {
  AMMIGE: 'A brand from zero. Store, admin, orders. Built and run by one hand.',
  'WAKISSHA School Management System': '500 students. Fees, exams, records. One system, zero chaos.',
  'Product Manager App': 'Stock in. Stock out. Nothing lost in between.',
  'TVS Emerald Auralis · Landing Page': 'Attention in. Leads out. Nothing wasted.',
  OpenCodeShare: 'Share code. No signup. It deletes itself.',
  'Facebook Clone': 'The feed, rebuilt by hand. Pixel by pixel.',
  'Creative Animation Website': 'Motion is meaning. Scroll and see.',
};
const SERVICE_LINES = {
  'Full-Stack Web Apps': 'End to end. Database to pixel.',
  'Shopify Development': 'Stores built to sell, not to decorate.',
  'Scroll & Motion Design': 'Movement with meaning. Nothing random.',
  'REST API Development': 'Clean contracts between machines.',
  'UI/UX & Motion Design': 'Clarity is the design.',
  'Performance & SEO': 'Speed is respect for time.',
};
const LEGIT = projects.filter((p) => p.image);
const NAV = [
  ['Home', 'home'], ['Projects', 'work'], ['About', 'about'],
  ['Services', 'services'], ['Experience', 'journey'], ['Contact', 'contact'],
];

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&display=swap');
.adham { background:#0a0a0a; color:#f5f5f2; font-family:'Satoshi',system-ui,sans-serif; overflow-x:clip; }
.adham ::selection { background:${LIME}; color:#0a0a0a; }
.adham .script { font-family:'Caveat',cursive; color:${LIME}; }
.adham .metal {
  background: linear-gradient(180deg,#ffffff 0%,#d9d9d9 38%,#8f8f8f 55%,#e8e8e8 72%,#ffffff 100%);
  -webkit-background-clip:text; background-clip:text; color:transparent;
}
.adham .grain::after{
  content:''; position:fixed; inset:0; z-index:60; pointer-events:none; opacity:.5; mix-blend-mode:overlay;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.32'/%3E%3C/svg%3E");
}
.adham .blob{
  display:inline-block; vertical-align:baseline; border-radius:58% 42% 55% 45%/48% 56% 44% 52%;
  background:
    radial-gradient(circle at 32% 28%, #ffffff 0%, #e9e9e9 18%, transparent 42%),
    radial-gradient(circle at 72% 78%, ${LIME} 0%, #7fae00 34%, transparent 62%),
    radial-gradient(circle at 50% 50%, #3a3a3a 0%, #101010 78%);
  box-shadow: inset -14px -18px 34px rgba(0,0,0,.85), inset 10px 12px 26px rgba(255,255,255,.55),
    0 0 44px rgba(200,255,0,.35);
  animation: blobMorph 7s ease-in-out infinite;
}
@keyframes blobMorph{
  0%,100%{ border-radius:58% 42% 55% 45%/48% 56% 44% 52%; transform:rotate(-3deg) scale(1); }
  33%{ border-radius:44% 56% 40% 60%/58% 42% 58% 42%; transform:rotate(4deg) scale(1.05); }
  66%{ border-radius:52% 48% 62% 38%/42% 58% 40% 60%; transform:rotate(-6deg) scale(.97); }
}
.adham .selbox{ border:1.5px dashed rgba(255,255,255,.45); cursor:grab; touch-action:pan-y; }
.adham .selbox:active{ cursor:grabbing; }
.adham .handle{ position:absolute; width:11px; height:11px; background:#fff; transform:translate(-50%,-50%); }
.adham .floaty{ animation: floaty 6s ease-in-out infinite; }
@keyframes floaty{ 0%,100%{ transform:translateY(0) rotate(var(--r,0deg)); } 50%{ transform:translateY(-16px) rotate(var(--r,0deg)); } }
.adham .marquee-track{ display:flex; width:max-content; animation: mq 22s linear infinite; }
@keyframes mq{ to{ transform:translateX(-50%); } }
.adham .card{ transition: transform .45s cubic-bezier(.2,.8,.2,1), border-color .45s; }
.adham .card:hover{ transform:translateY(-8px); border-color:rgba(200,255,0,.65) !important; }
.adham .card img{ transition: transform .8s cubic-bezier(.2,.8,.2,1); }
.adham .card:hover img{ transform:scale(1.06); }
.adham input,.adham textarea{ outline:none; }
.adham input:focus,.adham textarea:focus{ border-color:${LIME} !important; }
@media (prefers-reduced-motion: reduce){
  .adham .blob,.adham .floaty,.adham .marquee-track{ animation:none; }
}
`;

function SectionHead({ script, title, id }) {
  return (
    <div id={id} className="ad-reveal scroll-mt-28">
      <p className="script text-4xl leading-none md:text-5xl">{script}</p>
      <h2 className="font-display mt-2 text-5xl font-semibold leading-[0.95] tracking-tight md:text-7xl">
        {title}<span style={{ color: LIME }}>.</span>
      </h2>
    </div>
  );
}

export default function AdhamSite() {
  const rootRef = useRef(null);
  const boxRef = useRef(null);
  const canvasRef = useRef(null);
  const [active, setActive] = useState('home');
  const [form, setForm] = useState({ name: '', email: '', msg: '' });
  const drag = useRef(null);

  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  /* draggable selection box */
  const onBoxDown = (e) => {
    const el = boxRef.current;
    drag.current = { sx: e.clientX, sy: e.clientY, x: gsap.getProperty(el, 'x'), y: gsap.getProperty(el, 'y') };
    el.setPointerCapture(e.pointerId);
  };
  const onBoxMove = (e) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.sx;
    const dy = e.clientY - drag.current.sy;
    gsap.set(boxRef.current, {
      x: Math.max(-160, Math.min(160, drag.current.x + dx)),
      y: Math.max(-90, Math.min(90, drag.current.y + dy)),
      rotate: dx * 0.008,
    });
  };
  const onBoxUp = () => {
    drag.current = null;
    gsap.to(boxRef.current, { x: 0, y: 0, rotate: 0, duration: 1.1, ease: 'elastic.out(1,0.45)' });
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.ad-hero-in', { y: 70, opacity: 0 }, {
        y: 0, opacity: 1, duration: 1.1, stagger: 0.12, ease: 'power4.out', delay: 0.15,
      });
      gsap.utils.toArray('.ad-reveal').forEach((el) => {
        gsap.fromTo(el, { y: 56, opacity: 0 }, {
          y: 0, opacity: 1, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 86%' },
        });
      });
      gsap.utils.toArray('.ad-bar').forEach((el) => {
        gsap.fromTo(el, { scaleX: 0 }, {
          scaleX: 1, transformOrigin: 'left', duration: 1.2, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 92%' },
        });
      });
      gsap.to('#ad-progress', {
        scaleX: 1, ease: 'none',
        scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.3 },
      });
      NAV.forEach(([, id]) => {
        ScrollTrigger.create({
          trigger: `#${id}`, start: 'top 45%', end: 'bottom 45%',
          onToggle: (self) => self.isActive && setActive(id),
        });
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  /* three.js wireframe terrain behind hero */
  useEffect(() => {
    let dead = false; let raf = 0; let renderer = null;
    (async () => {
      try {
        const THREE = await import('three');
        if (dead || !canvasRef.current) return;
        const canvas = canvasRef.current;
        renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
        const scene = new THREE.Scene();
        const cam = new THREE.PerspectiveCamera(58, 1, 0.1, 100);
        cam.position.set(0, 3.4, 9); cam.lookAt(0, 0, 0);
        const geo = new THREE.PlaneGeometry(26, 14, 72, 36);
        const mat = new THREE.MeshBasicMaterial({ color: 0xc8ff00, wireframe: true, transparent: true, opacity: 0.07 });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.rotation.x = -Math.PI / 2.35; mesh.position.y = -2.6;
        scene.add(mesh);
        const pos = geo.attributes.position;
        const base = pos.array.slice();
        const resize = () => {
          const w = canvas.clientWidth || 1; const h = canvas.clientHeight || 1;
          renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
        };
        resize(); window.addEventListener('resize', resize);
        const t0 = performance.now();
        const loop = () => {
          if (dead) return;
          const t = (performance.now() - t0) / 1000;
          for (let i = 0; i < pos.count; i++) {
            const x = base[i * 3]; const y = base[i * 3 + 1];
            pos.array[i * 3 + 2] = Math.sin(x * 0.55 + t * 0.9) * 0.42 + Math.cos(y * 0.7 + t * 0.6) * 0.34;
          }
          pos.needsUpdate = true;
          renderer.render(scene, cam);
          raf = requestAnimationFrame(loop);
        };
        loop();
        canvas._cleanup = () => { window.removeEventListener('resize', resize); };
      } catch { /* terrain is decoration */ }
    })();
    return () => {
      dead = true; cancelAnimationFrame(raf);
      canvasRef.current?._cleanup?.();
      renderer?.dispose();
    };
  }, []);

  const sendWa = () => {
    const text = `Assalamualaikum Taha, main ${form.name || '...'} (${form.email || 'no email'}). ${form.msg}`;
    window.open(`https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const floatIcons = skills.slice(0, 8);
  const iconPos = [
    'left-[6%] top-[16%]', 'left-[13%] top-[64%]', 'left-[3%] top-[42%]',
    'right-[7%] top-[18%]', 'right-[4%] top-[46%]', 'right-[14%] top-[68%]',
    'left-[24%] top-[12%]', 'right-[25%] top-[10%]',
  ];

  return (
    <div ref={rootRef} className="adham grain relative min-h-screen">
      <style>{CSS}</style>
      <div id="ad-progress" className="fixed left-0 top-0 z-[70] h-[3px] w-full origin-left scale-x-0" style={{ background: LIME }} />

      {/* header */}
      <header className="fixed inset-x-0 top-0 z-50 backdrop-blur-md" style={{ background: 'rgba(10,10,10,.55)' }}>
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-5 py-4 md:px-12">
          <button onClick={() => go('home')} className="font-display text-3xl font-bold leading-none" aria-label="Home">
            T<span style={{ color: LIME }}>S</span>
          </button>
          <nav className="hidden items-center gap-9 md:flex">
            {NAV.map(([label, id]) => (
              <button key={id} onClick={() => go(id)} className="relative pb-1 text-[15px] font-medium text-white/85 transition hover:text-white">
                {label}
                {active === id && (
                  <span className="absolute -bottom-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full" style={{ background: LIME }} />
                )}
              </button>
            ))}
          </nav>
          <button
            onClick={() => go('contact')}
            className="rounded-full border border-white/35 px-5 py-2.5 text-sm font-semibold transition hover:border-transparent hover:text-black"
            onMouseEnter={(e) => { e.currentTarget.style.background = LIME; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
          >
            Let&apos;s talk ↗
          </button>
        </div>
      </header>

      {/* hero */}
      <section id="home" className="relative flex min-h-svh flex-col overflow-hidden pt-28">
        <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />
        <div className="pointer-events-none absolute left-1/2 top-1/3 h-[520px] w-[820px] -translate-x-1/2 rounded-full opacity-[0.14] blur-[130px]" style={{ background: LIME }} />
        {floatIcons.map((s, i) => {
          const Icon = s.icon;
          return (
            <span key={s.name} className={`floaty pointer-events-none absolute z-0 hidden md:block ${iconPos[i]}`}
              style={{ '--r': `${(i % 3 - 1) * 9}deg`, animationDelay: `${i * 0.55}s`, color: i % 3 === 0 ? LIME : 'rgba(255,255,255,.4)' }}>
              <Icon size={i % 2 ? 40 : 52} />
            </span>
          );
        })}

        <div className="relative z-10 mx-auto flex w-full max-w-[1500px] flex-1 flex-col items-center justify-center px-5 md:px-12">
          <div
            ref={boxRef}
            className="selbox ad-hero-in relative w-full max-w-[1150px] px-4 py-10 sm:px-10 md:py-14"
            onPointerDown={onBoxDown} onPointerMove={onBoxMove} onPointerUp={onBoxUp} onPointerCancel={onBoxUp}
          >
            {['0% 0%', '50% 0%', '100% 0%', '0% 50%', '100% 50%', '0% 100%', '50% 100%', '100% 100%'].map((p) => {
              const [l, t] = p.split(' ');
              return <span key={p} className="handle" style={{ left: l, top: t }} />;
            })}
            <p className="text-base font-semibold sm:text-xl md:text-2xl">
              MERN Developer <span style={{ color: LIME }}>&amp;</span> Creative Builder
            </p>
            <h1 className="font-display mt-1 whitespace-nowrap text-[13.5vw] font-bold leading-[0.95] tracking-tight lg:text-[11.5rem]">
              <span className="metal">Portf</span>
              <span className="blob mx-[0.02em] h-[0.62em] w-[0.62em]" aria-hidden="true" />
              <span className="metal">lio</span>
            </h1>
            <p className="script pointer-events-none absolute -bottom-4 right-2 -rotate-3 text-5xl leading-none sm:text-6xl md:-bottom-7 md:right-10 md:text-7xl">
              Taha Siraj
            </p>
            <span className="pointer-events-none absolute -bottom-9 right-0 flex items-center gap-1 md:-right-14 md:bottom-2">
              <span className="text-lg leading-none">➤</span>
              <span className="rounded-md px-2.5 py-1 text-xs font-bold text-black" style={{ background: LIME }}>Drag me</span>
            </span>
          </div>

          <p className="ad-hero-in mt-16 max-w-xl text-center text-base text-white/65 md:text-lg">
            Code is thought made touchable. I build the touch. Karachi, Pakistan.
          </p>
          <div className="ad-hero-in mt-8 flex flex-wrap items-center justify-center gap-4">
            <button onClick={() => go('work')} className="rounded-full px-8 py-4 text-base font-bold text-black transition hover:scale-[1.04]" style={{ background: LIME }}>
              View projects ↓
            </button>
            <a href={profile.cv} download className="rounded-full border border-white/35 px-8 py-4 text-base font-semibold transition hover:border-white">
              Download CV ↓
            </a>
          </div>
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-[1500px] items-center justify-between px-5 pb-8 md:px-12">
          <div className="flex gap-5">
            {socials.map((s) => {
              const Icon = s.icon;
              return (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="text-white/75 transition hover:text-white">
                  <Icon size={21} />
                </a>
              );
            })}
          </div>
          <p className="hidden text-sm text-white/60 sm:block">◉ Scroll to explore</p>
          <p className="text-sm font-semibold" style={{ color: LIME }}>Open to work</p>
        </div>
      </section>

      {/* marquee */}
      <div className="overflow-hidden py-4" style={{ background: LIME }}>
        <div className="marquee-track font-display text-xl font-bold uppercase tracking-wide text-black md:text-2xl">
          {[0, 1].map((n) => (
            <span key={n} className="flex shrink-0">
              {['Truth', 'Craft', 'Code', 'Clarity', 'Motion', 'Open to work'].map((w) => (
                <span key={w} className="mx-6 flex items-center gap-12">{w}<span>✦</span></span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* work */}
      <section className="mx-auto max-w-[1500px] px-5 py-24 md:px-12 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead id="work" script="Proof, not promises" title="Selected Projects" />
          <a href={profile.github} target="_blank" rel="noreferrer" className="ad-reveal text-sm font-semibold underline-offset-4 hover:underline" style={{ color: LIME }}>
            GitHub profile ↗
          </a>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {LEGIT.map((p, i) => (
            <a
              key={p.title} href={p.liveLink} target="_blank" rel="noreferrer"
              className="card ad-reveal group overflow-hidden rounded-3xl border border-white/12 bg-white/[0.03]"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img src={p.image} alt={clean(p.title)} loading="lazy" className="h-full w-full object-cover" />
                <span className="absolute left-4 top-4 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-black" style={{ background: LIME }}>
                  {i === 0 ? 'Featured project' : `Project 0${i + 1}`}
                </span>
                <span className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-black/70 text-lg opacity-0 transition group-hover:opacity-100">↗</span>
              </div>
              <div className="p-6 md:p-8">
                <h3 className="font-display text-2xl font-semibold md:text-3xl">{clean(p.title)}</h3>
                <p className="mt-2 text-white/60">{PROJECT_LINES[clean(p.title)] || clean(p.description)}</p>
                <p className="mt-4 text-xs font-bold uppercase tracking-[0.18em]" style={{ color: LIME }}>
                  {(p.tech || []).join(' · ')}
                </p>
              </div>
            </a>
          ))}
        </div>
        <p className="script ad-reveal mt-20 text-center text-4xl md:text-5xl">What is built well needs no decoration.</p>
      </section>

      {/* about */}
      <section className="mx-auto max-w-[1500px] px-5 py-10 md:px-12 md:py-16">
        <SectionHead id="about" script="The hand behind the glass" title="About me" />
        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <div className="ad-reveal">
            <p className="text-2xl font-medium leading-snug md:text-[2rem]">
              Interfaces should tell the truth. Fast. Clear. Honest.{' '}
              <span style={{ color: LIME }}>Currently at {experience[0].company}.</span>
            </p>
            <p className="mt-6 max-w-lg text-white/60">
              Full stack products, Shopify stores and motion first interfaces. Seen through glass, felt through code.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href={profile.cv} download className="rounded-full px-7 py-3.5 font-bold text-black transition hover:scale-[1.04]" style={{ background: LIME }}>
                Download CV ↓
              </a>
              <button onClick={() => go('contact')} className="rounded-full border border-white/35 px-7 py-3.5 font-semibold transition hover:border-white">
                Let&apos;s talk ↗
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-5">
            {profile.stats.map((s) => (
              <div key={s.label} className="ad-reveal rounded-3xl border border-white/12 bg-white/[0.03] p-7">
                <p className="font-display text-5xl font-bold md:text-6xl" style={{ color: LIME }}>
                  {s.value}{s.suffix}
                </p>
                <p className="mt-2 text-sm font-semibold uppercase tracking-widest text-white/55">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* services */}
      <section className="mx-auto max-w-[1500px] px-5 py-24 md:px-12 md:py-32">
        <SectionHead id="services" script="What I practice" title="Services" />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <div key={s.title} className="card ad-reveal rounded-3xl border border-white/12 bg-white/[0.03] p-8">
              <p className="font-display text-lg font-bold" style={{ color: LIME }}>0{i + 1}</p>
              <h3 className="font-display mt-4 text-2xl font-semibold">{s.title}</h3>
              <p className="mt-3 text-white/60">{SERVICE_LINES[s.title] || clean(s.desc)}</p>
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-white/45">{(s.tags || []).join(' · ')}</p>
            </div>
          ))}
        </div>
        <p className="script ad-reveal mt-20 text-center text-4xl md:text-5xl">Clarity is kindness.</p>
      </section>

      {/* journey */}
      <section className="mx-auto max-w-[1500px] px-5 py-10 md:px-12 md:py-16">
        <SectionHead id="journey" script="The path so far" title="Experience" />
        <div className="mt-14 grid gap-14 lg:grid-cols-2">
          <div>
            {experience.map((e) => (
              <div key={e.title} className="ad-reveal border-l-2 border-white/12 py-2 pl-7" style={{ borderColor: 'rgba(255,255,255,.12)' }}>
                <p className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: LIME }}>{clean(e.period)}</p>
                <h3 className="font-display mt-2 text-2xl font-semibold">{e.title}</h3>
                <p className="mt-1 font-medium text-white/70">{e.company} · {e.location}</p>
                <p className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-white/45">{(e.tech || []).join(' · ')}</p>
              </div>
            ))}
          </div>
          <div>
            <p className="script ad-reveal text-4xl">Education</p>
            {education.map((e) => (
              <div key={e.title} className="ad-reveal mt-6 border-l-2 py-2 pl-7" style={{ borderColor: 'rgba(255,255,255,.12)' }}>
                <p className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: LIME }}>{clean(e.period)}</p>
                <h3 className="font-display mt-2 text-xl font-semibold">{e.title}</h3>
                <p className="mt-1 text-white/70">{e.institution}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* skills */}
      <section className="mx-auto max-w-[1500px] px-5 py-24 md:px-12 md:py-32">
        <SectionHead script="Instruments" title="Skills" />
        <div className="mt-14 grid gap-x-14 gap-y-7 sm:grid-cols-2">
          {skills.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.name} className="ad-reveal">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-3 font-semibold"><Icon size={20} style={{ color: LIME }} />{s.name}</span>
                  <span className="font-display font-bold" style={{ color: LIME }}>{s.level}%</span>
                </div>
                <div className="mt-2.5 h-[5px] overflow-hidden rounded-full bg-white/10">
                  <div className="ad-bar h-full rounded-full" style={{ width: `${s.level}%`, background: LIME }} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* contact */}
      <section className="mx-auto max-w-[1500px] px-5 pb-28 pt-6 md:px-12">
        <SectionHead id="contact" script="Say the true thing" title="Let's talk" />
        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <div className="ad-reveal">
            <p className="text-2xl font-medium leading-snug md:text-[2rem]">
              Words become work. <span style={{ color: LIME }}>Start with one message.</span>
            </p>
            <div className="mt-9 space-y-4 text-lg">
              <p><span className="text-white/45">Email · </span><a className="font-semibold hover:underline" href={`mailto:${profile.email}`}>{profile.email}</a></p>
              <p><span className="text-white/45">WhatsApp · </span><a className="font-semibold hover:underline" href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noreferrer">+92 308 3067081</a></p>
              <p><span className="text-white/45">Location · </span><span className="font-semibold">{profile.location}</span></p>
            </div>
            <div className="mt-9 flex gap-5">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 transition hover:border-transparent hover:text-black"
                    onMouseEnter={(e) => { e.currentTarget.style.background = LIME; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}>
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
          </div>
          <div className="ad-reveal rounded-3xl border border-white/12 bg-white/[0.03] p-7 md:p-9">
            <label className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">Your name</label>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="mt-2 w-full rounded-xl border border-white/15 bg-black/50 px-4 py-3.5" placeholder="Name" />
            <label className="mt-6 block text-xs font-bold uppercase tracking-[0.2em] text-white/50">Your email</label>
            <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="mt-2 w-full rounded-xl border border-white/15 bg-black/50 px-4 py-3.5" placeholder="you@email.com" />
            <label className="mt-6 block text-xs font-bold uppercase tracking-[0.2em] text-white/50">The project</label>
            <textarea value={form.msg} onChange={(e) => setForm({ ...form, msg: e.target.value })} rows={4}
              className="mt-2 w-full resize-none rounded-xl border border-white/15 bg-black/50 px-4 py-3.5" placeholder="What are we building?" />
            <button onClick={sendWa} className="mt-7 w-full rounded-full py-4 text-base font-bold text-black transition hover:scale-[1.02]" style={{ background: LIME }}>
              Send via WhatsApp ↗
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1500px] flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-white/50 md:px-12">
          <p className="font-display text-xl font-bold text-white">T<span style={{ color: LIME }}>S</span></p>
          <p>Seen through glass. Felt through code.</p>
          <p>© {new Date().getFullYear()} Taha Siraj · Karachi</p>
        </div>
      </footer>
    </div>
  );
}
