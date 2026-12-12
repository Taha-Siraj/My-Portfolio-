import React, { useEffect, useRef, useState } from 'react';

/* EXP :: ETCHED GLASS HAND
   A shadowed hand lives behind frosted glass and tracks the cursor.
   Press: it flattens against the glass, sharpening into crisp black,
   and the typography flips contrast wherever the fingers touch
   (white hand + mix-blend-mode: difference over ink on paper).
   Drag while pressed: the page itself moves, with inertia. */

const LINES = [
  { text: 'TAHA SIRAJ', note: '01 :: NAME', align: 'left' },
  { text: 'CREATIVE', note: '02 :: ROLE', align: 'right', outline: true },
  { text: 'DEVELOPER', note: '03 :: CRAFT', align: 'left' },
  { text: 'REACT × GSAP', note: '04 :: STACK', align: 'right' },
  { text: 'MERN STACK', note: '05 :: BUILD', align: 'left', outline: true },
  { text: 'MOTION FIRST', note: '06 :: RULE', align: 'right' },
  { text: 'KARACHI, PK', note: '07 :: BASE', align: 'left' },
  { text: 'OPEN TO WORK', note: '08 :: STATUS', align: 'right', outline: true },
];

/* stylized open hand, palm to viewer, built from capsules.
   viewBox 200x250, palm centre anchor at (111, 152). */
function HandShape() {
  return (
    <svg viewBox="0 0 200 250" className="block h-full w-full" aria-hidden="true">
      <g fill="#ffffff">
        {/* thumb */}
        <rect x="34" y="100" width="28" height="96" rx="14" transform="rotate(-32 56 190)" />
        {/* fingers */}
        <rect x="56" y="40" width="25" height="92" rx="12.5" transform="rotate(-5 68 130)" />
        <rect x="87" y="24" width="26" height="108" rx="13" />
        <rect x="119" y="34" width="25" height="98" rx="12.5" transform="rotate(4 131 130)" />
        <rect x="149" y="60" width="21" height="74" rx="10.5" transform="rotate(8 159 132)" />
        {/* palm + wrist */}
        <rect x="50" y="98" width="122" height="116" rx="42" />
        <rect x="76" y="192" width="70" height="52" rx="16" />
      </g>
    </svg>
  );
}

export default function GlassHand({ onClose }) {
  const sceneRef = useRef(null);
  const contentRef = useRef(null);
  const handRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const [hint, setHint] = useState(true);

  const sim = useRef({
    tx: -999, ty: -999, // pointer target
    hx: -999, hy: -999, // hand position
    press: 0, pressTarget: 0,
    y: 0, vy: 0, minY: 0,
    dragging: false, startY: 0, startContentY: 0,
    lastMoveY: 0, lastMoveT: 0, dragDist: 0,
    seenPointer: false, tilt: 0,
  });

  useEffect(() => {
    const scene = sceneRef.current;
    const content = contentRef.current;
    const hand = handRef.current;
    const s = sim.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const measure = () => {
      s.minY = Math.min(0, scene.clientHeight - content.scrollHeight);
      if (s.y < s.minY) s.y = s.minY;
      if (s.y > 0) s.y = 0;
    };
    measure();
    window.addEventListener('resize', measure);

    // hand starts resting mid-glass, diffused, until the pointer shows up
    s.hx = s.tx = scene.clientWidth * 0.58;
    s.hy = s.ty = scene.clientHeight * 0.46;

    const raf0 = requestAnimationFrame(() => setMounted(true));

    let raf;
    let t0 = performance.now();
    const loop = (now) => {
      const dt = Math.min(50, now - t0);
      t0 = now;
      const frame = dt / 16.7;

      // idle drift before first pointer (touch devices see a living scene)
      if (!s.seenPointer && !reduced) {
        s.tx = scene.clientWidth * 0.58 + Math.sin(now / 1600) * 26;
        s.ty = scene.clientHeight * 0.46 + Math.cos(now / 2100) * 18;
      }

      const follow = reduced ? 1 : s.dragging || s.pressTarget ? 0.38 : 0.16;
      const px = s.hx;
      s.hx += (s.tx - s.hx) * Math.min(1, follow * frame);
      s.hy += (s.ty - s.hy) * Math.min(1, follow * frame);
      const vx = s.hx - px;
      s.tilt += (Math.max(-7, Math.min(7, vx * 0.55)) - s.tilt) * 0.08;

      s.press += (s.pressTarget - s.press) * Math.min(1, (reduced ? 1 : 0.2) * frame);
      const p = s.press;

      if (!s.dragging) {
        s.y += s.vy * frame;
        s.vy *= Math.pow(0.94, frame);
        if (s.y > 0) { s.y += (0 - s.y) * Math.min(1, 0.14 * frame); s.vy = 0; }
        if (s.y < s.minY) { s.y += (s.minY - s.y) * Math.min(1, 0.14 * frame); s.vy = 0; }
        if (Math.abs(s.vy) < 0.02) s.vy = 0;
      }

      const scale = 0.94 + p * 0.06;
      hand.style.transform =
        `translate3d(${s.hx.toFixed(1)}px, ${s.hy.toFixed(1)}px, 0) rotate(${s.tilt.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      hand.style.filter = `blur(${(16 - p * 15).toFixed(1)}px)`;
      hand.style.opacity = (0.5 + p * 0.46).toFixed(3);
      content.style.transform = `translate3d(0, ${s.y.toFixed(1)}px, 0)`;

      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowDown') s.vy -= 14;
      if (e.key === 'ArrowUp') s.vy += 14;
    };
    window.addEventListener('keydown', onKey);

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(raf0);
      window.removeEventListener('resize', measure);
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const onPointerMove = (e) => {
    const s = sim.current;
    const rect = sceneRef.current.getBoundingClientRect();
    s.tx = e.clientX - rect.left;
    s.ty = e.clientY - rect.top;
    s.seenPointer = true;
    if (!s.dragging) return;
    const dy = e.clientY - s.startY;
    s.dragDist = Math.max(s.dragDist, Math.abs(dy));
    const raw = s.startContentY + dy;
    s.y = raw > 0 ? raw * 0.35 : raw < s.minY ? s.minY + (raw - s.minY) * 0.35 : raw;
    const now = performance.now();
    const dt = Math.max(1, now - s.lastMoveT);
    s.vy = ((e.clientY - s.lastMoveY) / dt) * 16.7;
    s.lastMoveY = e.clientY;
    s.lastMoveT = now;
    if (s.dragDist > 30) setHint(false);
  };

  const onPointerDown = (e) => {
    const s = sim.current;
    const rect = sceneRef.current.getBoundingClientRect();
    s.tx = e.clientX - rect.left;
    s.ty = e.clientY - rect.top;
    s.seenPointer = true;
    s.dragging = true;
    s.pressTarget = 1;
    s.startY = e.clientY;
    s.startContentY = s.y;
    s.lastMoveY = e.clientY;
    s.lastMoveT = performance.now();
    s.dragDist = 0;
    s.vy = 0;
    sceneRef.current.setPointerCapture?.(e.pointerId);
  };

  const endPress = () => {
    const s = sim.current;
    if (!s.dragging) return;
    s.dragging = false;
    s.pressTarget = 0;
    s.vy = Math.max(-42, Math.min(42, s.vy));
  };

  const onWheel = (e) => {
    const s = sim.current;
    s.vy = Math.max(-42, Math.min(42, s.vy - e.deltaY * 0.09));
    setHint(false);
  };

  return (
    <div
      ref={sceneRef}
      role="dialog"
      aria-label="Etched glass hand experiment"
      className="fixed inset-0 z-[60] touch-none select-none overflow-hidden text-[#141414] transition-opacity duration-500"
      style={{
        opacity: mounted ? 1 : 0,
        cursor: 'none',
        background:
          'radial-gradient(120% 90% at 50% 38%, #f1efe8 0%, #e7e4db 55%, #dbd7cb 100%)',
      }}
      onPointerMove={onPointerMove}
      onPointerDown={onPointerDown}
      onPointerUp={endPress}
      onPointerCancel={endPress}
      onPointerLeave={endPress}
      onWheel={onWheel}
      onContextMenu={(e) => e.preventDefault()}
    >
      {/* brushed-glass texture */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'repeating-linear-gradient(90deg, rgba(20,20,20,0.028) 0 1px, transparent 1px 3px)',
        }}
      />
      {/* etched pane edge */}
      <div className="pointer-events-none absolute inset-3 border border-black/15 md:inset-5" />

      {/* draggable typography page */}
      <div ref={contentRef} className="absolute inset-x-0 top-0 will-change-transform">
        <div
          className="px-7 pb-[16vh] pt-[15vh] transition-all duration-700 ease-out md:px-16"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(36px)',
          }}
        >
          {LINES.map((l) => (
            <div key={l.text} className="border-t border-black/15 py-[2.2vh]">
              <p
                className={`mono text-[10px] tracking-[0.3em] text-black/50 ${
                  l.align === 'right' ? 'text-right' : ''
                }`}
              >
                {l.note}
              </p>
              <h3
                className={`whitespace-nowrap font-bold uppercase leading-[0.95] tracking-tight ${
                  l.align === 'right' ? 'text-right' : ''
                }`}
                style={{
                  fontSize: 'clamp(34px, 10vw, 148px)',
                  ...(l.outline
                    ? { color: 'transparent', WebkitTextStroke: '2px #141414' }
                    : {}),
                }}
              >
                {l.text}
              </h3>
            </div>
          ))}
          <p className="mono pt-[3vh] text-center text-[10px] tracking-[0.3em] text-black/45">
            END OF GLASS :: EXP. 01
          </p>
        </div>
      </div>

      {/* the hand behind the glass */}
      <div
        ref={handRef}
        className="pointer-events-none absolute left-0 top-0 z-[5]"
        style={{
          width: 'clamp(210px, 27vw, 330px)',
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

      {/* chrome */}
      <div className="absolute left-7 top-7 z-10 md:left-10 md:top-9">
        <p className="mono text-[10px] tracking-[0.3em] text-black/55">EXP. 01 :: ETCHED GLASS</p>
        <p className="mono mt-1 text-[10px] tracking-[0.3em] text-black/40">
          HAND BEHIND THE SCREEN
        </p>
      </div>
      <button
        onClick={onClose}
        onPointerDown={(e) => e.stopPropagation()}
        aria-label="Close experiment, back to lab"
        className="mono absolute right-7 top-7 z-10 border border-black/60 px-4 py-2 text-[11px] tracking-[0.25em] transition-colors hover:bg-black hover:text-[#f1efe8] md:right-10 md:top-9"
        style={{ cursor: 'pointer' }}
      >
        ← LAB
      </button>
      <p
        className="mono pointer-events-none absolute bottom-8 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap border border-black/40 bg-[#f1efe8]/85 px-4 py-2 text-[11px] tracking-[0.3em] text-black/70 transition-opacity duration-500"
        style={{ opacity: hint ? 1 : 0 }}
      >
        PRESS + DRAG — THE GLASS MOVES
      </p>
    </div>
  );
}
