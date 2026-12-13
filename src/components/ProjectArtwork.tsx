import React, { useRef, useEffect } from 'react';
import { getProjects } from '../data/projects';
import { useLanguage } from '../context/LanguageContext';

// Preload all project cover & secondary images once in memory for zero-latency card switching
let imagesPreloaded = false;
function preloadProjectImages() {
  if (imagesPreloaded || typeof window === 'undefined') return;
  imagesPreloaded = true;
  getProjects('ar').forEach((p) => {
    [p.coverImage, p.secondaryImage, p.detailImage].forEach((src) => {
      if (src) {
        const img = new Image();
        img.decoding = 'async';
        img.src = src;
      }
    });
  });
}

interface ProjectArtworkProps {
  projectId: string;
  isGrayscale?: boolean;
  variant?: 'cover' | 'mini' | 'section-1' | 'section-2';
  className?: string;
}

/**
 * High-craft photographic & 3D studio visual plates for all 8 projects.
 * Uses pure GPU-composited (`translate3d` + `scale3d` + specular radial sheen) hover physics
 * with zero React re-renders and zero CPU SVG filter rasterization stalls during card transitions.
 */
export const ProjectArtwork: React.FC<ProjectArtworkProps> = React.memo(({
  projectId,
  isGrayscale = false,
  variant = 'cover',
  className = '',
}) => {
  useEffect(() => {
    preloadProjectImages();
  }, []);

  const { lang } = useLanguage();
  const projects = getProjects(lang);
  const project = projects.find((p) => p.id === projectId) || projects[0];
  const filterClass = isGrayscale
    ? 'grayscale contrast-[1.04] brightness-[0.88]'
    : 'grayscale-0 contrast-100 brightness-100';

  const containerRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const rippleGlowRef = useRef<HTMLDivElement | null>(null);

  const hoverStateRef = useRef({
    currentX: 0,
    currentY: 0,
    currentScale: 1.04,
    targetX: 0,
    targetY: 0,
    targetScale: 1.04,
    rafId: 0 as number,
    running: false,
  });

  useEffect(() => {
    const state = hoverStateRef.current;
    if (isGrayscale) {
      state.targetX = 0;
      state.targetY = 0;
      state.targetScale = 1.04;
      if (rippleGlowRef.current) {
        rippleGlowRef.current.style.opacity = '0';
      }
    }
    return () => {
      if (state.rafId) cancelAnimationFrame(state.rafId);
    };
  }, [isGrayscale]);

  const startHoverLoop = () => {
    const state = hoverStateRef.current;
    if (state.running) return;
    state.running = true;

    const tick = () => {
      state.currentX += (state.targetX - state.currentX) * 0.14;
      state.currentY += (state.targetY - state.currentY) * 0.14;
      state.currentScale += (state.targetScale - state.currentScale) * 0.14;

      if (imgRef.current) {
        imgRef.current.style.transform = `translate3d(${state.currentX.toFixed(2)}px, ${state.currentY.toFixed(2)}px, 0) scale3d(${state.currentScale.toFixed(4)}, ${state.currentScale.toFixed(4)}, 1)`;
      }

      const settled =
        Math.abs(state.targetX - state.currentX) < 0.05 &&
        Math.abs(state.targetY - state.currentY) < 0.05 &&
        Math.abs(state.targetScale - state.currentScale) < 0.0005;

      if (settled) {
        state.running = false;
        return;
      }

      state.rafId = requestAnimationFrame(tick);
    };

    state.rafId = requestAnimationFrame(tick);
  };

  const handleCoverPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isGrayscale) return;
    const el = containerRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const nx = (x / Math.max(rect.width, 1) - 0.5) * 2;
    const ny = (y / Math.max(rect.height, 1) - 0.5) * 2;

    const state = hoverStateRef.current;
    state.targetX = -nx * 10;
    state.targetY = -ny * 8;
    state.targetScale = 1.075;

    if (rippleGlowRef.current) {
      rippleGlowRef.current.style.opacity = '1';
      rippleGlowRef.current.style.background = `radial-gradient(280px circle at ${x.toFixed(0)}px ${y.toFixed(0)}px, rgba(255,255,255,0.22), rgba(255,255,255,0.04) 48%, transparent 78%)`;
    }

    startHoverLoop();
  };

  const handleCoverPointerLeave = () => {
    const state = hoverStateRef.current;
    state.targetX = 0;
    state.targetY = 0;
    state.targetScale = 1.04;
    if (rippleGlowRef.current) {
      rippleGlowRef.current.style.opacity = '0';
    }
    startHoverLoop();
  };

  /* ============================================================
     1. MINI PREVIEW VARIANT (Bottom-Right Skewed Frame on Projects Stage)
  ============================================================ */
  if (variant === 'mini') {
    return (
      <div className={`relative w-full h-full overflow-hidden select-none ${className}`}>
        <img
          src={project.secondaryImage}
          alt={project.title}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-80 scale-105 transition-transform duration-700 group-hover:scale-115"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />
        <div className="relative z-10 w-full h-full flex items-end justify-between p-3 text-white">
          <span dir="auto" className="font-serif-display font-bold text-sm">
            {project.title}
          </span>
          <span className="text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-xs">
            {project.index} / 08
          </span>
        </div>
      </div>
    );
  }

  /* ============================================================
     2. SECTION-1 VARIANT (Full-Bleed Interactive Desktop / Exhibition Plate)
  ============================================================ */
  if (variant === 'section-1') {
    return (
      <div className={`relative w-full h-full overflow-hidden select-none ${className}`}>
        <img
          src={project.secondaryImage}
          alt={`${project.title} interactive showcase`}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

        <div className="absolute inset-3.5 sm:inset-8 md:inset-10 rounded-xl border border-white/20 bg-black/45 backdrop-blur-md p-4 sm:p-6 md:p-8 flex flex-col justify-between text-white shadow-2xl">
          <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-3 sm:pb-4">
            <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
              <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#FF5F56] shrink-0" />
              <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#FFBD2E] shrink-0" />
              <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#27C93F] shrink-0" />
              <span
                dir="auto"
                className="ml-2 sm:ml-3 text-[10px] sm:text-xs font-bold tracking-wide text-white/80 truncate"
              >
                {project.title} — معمارية الواجهة التفاعلية
              </span>
            </div>
            <span
              style={{ backgroundColor: project.dotActiveColor, color: '#FFFFFF' }}
              className="px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-[9px] sm:text-[10px] font-bold tracking-[0.14em] uppercase shrink-0"
            >
              60 FPS WebGL
            </span>
          </div>

          <div
            dir="rtl"
            className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-end my-auto py-2 sm:py-4 text-right"
          >
            <div className="md:col-span-7 space-y-1.5 sm:space-y-3">
              <div className="text-[11px] sm:text-xs font-bold tracking-wide text-white/70">
                {project.client}
              </div>
              <div className="font-serif-display text-xl sm:text-3xl md:text-5xl font-bold leading-tight line-clamp-2">
                {project.caseStudyHeadline}
              </div>
            </div>
            <div className="md:col-span-5 bg-white/10 border border-white/15 rounded-lg p-3 sm:p-4 space-y-2 backdrop-blur-sm">
              <div className="flex items-center justify-between text-[11px] sm:text-xs">
                <span className="text-white/70">نموذج الحركة</span>
                <span className="font-bold">فيزياء النوابض والإيماءات</span>
              </div>
              <div className="w-full h-1.5 bg-white/15 rounded-full overflow-hidden">
                <div
                  style={{ backgroundColor: project.dotActiveColor }}
                  className="w-4/5 h-full rounded-full"
                />
              </div>
              <div className="flex items-center justify-between text-[10px] sm:text-[11px] text-white/75 pt-0.5">
                <span>{project.role}</span>
                <span>{project.year}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ============================================================
     3. SECTION-2 VARIANT (Design System, Typography & Color Specimen)
  ============================================================ */
  if (variant === 'section-2') {
    return (
      <div
        dir="rtl"
        className={`relative w-full h-full overflow-hidden select-none bg-[#181920] text-white p-5 sm:p-8 md:p-12 flex flex-col justify-between text-right ${className}`}
      >
        <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-4 sm:pb-6">
          <div>
            <div className="text-[9px] sm:text-[10px] font-bold tracking-[0.16em] uppercase text-white/50 mb-1">
              نظام الهوية البصرية · DESIGN SYSTEM
            </div>
            <div className="font-serif-display text-lg sm:text-2xl md:text-3xl font-bold">
              النظام البصري لمشروع «{project.title}»
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <span
              style={{ backgroundColor: project.bgColor }}
              className="w-6 h-6 sm:w-8 sm:h-8 rounded-full border border-white/25 shadow"
              title={project.bgColor}
            />
            <span
              style={{ backgroundColor: project.titleColor }}
              className="w-6 h-6 sm:w-8 sm:h-8 rounded-full border border-white/25 shadow"
              title={project.titleColor}
            />
            <span
              style={{ backgroundColor: project.dotActiveColor }}
              className="w-6 h-6 sm:w-8 sm:h-8 rounded-full border border-white/25 shadow"
              title={project.dotActiveColor}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8 my-auto py-3 sm:py-6 items-center">
          <div className="space-y-2.5 sm:space-y-4">
            <div
              style={{ color: project.dotActiveColor }}
              className="font-serif-display text-4xl sm:text-6xl md:text-7xl font-bold leading-none"
            >
              أبجد · Aa
            </div>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed max-w-md line-clamp-2 sm:line-clamp-none">
              تناغم الخطوط العربية الهندسية مع المساحات الصافية، مدعومة بمنحنيات حركة غير خطية cubic-bezier(0.22, 1, 0.36, 1).
            </p>
            <div dir="ltr" className="flex flex-wrap justify-end gap-2 sm:gap-3 pt-1">
              <span className="px-2.5 py-1 rounded bg-white/10 text-[10px] sm:text-[11px] font-mono">
                BG: {project.bgColor}
              </span>
              <span className="px-2.5 py-1 rounded bg-white/10 text-[10px] sm:text-[11px] font-mono">
                ACCENT: {project.dotActiveColor}
              </span>
            </div>
          </div>

          <div className="relative h-36 sm:h-52 md:h-60 rounded-xl overflow-hidden border border-white/15">
            <img
              src={project.detailImage}
              alt={`${project.title} detail`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    );
  }

  /* ============================================================
     4. COVER VARIANT (Main Diagonal Carousel & Case Study Hero Image)
     Pure GPU-accelerated 3D parallax & specular sheen with smooth filter transitions!
  ============================================================ */
  return (
    <div
      ref={containerRef}
      onPointerMove={handleCoverPointerMove}
      onPointerLeave={handleCoverPointerLeave}
      className={`relative w-full h-full overflow-hidden select-none transition-[filter,opacity] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] transform-gpu bg-[#23252E] ${filterClass} ${className}`}
    >
      {/* Base High-Resolution Photographic Layer (100% GPU composited) */}
      <img
        ref={imgRef}
        src={project.coverImage}
        alt={project.title}
        decoding="async"
        loading="eager"
        referrerPolicy="no-referrer"
        style={{
          transform: 'translate3d(0px, 0px, 0px) scale3d(1.04, 1.04, 1)',
        }}
        className="w-full h-full object-cover object-center transform-gpu will-change-transform"
      />

      {/* Interactive Specular Shimmer on Cursor Move */}
      <div
        ref={rippleGlowRef}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 mix-blend-overlay"
      />

      {/* Subtle Edge Vignette for Depth */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10" />
    </div>
  );
});

