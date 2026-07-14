import React, { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import '../assets/style/style.css';

// ── Images ────────────────────────────────────────────────────────────────────
import d1 from '../assets/images/d1.png';
import d2 from '../assets/images/d2.png';
import d4 from '../assets/images/d4.png';
import goldshoe  from '../assets/images/goldshoe.png';
import bluebag   from '../assets/images/bluebag.png';
import redbag    from '../assets/images/redbag.png';
import redshoe   from '../assets/images/redshoe.png';
import blackshoe from '../assets/images/blackshoe.png';
import blackhat  from '../assets/images/blackhat.png';

// ── Collections ───────────────────────────────────────────────────────────────
const GOLDEN_BG = '#e8c97a';
const GOLDEN_BG_GRAD = 'linear-gradient(160deg,#f7e8c8 0%,#e8c07a 100%)';

const COLS = [
  {
    title: 'LUXE',
    
    subtitle: 'COLLECTION',
    label: 'Collection 01',
    tagline: 'Bold. Bright. Unstoppable.',
    desc: 'Power dressing redefined with statement silhouettes and vibrant hues.',
    bg: GOLDEN_BG,
    bgGrad: GOLDEN_BG_GRAD,
    accent: '#b87c1a',
    textColor: '#2c1500',
    model: d1,
    products: [
      { img: goldshoe, name: 'Gold Heel',  price: '₹15,999', tag: 'NEW' },
      { img: bluebag,  name: 'Azure Tote', price: '₹20,499', tag: 'HOT' },
    ],
  },
  {
    title: 'EDGE',
    
    subtitle: 'COLLECTION',
    label: 'Collection 02',
    tagline: 'Refined. Relaxed. Radiant.',
    desc: 'Casual sophistication meets urban energy — versatile pieces for the modern woman.',
    bg: GOLDEN_BG,
    bgGrad: GOLDEN_BG_GRAD,
    accent: '#c0392b',
    textColor: '#2c1a0e',
    model: d2,
    products: [
      { img: redbag,  name: 'Crimson Duffel', price: '₹18,299', tag: 'SALE' },
      { img: redshoe, name: 'Red Runner',      price: '₹13,499', tag: 'NEW'  },
    ],
  },
  {
    title: 'NOIR',
    
    subtitle: 'COLLECTION',
    label: 'Collection 03',
    tagline: 'Dark. Daring. Distinct.',
    desc: 'Street-meets-chic editorial looks that blur the line between fashion and raw attitude.',
    bg: GOLDEN_BG,
    bgGrad: GOLDEN_BG_GRAD,
    accent: '#5c4a2a',
    textColor: '#2c1500',
    model: d4,
    products: [
      { img: blackshoe, name: 'Combat Boot', price: '₹22,999', tag: 'EXCL' },
      { img: blackhat,  name: 'Noir Fedora', price: '₹11,299', tag: 'NEW'  },
    ],
  },
];

const N = COLS.length;
const AUTO_INTERVAL = 4500; // ms between auto slides

// ── helpers ───────────────────────────────────────────────────────────────────
function nextIdx(i) { return (i + 1) % N; }

// ── Home ──────────────────────────────────────────────────────────────────────
export default function Home() {
  const [loaded,  setLoaded]  = useState(false);
  const [current, setCurrent] = useState(0);

  const animLock  = useRef(false);
  const timerRef  = useRef(null);

  // ── DOM refs ──────────────────────────────────────────────────────────────
  const wrapRef      = useRef(null);   // whole section
  const bgRef        = useRef(null);

  // Main model slots (A & B alternate)
  const mainARef     = useRef(null);
  const mainBRef     = useRef(null);
  const activeIsA    = useRef(true);

  // Vertical stripe bars
  const vBarsRef     = useRef([]);

  // Text panel
  const wordRef      = useRef(null);
  const titleRef     = useRef(null);
  const labelRef     = useRef(null);
  const taglineRef   = useRef(null);
  const descRef      = useRef(null);

  // Left "Next" panel
  const nextThumbRef = useRef(null);
  const nextLabelRef = useRef(null);
  const nextDescRef  = useRef(null);
  const nextPanelRef = useRef(null);

  // Right cards
  const card0Ref     = useRef(null);
  const card1Ref     = useRef(null);

  // Progress bar
  const progressRef  = useRef(null);
  const progressTl   = useRef(null);

  // ── Preload ───────────────────────────────────────────────────────────────
  useEffect(() => {
    const srcs = [d1, d2, d4, goldshoe, bluebag, redbag, redshoe, blackshoe, blackhat];
    let n = 0;
    srcs.forEach(src => {
      const img = new Image();
      img.onload = img.onerror = () => { if (++n === srcs.length) setLoaded(true); };
      img.src = src;
    });
  }, []);

  // ── Start progress bar animation ──────────────────────────────────────────
  const startProgress = useCallback(() => {
    if (!progressRef.current) return;
    if (progressTl.current) progressTl.current.kill();
    gsap.set(progressRef.current, { scaleX: 0, transformOrigin: 'left center' });
    progressTl.current = gsap.to(progressRef.current, {
      scaleX: 1,
      duration: AUTO_INTERVAL / 1000,
      ease: 'none',
    });
  }, []);

  // ── Entrance animation ────────────────────────────────────────────────────
  useEffect(() => {
    if (!loaded) return;

    const mainA = mainARef.current;
    const texts = [wordRef, titleRef, labelRef, taglineRef, descRef].map(r => r.current);

    gsap.set(mainA,  { opacity: 0, scale: 0.92, x: 60 });
    gsap.set(mainBRef.current, { opacity: 0 });
    gsap.set(texts,  { opacity: 0, y: 40 });
    gsap.set([card0Ref.current, card1Ref.current], { opacity: 0, x: 50, scale: 0.9 });
    gsap.set(nextPanelRef.current, { opacity: 0, x: -30 });

    const tl = gsap.timeline({ onComplete: startProgress });
    tl.to(mainA,  { opacity: 1, scale: 1, x: 0, duration: 1.1, ease: 'power3.out' }, 0.2)
      .to(texts,  { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out' }, 0.4)
      .to([card0Ref.current, card1Ref.current], {
          opacity: 1, x: 0, scale: 1, duration: 0.65, stagger: 0.12, ease: 'back.out(1.4)',
        }, 0.7)
      .to(nextPanelRef.current, { opacity: 1, x: 0, duration: 0.5, ease: 'power3.out' }, 0.85);
  }, [loaded, startProgress]);

  // ── Core transition ───────────────────────────────────────────────────────
  const goTo = useCallback((target) => {
    if (animLock.current || target === current) return;
    animLock.current = true;

    const nextCol = COLS[target];
    const nextNext = COLS[nextIdx(target)];

    const outImg = activeIsA.current ? mainARef.current : mainBRef.current;
    const inImg  = activeIsA.current ? mainBRef.current : mainARef.current;

    // Pre-load the incoming model into the hidden slot
    if (inImg) inImg.src = nextCol.model;

    const bars  = vBarsRef.current.filter(Boolean);
    const texts = [wordRef, titleRef, labelRef, taglineRef, descRef].map(r => r.current);

    // Position incoming model: slides in from RIGHT
    gsap.set(inImg, { opacity: 0, x: 180, scale: 0.92 });

    const tl = gsap.timeline({
      onComplete: () => {
        activeIsA.current = !activeIsA.current;
        setCurrent(target);
        animLock.current = false;
        startProgress();
      },
    });

    // Set bar background and border matching incoming collection
    bars.forEach((b) => {
      b.style.background = GOLDEN_BG;
      b.style.borderRight = '1px solid rgba(0, 0, 0, 0.08)';
    });

    // 1 ── Wipe: individual bars slide DOWN in (translateY(-100%) to translateY(0%))
    gsap.set(bars, { yPercent: 0 });
    tl.to(bars, {
      yPercent: 100,
      duration: 0.35,
      stagger: 0.03,
      ease: 'power2.inOut',
    }, 0);

    // 2 ── BG shifts as bars cover screen (at 0.35s to 0.65s)
    tl.to(bgRef.current, { background: GOLDEN_BG_GRAD, duration: 0.25, ease: 'none' }, 0.40);

    // 3 ── Content EXIT (instant is fine while hidden)
    tl.to(outImg, { opacity: 0, duration: 0.15 }, 0.3);
    tl.to(texts,  { opacity: 0, y: -15, duration: 0.15, stagger: 0.01 }, 0.3);
    tl.to([card0Ref.current, card1Ref.current], { opacity: 0, duration: 0.15 }, 0.3);
    tl.to(nextPanelRef.current, { opacity: 0, duration: 0.15 }, 0.3);

    // 4 ── Swap all text / product content (exactly when bars fully cover screen at 0.68s)
    tl.call(() => {
      if (wordRef.current)    wordRef.current.textContent    = nextCol.word;
      if (titleRef.current)   titleRef.current.textContent   = nextCol.title;
      if (labelRef.current)   labelRef.current.textContent   = nextCol.label;
      if (taglineRef.current) taglineRef.current.textContent = nextCol.tagline;
      if (descRef.current)    descRef.current.textContent    = nextCol.desc;

      // Next panel shows the NEXT-next
      if (nextThumbRef.current) nextThumbRef.current.src = nextNext.model;
      if (nextDescRef.current)  nextDescRef.current.textContent = nextNext.tagline;

      // Update colours on next panel
      if (nextPanelRef.current) {
        nextPanelRef.current.style.borderColor = nextCol.accent + '44';
      }

      // Cards
      const updateCard = (ref, p) => {
        if (!ref.current) return;
        ref.current.querySelector('.pc-img').src = p.img;
        ref.current.querySelector('.pc-tag').textContent = p.tag;
        ref.current.querySelector('.pc-tag').style.background = nextCol.accent;
        ref.current.querySelector('.pc-name').textContent = p.name;
        ref.current.querySelector('.pc-name').style.color = nextCol.textColor;
        ref.current.querySelector('.pc-price').textContent = p.price;
        ref.current.querySelector('.pc-price').style.color = nextCol.accent;
      };
      updateCard(card0Ref, nextCol.products[0]);
      updateCard(card1Ref, nextCol.products[1]);

    }, [], 0.68);

    // 5 ── Bars slide DOWN OUT (reveal new content beneath)
    // Starts at 0.70s (when all bars are down)
    tl.to(bars, {
      yPercent: 200,
      duration: 0.35,
      stagger: 0.03,
      ease: 'power2.inOut',
    }, 0.70);

    // 6 ── Content ENTER (bars slide out starting from 0.70, reveal content)
    gsap.set(inImg, { opacity: 0, x: 60, scale: 0.94 });
    gsap.set(texts, { opacity: 0, y: 28 });
    tl.to(inImg,  { opacity: 1, x: 0, scale: 1, duration: 0.65, ease: 'power3.out' }, 0.74);
    tl.to(texts,  { opacity: 1, y: 0, duration: 0.50, stagger: 0.06, ease: 'power3.out' }, 0.78);
    tl.to([card0Ref.current, card1Ref.current], {
        opacity: 1, x: 0, scale: 1, duration: 0.50, stagger: 0.09, ease: 'back.out(1.4)',
      }, 0.84);
    tl.to(nextPanelRef.current, { opacity: 1, x: 0, duration: 0.42, ease: 'power3.out' }, 0.90);

  }, [current, startProgress]);

  // ── Auto-play timer (Standard React pattern) ──────────────────────────────
  const resetTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      if (!animLock.current) {
        goTo((current + 1) % N);
      }
    }, AUTO_INTERVAL);
  }, [current, goTo]);

  useEffect(() => {
    if (!loaded) return;
    resetTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [loaded, resetTimer]);

  // ── Manual navigation: reset timer ───────────────────────────────────────
  const manualGoTo = useCallback((t) => {
    if (progressTl.current) progressTl.current.kill();
    resetTimer();
    goTo(t);
  }, [goTo, resetTimer]);

  const prev = () => manualGoTo((current - 1 + N) % N);
  const next = () => manualGoTo((current + 1) % N);

  // ── Keyboard ──────────────────────────────────────────────────────────────
  useEffect(() => {
    const h = (e) => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft')  prev();
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  });

  const col  = COLS[current];
  const nCol = COLS[nextIdx(current)];

  if (!loaded) {
    return (
      <div className="v-loader">
        <div className="v-loader__ring" />
        <p className="v-loader__text">Loading Collection…</p>
      </div>
    );
  }

  return (
    <section className="v-home" ref={wrapRef}>
      {/* ── Dynamic background ─────────────────────────────────────────── */}
      <div className="v-bg" ref={bgRef} style={{ background: GOLDEN_BG_GRAD }} />

      {/* ── Vertical stripe bars (transition) ─────────────────────────── */}
      <div className="v-vbars" aria-hidden="true">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="v-vbar"
            style={{ left: `${(i * 100) / 12}%`, width: `${100 / 12}%` }}
            ref={el => { vBarsRef.current[i] = el; }}
          />
        ))}
      </div>

      {/* ── Progress bar ──────────────────────────────────────────────── */}
      <div className="v-progress-track">
        <div className="v-progress-bar" ref={progressRef} style={{ background: col.accent }} />
      </div>

      {/* ── MAIN LAYOUT ───────────────────────────────────────────────── */}
      <div className="v-layout">

        {/* ── LEFT: "Next" preview panel ─────────────────────────────── */}
        <div className="v-next-panel" ref={nextPanelRef}
          style={{ borderColor: col.accent + '44' }}
          onClick={next}
        >
          <p className="v-next-panel__label" style={{ color: col.accent }}>Next</p>
          <div className="v-next-panel__thumb-wrap">
            <img
              ref={nextThumbRef}
              src={nCol.model}
              alt="Next collection"
              className="v-next-panel__thumb"
            />
            {/* gradient fade at bottom */}
            <div className="v-next-panel__fade" />
          </div>
          <p ref={nextDescRef} className="v-next-panel__desc" style={{ color: col.textColor }}>
            {nCol.tagline}
          </p>
        </div>

        {/* ── CENTER: Model stage + big word ────────────────────────── */}
        <div className="v-stage">
          {/* Giant background collection word */}
          <span
            className="v-stage__word"
            ref={wordRef}
            style={{ color: col.textColor }}
          >
            {col.word}
          </span>

          {/* Model slot A */}
          <div className="v-model-slot">
            <img
              ref={mainARef}
              src={col.model}
              alt="Current model"
              className="v-model-img"
            />
          </div>

          {/* Model slot B (hidden, becomes active on transition) */}
          <div className="v-model-slot">
            <img
              ref={mainBRef}
              src={col.model}
              alt="Next model"
              className="v-model-img"
              style={{ opacity: 0 }}
            />
          </div>

          {/* Collection info bottom-left of stage */}
          <div className="v-stage__info">
            <span className="v-stage__label" ref={labelRef} style={{ color: col.accent }}>
              {col.label}
            </span>
            <h1 className="v-stage__title" ref={titleRef} style={{ color: col.textColor }}>
              {col.title}
            </h1>
            <p className="v-stage__tagline" ref={taglineRef} style={{ color: col.accent }}>
              {col.tagline}
            </p>
            <p className="v-stage__desc" ref={descRef} style={{ color: col.textColor }}>
              {col.desc}
            </p>
          </div>

          

          {/* Dots */}
          <div className="v-dots">
            {COLS.map((_, i) => (
              <button
                key={i}
                className={`v-dot${i === current ? ' v-dot--on' : ''}`}
                style={{
                  background: i === current ? col.accent : 'transparent',
                  borderColor: col.accent,
                }}
                onClick={() => manualGoTo(i)}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* ── RIGHT: top thumb + product cards ──────────────────────── */}
        <div className="v-right">
          {/* Product cards */}
          <div className="v-cards">
            <div className="v-card" ref={card0Ref}>
              <div className="v-card__img-wrap">
                <img src={col.products[0].img} alt={col.products[0].name} className="pc-img v-card__img" />
              </div>
              <div className="v-card__body">
                <span className="pc-tag v-card__tag" style={{ background: col.accent }}>
                  {col.products[0].tag}
                </span>
                <span className="pc-name v-card__name" style={{ color: col.textColor }}>
                  {col.products[0].name}
                </span>
                <span className="pc-price v-card__price" style={{ color: col.accent }}>
                  {col.products[0].price}
                </span>
              </div>
            </div>

            <div className="v-card" ref={card1Ref}>
              <div className="v-card__img-wrap">
                <img src={col.products[1].img} alt={col.products[1].name} className="pc-img v-card__img" />
              </div>
              <div className="v-card__body">
                <span className="pc-tag v-card__tag" style={{ background: col.accent }}>
                  {col.products[1].tag}
                </span>
                <span className="pc-name v-card__name" style={{ color: col.textColor }}>
                  {col.products[1].name}
                </span>
                <span className="pc-price v-card__price" style={{ color: col.accent }}>
                  {col.products[1].price}
                </span>
              </div>
            </div>
          </div>

          
        </div>
      </div>

      {/* ── TICKER ────────────────────────────────────────────────────── */}
      <div className="v-ticker" style={{ background: col.accent }}>
        <div className="v-ticker__inner">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i}>
              ✦ VELOUR FASHION &nbsp;✦ NEW COLLECTION &nbsp;✦ FREE SHIPPING ₹2500+ &nbsp;✦ EXCLUSIVE DROPS &nbsp;&nbsp;
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
