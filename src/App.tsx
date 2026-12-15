import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useAnimationFrame,
  MotionValue,
} from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowDown, Globe } from 'lucide-react';
import {
  getProjects,
  ROBIN_EASE,
  WIPE_EASE,
} from './data/projects';
import { useLanguage } from './context/LanguageContext';
import { ProjectArtwork } from './components/ProjectArtwork';
import { MagneticCursor } from './components/MagneticCursor';
import { AboutDrawer } from './components/AboutDrawer';
import {
  HeroRocket as SharedHeroRocket,
  HeroClouds as SharedHeroClouds,
  HeroRocketProps as SharedHeroRocketProps,
  HeroCloudsProps as SharedHeroCloudsProps,
} from './components/HeroRocket';
import { Analytics } from '@vercel/analytics/react';

export type HeroRocketProps = SharedHeroRocketProps;
export type HeroCloudsProps = SharedHeroCloudsProps;
export const HeroRocket = SharedHeroRocket;
export const HeroClouds = SharedHeroClouds;

export type ScreenTier = 'mobile' | 'tablet' | 'desktop';

interface ProjectStreamCardProps {
  slot: number;
  projectId: string;
  isActive: boolean;
  isHeroInCaseStudyPose: boolean;
  screenTier: ScreenTier;
  smoothVirtualIdx: MotionValue<number>;
  overviewSpring: MotionValue<number>;
  caseStudyPoseSpring: MotionValue<number>;
  centeredLayoutSpring: MotionValue<number>;
  counterBreathingY: MotionValue<number>;
  heroCardScrollY: MotionValue<number>;
  heroInnerImageCounterY: MotionValue<number>;
  smoothScrollY: MotionValue<number>;
  onSelectSlot: (slot: number) => void;
  onOpenCaseStudy: (slot: number) => void;
}

/**
 * 120FPS Continuous Spring-Driven Project Card (`ProjectStreamCard`):
 * - Subscribes directly to `smoothVirtualIdx` (a single master `useSpring`), `overviewSpring`,
 *   `caseStudyPoseSpring`, and `centeredLayoutSpring` via `useTransform`.
 * - Adapts diagonal & case study coordinates smoothly across mobile, tablet, and desktop viewports.
 */
const ProjectStreamCard: React.FC<ProjectStreamCardProps> = React.memo(({
  slot,
  projectId,
  isActive,
  isHeroInCaseStudyPose,
  screenTier,
  smoothVirtualIdx,
  overviewSpring,
  caseStudyPoseSpring,
  centeredLayoutSpring,
  counterBreathingY,
  heroCardScrollY,
  heroInnerImageCounterY,
  smoothScrollY,
  onSelectSlot,
  onOpenCaseStudy,
}) => {
  // 1. Continuous X position:
  // - Desktop/Tablet: subtle diagonal X step while cards stack vertically
  // - Mobile: horizontal left/right carousel stream at the top of the screen
  const cardX = useTransform(
    [smoothVirtualIdx, overviewSpring, centeredLayoutSpring],
    ([vIdx, ov, cl]: number[]) => {
      const offset = slot - (vIdx ?? 0);
      if (screenTier === 'mobile') {
        const strideHomeX = 250;
        const homeX = offset * strideHomeX;
        const overviewX = offset * 175;
        const caseStudyX = offset * 265;
        const showcaseOrOverviewX =
          homeX * (1 - (ov ?? 0)) + overviewX * (ov ?? 0);
        return showcaseOrOverviewX * (1 - (cl ?? 0)) + caseStudyX * (cl ?? 0);
      }

      const diagStepX = screenTier === 'tablet' ? 54 : 78;
      const baseHomeX = screenTier === 'tablet' ? -75 : -215;
      const baseCaseStudyX = screenTier === 'tablet' ? -45 : -140;

      const homeX = baseHomeX + offset * diagStepX;
      const overviewX = 0;
      const caseStudyX = baseCaseStudyX + offset * diagStepX;
      const showcaseOrOverviewX =
        homeX * (1 - (ov ?? 0)) + overviewX * (ov ?? 0);
      return showcaseOrOverviewX * (1 - (cl ?? 0)) + caseStudyX * (cl ?? 0);
    }
  );

  // 2. Continuous Y position:
  // - Desktop/Tablet: vertical stream runway
  // - Mobile: positioned in the top half (-108px) with a subtle diagonal Y tilt across left/right neighbors
  const cardY = useTransform(
    [smoothVirtualIdx, overviewSpring, centeredLayoutSpring, heroCardScrollY],
    ([vIdx, ov, cl, scrollY]: number[]) => {
      const offset = slot - (vIdx ?? 0);
      if (screenTier === 'mobile') {
        const baseHomeY = -108;
        const diagStepY = 24;
        const homeY = baseHomeY + offset * diagStepY;
        const overviewY = -56 + offset * 14;
        const showcaseOrOverviewY =
          homeY * (1 - (ov ?? 0)) + overviewY * (ov ?? 0);

        const baseCaseStudyY = -46;
        const caseStudyY =
          baseCaseStudyY + offset * diagStepY + (scrollY ?? 0);
        return showcaseOrOverviewY * (1 - (cl ?? 0)) + caseStudyY * (cl ?? 0);
      }

      const baseHomeY = screenTier === 'tablet' ? -24 : 0;
      const strideHomeY = screenTier === 'tablet' ? 340 : 420;
      const homeY = baseHomeY + offset * strideHomeY;

      const ovNegStride = screenTier === 'tablet' ? 260 : 315;
      const ovPosStride = screenTier === 'tablet' ? 290 : 355;
      const overviewY =
        offset < 0 ? offset * ovNegStride : offset * ovPosStride;

      const showcaseOrOverviewY =
        homeY * (1 - (ov ?? 0)) + overviewY * (ov ?? 0);

      const baseCaseStudyY = screenTier === 'tablet' ? -15 : 0;
      const strideCaseStudyY = screenTier === 'tablet' ? 360 : 440;
      const caseStudyY =
        baseCaseStudyY + offset * strideCaseStudyY + (scrollY ?? 0);

      return showcaseOrOverviewY * (1 - (cl ?? 0)) + caseStudyY * (cl ?? 0);
    }
  );

  // 3. Continuous Scale: blends Showcase (1.0 active / 0.93 neighbor), Overview 3D perspective, and Case Study (1.064)
  const cardScale = useTransform(
    [smoothVirtualIdx, overviewSpring, centeredLayoutSpring],
    ([vIdx, ov, cl]: number[]) => {
      const offset = slot - (vIdx ?? 0);
      const absOff = Math.abs(offset);
      const homeScale = 1 - Math.min(absOff, 1.2) * 0.068;
      const overviewScale = Math.max(0.5, 0.88 + offset * 0.15);
      const showcaseOrOverviewScale =
        homeScale * (1 - (ov ?? 0)) + overviewScale * (ov ?? 0);
      const caseStudyScale = 1.064 - Math.min(absOff, 1) * 0.12;
      return (
        showcaseOrOverviewScale * (1 - (cl ?? 0)) + caseStudyScale * (cl ?? 0)
      );
    }
  );

  // 4. Continuous Luxury Opacity Fade: smooth cubic Hermite S-curve crossfade between active and neighbor projects
  const cardOpacity = useTransform(
    [smoothVirtualIdx, overviewSpring, centeredLayoutSpring],
    ([vIdx, ov, cl]: number[]) => {
      const offset = slot - (vIdx ?? 0);
      const absOff = Math.abs(offset);

      // In Cinematic Showcase mode: active card is 1.0, gently fades to 0.68 at ±1, then to 0 by ±1.68
      const t1 = Math.min(Math.max(absOff / 1.0, 0), 1);
      const smoothT1 = t1 * t1 * (3 - 2 * t1);
      const t2 = Math.min(Math.max((absOff - 1.0) / 0.68, 0), 1);
      const smoothT2 = t2 * t2 * (3 - 2 * t2);
      const homeOp = (1 - smoothT1 * 0.32) * (1 - smoothT2);

      // In Overview mode: visible for [-2..+2] with smooth S-curve fade
      const ovT = Math.min(Math.max((absOff - 1.85) / 0.95, 0), 1);
      const overviewOp = 1 - ovT * ovT * (3 - 2 * ovT);

      const baseOp = homeOp * (1 - (ov ?? 0)) + overviewOp * (ov ?? 0);

      // In Case Study mode: only active card (absOff ~ 0) stays at 1.0; neighbor cards fade out rapidly as cl -> 1
      const csT = Math.min(Math.max(absOff / 0.55, 0), 1);
      const caseStudyOp = 1 - csT * csT * (3 - 2 * csT);
      const clFast = Math.min(1, (cl ?? 0) * 2.2);

      return baseOp * (1 - clFast) + caseStudyOp * clFast;
    }
  );

  // 5. Continuous 2.5D Frame Skew & 3D Rotation (10deg skew in Showcase -> 0deg in Overview & Case Study)
  const frameSkewX = useTransform(
    [overviewSpring, caseStudyPoseSpring],
    ([ov, cs]: number[]) => 10 * (1 - (ov ?? 0)) * (1 - (cs ?? 0))
  );
  const frameRotateY = useTransform(
    [overviewSpring, caseStudyPoseSpring],
    ([ov, cs]: number[]) => 9 * (1 - (ov ?? 0)) * (1 - (cs ?? 0))
  );
  const frameRotateX = useTransform(
    [overviewSpring, caseStudyPoseSpring],
    ([ov, cs]: number[]) => {
      const baseRotX = 3.5 * (1 - (ov ?? 0)) + 18 * (ov ?? 0);
      return baseRotX * (1 - (cs ?? 0));
    }
  );

  // Always return a valid polygon string so clipPath never stays stuck on the DOM when leaving Case Study
  const cardClipPath = useTransform(
    [caseStudyPoseSpring, smoothScrollY],
    ([cs, sY]: number[]) => {
      if (!isActive || (cs ?? 0) < 0.01 || (sY ?? 0) <= 1) {
        return 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';
      }
      const p =
        Math.min(Math.max((sY ?? 0) / 460, 0), 1) * Math.min(cs ?? 0, 1);
      const topLeftX = (p * 8).toFixed(2);
      const topLeftY = (p * 10).toFixed(2);
      const topRightX = (100 - p * 20).toFixed(2);
      const topRightY = (p * 24).toFixed(2);
      const bottomRightX = (100 - p * 9).toFixed(2);
      const bottomRightY = (100 - p * 31).toFixed(2);
      const bottomLeftX = (p * 25).toFixed(2);
      const bottomLeftY = (100 - p * 13).toFixed(2);
      return `polygon(${topLeftX}% ${topLeftY}%, ${topRightX}% ${topRightY}%, ${bottomRightX}% ${bottomRightY}%, ${bottomLeftX}% ${bottomLeftY}%)`;
    }
  );

  // 6. Inner Artwork Counter-Skew, Scale & Window Parallax
  const innerSkewX = useTransform(
    [overviewSpring, caseStudyPoseSpring],
    ([ov, cs]: number[]) => -10 * (1 - (ov ?? 0)) * (1 - (cs ?? 0))
  );
  const innerScale = useTransform(
    [overviewSpring, caseStudyPoseSpring],
    ([ov, cs]: number[]) => {
      const flatFactor = Math.max(ov ?? 0, cs ?? 0);
      return 1.22 - flatFactor * 0.16;
    }
  );
  const innerParallaxX = useTransform(
    [smoothVirtualIdx, overviewSpring, caseStudyPoseSpring],
    ([vIdx, ov, cs]: number[]) => {
      if (screenTier !== 'mobile') return 0;
      const offset = slot - (vIdx ?? 0);
      const parallax = offset * (-36 * (1 - (ov ?? 0)) - 18 * (ov ?? 0));
      return parallax * (1 - (cs ?? 0));
    }
  );
  const innerParallaxY = useTransform(
    [smoothVirtualIdx, overviewSpring, caseStudyPoseSpring, heroInnerImageCounterY],
    ([vIdx, ov, cs, csInnerY]: number[]) => {
      const offset = slot - (vIdx ?? 0);
      const verticalFactor = screenTier === 'mobile' ? -10 : -42;
      const parallax = offset * (verticalFactor * (1 - (ov ?? 0)) - 24 * (ov ?? 0));
      return parallax * (1 - (cs ?? 0)) + (csInnerY ?? 0) * (cs ?? 0);
    }
  );

  const combinedCounterY = useTransform(
    [counterBreathingY, caseStudyPoseSpring],
    ([cbY, cs]: number[]) => (cbY ?? 0) * (1 - (cs ?? 0))
  );

  return (
    <motion.div
      style={{
        x: cardX,
        y: cardY,
        scale: cardScale,
        opacity: cardOpacity,
        zIndex: isActive ? 25 : 20,
      }}
      onClick={() => {
        if (isHeroInCaseStudyPose) return;
        if (isActive) {
          onOpenCaseStudy(slot);
        } else {
          onSelectSlot(slot);
        }
      }}
      className={`absolute w-[236px] sm:w-[420px] md:w-[500px] lg:w-[560px] h-[164px] sm:h-[290px] md:h-[340px] lg:h-[380px] flex items-center justify-center transform-gpu will-change-[transform,opacity] ${
        isHeroInCaseStudyPose
          ? 'pointer-events-none cursor-default'
          : 'pointer-events-auto cursor-pointer'
      }`}
    >
      <motion.div
        style={{
          skewX: frameSkewX,
          rotateY: frameRotateY,
          rotateX: frameRotateX,
          transformPerspective: 1200,
          clipPath: cardClipPath,
        }}
        className="w-full h-full overflow-hidden shadow-[0_38px_80px_-18px_rgba(0,0,0,0.52)] transform-gpu will-change-transform"
      >
        <motion.div
          style={{
            y: combinedCounterY,
          }}
          className="w-full h-full transform-gpu will-change-transform"
        >
          <motion.div
            style={{
              x: innerParallaxX,
              y: innerParallaxY,
              skewX: innerSkewX,
              scale: innerScale,
            }}
            className="w-full h-full transform-gpu will-change-transform"
          >
            <ProjectArtwork
              projectId={projectId}
              isGrayscale={!isActive}
              variant="cover"
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
});

export default function App() {
  const { lang, toggleLang } = useLanguage();
  const isEn = lang === 'en';
  const projects = getProjects(lang);

  const [isProjectsOpen, setIsProjectsOpen] = useState<boolean>(false);
  // Unbounded virtual index so transitioning between Project 01 and Project 08 is 100% seamless with zero jump
  const [virtualProjectIdx, setVirtualProjectIdx] = useState<number>(0);
  const [scrollDirection, setScrollDirection] = useState<1 | -1>(1);
  const [isCaseStudyOpen, setIsCaseStudyOpen] = useState<boolean>(false);
  // Controls the horizontal curtain wipe & card un-skew inside Case Study
  const [isCaseStudyCurtainSettled, setIsCaseStudyCurtainSettled] =
    useState<boolean>(false);
  // When true during bottom-scroll handoff, Title & Card start at their centered Case Study coordinates before un-skewing
  const [isHandoffPose, setIsHandoffPose] = useState<boolean>(false);
  // True while holding stationary at the physical bottom before revealing the top stage
  const [isBottomHolding, setIsBottomHolding] = useState<boolean>(false);
  const [lockedHandoffIdx, setLockedHandoffIdx] = useState<number | null>(null);
  // Controls the top-level z-50 Return Curtain wipe when returning from Case Study to Projects Showcase
  const [returnCurtainPhase, setReturnCurtainPhase] = useState<
    'idle' | 'covering' | 'revealing'
  >('idle');

  // ============================================================
  // ROBIN NOGUIER PAGINATION SCRUBBING / THEATER OVERVIEW MODE (Video @ 00:03-00:36)
  // ============================================================
  const [isNavOverviewOpen, setIsNavOverviewOpen] = useState<boolean>(false);
  // Incrementing key to trigger the 2-phase skewed bar wipe animation cleanly on every enter/exit
  const [navAnimCycle, setNavAnimCycle] = useState<number>(0);
  const [isCtaHovered, setIsCtaHovered] = useState<boolean>(false);
  const [ctaPreviewVariantIdx, setCtaPreviewVariantIdx] = useState<number>(0);

  const [isScrolledInCaseStudy, setIsScrolledInCaseStudy] =
    useState<boolean>(false);
  const [nextProjectScrollProgress, setNextProjectScrollProgress] =
    useState<number>(0);

  const [screenTier, setScreenTier] = useState<ScreenTier>(() => {
    if (typeof window === 'undefined') return 'desktop';
    if (window.innerWidth < 640) return 'mobile';
    if (window.innerWidth < 1024) return 'tablet';
    return 'desktop';
  });

  useEffect(() => {
    const updateTier = () => {
      const w = window.innerWidth;
      setScreenTier(w < 640 ? 'mobile' : w < 1024 ? 'tablet' : 'desktop');
    };
    window.addEventListener('resize', updateTier, { passive: true });
    return () => window.removeEventListener('resize', updateTier);
  }, []);

  const virtualProjectIdxRef = useRef<number>(0);
  virtualProjectIdxRef.current = virtualProjectIdx;
  const wheelLockRef = useRef<boolean>(false);
  const handoffLockRef = useRef<boolean>(false);
  const lastCaseStudyWheelTimeRef = useRef<number>(0);
  const snapBottomTimerRef = useRef<number | null>(null);
  const returnLockRef = useRef<boolean>(false);
  const navLeaveTimerRef = useRef<number | null>(null);
  const pointerDragStartYRef = useRef<number | null>(null);
  const pointerDragStartXRef = useRef<number | null>(null);
  const didPointerSwipeRef = useRef<boolean>(false);
  const caseStudyContainerRef = useRef<HTMLDivElement>(null);
  const caseStudyBodyRef = useRef<HTMLElement>(null);
  const nextProjectStageRef = useRef<HTMLDivElement>(null);

  const totalProjects = projects.length;
  const activeIndex =
    ((virtualProjectIdx % totalProjects) + totalProjects) % totalProjects;
  const activeProject = projects[activeIndex] || projects[0];
  const nextIndex = (activeIndex + 1) % totalProjects;
  const nextProject = projects[nextIndex];
  const handoffDisplayProject =
    lockedHandoffIdx !== null
      ? projects[lockedHandoffIdx] || nextProject
      : nextProject;

  // Whether the top Hero Stage has its #DFDFDF curtain settled and card un-skewed
  const isHeroInCaseStudyPose = isCaseStudyOpen && isCaseStudyCurtainSettled;
  // Whether the Title and Card should be at their vertically centered Case Study positions
  const isCenteredLayoutPose = isCaseStudyOpen || isHandoffPose;

  // ============================================================
  // MASTER CONTINUOUS SPRING MOTION VALUES FOR 120FPS CARD STREAM
  // Initialized directly with numbers (0) so .set() springs smoothly and .jump() jumps instantaneously!
  // ============================================================
  const smoothVirtualIdx = useSpring(0, {
    stiffness: 68,
    damping: 24,
    mass: 1.08,
    restDelta: 0.0002,
  });

  const overviewSpring = useSpring(0, {
    stiffness: 82,
    damping: 21,
    mass: 0.9,
  });

  const caseStudyPoseSpring = useSpring(0, {
    stiffness: 68,
    damping: 24,
    mass: 1.08,
    restDelta: 0.0002,
  });

  const centeredLayoutSpring = useSpring(0, {
    stiffness: 68,
    damping: 24,
    mass: 1.08,
    restDelta: 0.0002,
  });

  useEffect(() => {
    overviewSpring.set(isNavOverviewOpen ? 1 : 0);
  }, [isNavOverviewOpen, overviewSpring]);

  useEffect(() => {
    if (isHandoffPose && !isCaseStudyCurtainSettled) {
      caseStudyPoseSpring.jump(0);
    } else {
      caseStudyPoseSpring.set(isHeroInCaseStudyPose ? 1 : 0);
    }
  }, [isHeroInCaseStudyPose, isHandoffPose, isCaseStudyCurtainSettled, caseStudyPoseSpring]);

  useEffect(() => {
    if (isHandoffPose) {
      centeredLayoutSpring.jump(1);
    } else {
      centeredLayoutSpring.set(isCenteredLayoutPose ? 1 : 0);
    }
  }, [isCenteredLayoutPose, isHandoffPose, centeredLayoutSpring]);

  // Cycle mini preview images when hovering "استعرض المشروع"
  useEffect(() => {
    if (!isCtaHovered) {
      setCtaPreviewVariantIdx(0);
      return;
    }
    const interval = window.setInterval(() => {
      setCtaPreviewVariantIdx((prev) => (prev + 1) % 3);
    }, 420);
    return () => window.clearInterval(interval);
  }, [isCtaHovered]);

  // ============================================================
  // SUBTLE AUTONOMOUS WINDOW-MASK FLOAT (ZERO MOUSE INTERFERENCE & ZERO CLICK SNAP)
  // ============================================================
  const breathingY = useMotionValue(0);

  useAnimationFrame((time) => {
    if (!isProjectsOpen || isCaseStudyOpen || isNavOverviewOpen) {
      const current = breathingY.get();
      if (Math.abs(current) > 0.05) {
        breathingY.set(current * 0.85);
      } else if (current !== 0) {
        breathingY.set(0);
      }
      return;
    }
    const wave = Math.sin(time * 0.00145) * 7.5;
    breathingY.set(wave);
  });

  const counterBreathingY = useTransform(breathingY, (v: number) => -v);

  // Lock body scroll smoothly when Projects stage covers the screen
  useEffect(() => {
    if (isProjectsOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isProjectsOpen]);

  // Velvety spring-damped scroll value for Case Study (initialized directly with 0 so .jump(0) never re-triggers)
  const caseStudyScrollY = useMotionValue(0);
  const smoothScrollY = useSpring(0, {
    stiffness: 110,
    damping: 30,
    mass: 0.68,
    restDelta: 0.0005,
  });

  // 1. Giant Title: Moves downward at its exact full size on Case Study scroll so it disappears underneath the rising white cover
  const heroTitleScrollY = useTransform(smoothScrollY, [0, 520], [0, 230]);

  // 2. Hero Image: Moves gently downward while its edges clip inward asymmetrically at a diagonal tilt (بميلان)
  const heroCardScrollY = useTransform(smoothScrollY, [0, 520], [0, 95]);
  const heroInnerImageCounterY = useTransform(
    smoothScrollY,
    [0, 520],
    [0, -35]
  );

  // Step by +1 or -1 along the infinite virtual stream with velocity-preserving spring physics
  const stepProject = useCallback(
    (direction: 1 | -1) => {
      setScrollDirection(direction);
      setVirtualProjectIdx((prev) => {
        const next = prev + direction;
        smoothVirtualIdx.set(next);
        return next;
      });
    },
    [smoothVirtualIdx]
  );

  // Jump to a specific project index (0..7)
  const selectProjectByIndex = useCallback(
    (targetIdx: number) => {
      if (targetIdx === activeIndex) return;
      let diff = targetIdx - activeIndex;
      if (!isNavOverviewOpen) {
        if (diff > totalProjects / 2) diff -= totalProjects;
        if (diff < -totalProjects / 2) diff += totalProjects;
      }
      setScrollDirection(diff > 0 ? 1 : -1);
      setVirtualProjectIdx((prev) => {
        const next = prev + diff;
        smoothVirtualIdx.set(next);
        return next;
      });
    },
    [activeIndex, totalProjects, isNavOverviewOpen, smoothVirtualIdx]
  );

  // Select a specific virtual slot directly (when clicking a neighbor card on the diagonal)
  const selectVirtualSlot = useCallback(
    (targetSlot: number) => {
      if (didPointerSwipeRef.current) return;
      if (targetSlot === virtualProjectIdx) return;
      setScrollDirection(targetSlot > virtualProjectIdx ? 1 : -1);
      setVirtualProjectIdx(targetSlot);
      smoothVirtualIdx.set(targetSlot);
    },
    [virtualProjectIdx, smoothVirtualIdx]
  );

  // ============================================================
  // ZERO-MOUNT GPU CARD EXPANSION INTO CASE STUDY
  // Opens Case Study Details Page from Showcase Card on the exact same DOM element with 0.00px jump!
  // ============================================================
  const openCaseStudyForSlot = useCallback(
    (targetSlot: number) => {
      if (didPointerSwipeRef.current || returnLockRef.current) return;

      if (snapBottomTimerRef.current) {
        window.clearTimeout(snapBottomTimerRef.current);
        snapBottomTimerRef.current = null;
      }

      caseStudyScrollY.jump(0);
      smoothScrollY.jump(0);
      if (caseStudyContainerRef.current) {
        caseStudyContainerRef.current.style.overflowY = '';
        caseStudyContainerRef.current.scrollTop = 0;
      }

      setIsNavOverviewOpen(false);
      if (targetSlot !== virtualProjectIdx) {
        setScrollDirection(targetSlot > virtualProjectIdx ? 1 : -1);
        setVirtualProjectIdx(targetSlot);
        smoothVirtualIdx.set(targetSlot);
      }
      setIsHandoffPose(false);
      setIsBottomHolding(false);
      setLockedHandoffIdx(null);
      handoffLockRef.current = false;
      setIsScrolledInCaseStudy(false);
      setNextProjectScrollProgress(0);
      setIsCaseStudyOpen(true);
      setIsCaseStudyCurtainSettled(true);
    },
    [virtualProjectIdx, caseStudyScrollY, smoothScrollY, smoothVirtualIdx]
  );

  // Capture-phase window wheel & touchmove momentum blocker during Case Study bottom handoff
  useEffect(() => {
    if (!isCaseStudyOpen) return;

    const handleGlobalWheel = (e: WheelEvent) => {
      lastCaseStudyWheelTimeRef.current = performance.now();
      if (handoffLockRef.current) {
        e.preventDefault();
        e.stopPropagation();
        if (caseStudyContainerRef.current) {
          caseStudyContainerRef.current.scrollTop = 0;
        }
      }
    };

    const handleGlobalTouchMove = (e: TouchEvent) => {
      if (handoffLockRef.current) {
        e.preventDefault();
        if (caseStudyContainerRef.current) {
          caseStudyContainerRef.current.scrollTop = 0;
        }
      }
    };

    window.addEventListener('wheel', handleGlobalWheel, {
      passive: false,
      capture: true,
    });
    window.addEventListener('touchmove', handleGlobalTouchMove, {
      passive: false,
      capture: true,
    });
    return () => {
      window.removeEventListener('wheel', handleGlobalWheel, {
        capture: true,
      });
      window.removeEventListener('touchmove', handleGlobalTouchMove, {
        capture: true,
      });
    };
  }, [isCaseStudyOpen]);

  // Zero-Flash, Zero-Overscroll Behind-the-Curtain Bottom Hold & Handoff to Next Project
  const triggerNextProjectHandoff = useCallback(() => {
    if (handoffLockRef.current || returnLockRef.current) return;
    handoffLockRef.current = true;

    if (snapBottomTimerRef.current) {
      window.clearTimeout(snapBottomTimerRef.current);
      snapBottomTimerRef.current = null;
    }

    const nextSlot = virtualProjectIdxRef.current + 1;
    const nextProjIdx =
      ((nextSlot % totalProjects) + totalProjects) % totalProjects;

    // 1. Lock the full-viewport Bottom Hold Stage (`fixed inset-0 z-35`) onto `nextProjIdx`
    //    so the user stands cleanly on the new project for 1.05s with zero cut-off or overscroll!
    setLockedHandoffIdx(nextProjIdx);
    setIsBottomHolding(true);
    setNextProjectScrollProgress(1);

    // 2. Simultaneously (at t = 0ms), WHILE the opaque `isBottomHolding` stage covers 100% of the screen,
    //    reset the underlying top stage to `scrollTop = 0` and jump all springs/titles to `nextSlot`!
    //    This gives the hidden top stage a full 1050ms to settle 100% before it is revealed!
    if (caseStudyContainerRef.current) {
      caseStudyContainerRef.current.style.overflowY = 'hidden';
      caseStudyContainerRef.current.scrollTop = 0;
    }
    caseStudyScrollY.jump(0);
    smoothScrollY.jump(0);
    caseStudyPoseSpring.jump(0);
    centeredLayoutSpring.jump(1);
    smoothVirtualIdx.jump(nextSlot);
    breathingY.set(0);

    setIsHandoffPose(true);
    setIsCaseStudyCurtainSettled(false);
    setScrollDirection(1);
    setVirtualProjectIdx(nextSlot);
    setIsScrolledInCaseStudy(false);

    // 3. After the 1050ms composed dwell pause on the new project, reveal the already-settled
    //    top stage (0.00px difference!) and smoothly sweep the #DFDFDF Case Study curtain across!
    setTimeout(() => {
      if (caseStudyContainerRef.current) {
        caseStudyContainerRef.current.scrollTop = 0;
      }
      caseStudyScrollY.jump(0);
      smoothScrollY.jump(0);

      setIsBottomHolding(false);
      setLockedHandoffIdx(null);
      setNextProjectScrollProgress(0);
      setIsCaseStudyCurtainSettled(true);
      caseStudyPoseSpring.set(1);

      // 4. Only unlock native scrolling after the curtain wipe completes AND wheel inertia has stopped
      const unlockWhenInertiaStops = () => {
        const elapsedSinceWheel =
          performance.now() - lastCaseStudyWheelTimeRef.current;
        if (elapsedSinceWheel < 260) {
          setTimeout(unlockWhenInertiaStops, 80);
          return;
        }
        if (caseStudyContainerRef.current) {
          caseStudyContainerRef.current.scrollTop = 0;
          caseStudyContainerRef.current.style.overflowY = '';
        }
        caseStudyScrollY.jump(0);
        smoothScrollY.jump(0);
        setIsHandoffPose(false);
        handoffLockRef.current = false;
      };

      setTimeout(unlockWhenInertiaStops, 1080);
    }, 1050);
  }, [
    totalProjects,
    caseStudyScrollY,
    smoothScrollY,
    smoothVirtualIdx,
    caseStudyPoseSpring,
    centeredLayoutSpring,
    breathingY,
  ]);

  // ============================================================
  // EXACT ROBIN NOGUIER "BACK HOME" CURTAIN WIPE
  // ============================================================
  const closeCaseStudy = useCallback(() => {
    if (returnLockRef.current) return;
    returnLockRef.current = true;

    if (snapBottomTimerRef.current) {
      window.clearTimeout(snapBottomTimerRef.current);
      snapBottomTimerRef.current = null;
    }

    setReturnCurtainPhase('covering');

    setTimeout(() => {
      if (caseStudyContainerRef.current) {
        caseStudyContainerRef.current.style.overflowY = '';
        caseStudyContainerRef.current.scrollTop = 0;
      }
      caseStudyScrollY.jump(0);
      smoothScrollY.jump(0);
      breathingY.set(0);

      setIsScrolledInCaseStudy(false);
      setIsHandoffPose(false);
      setIsBottomHolding(false);
      setLockedHandoffIdx(null);
      handoffLockRef.current = false;
      setIsCaseStudyCurtainSettled(false);
      setIsCaseStudyOpen(false);

      setReturnCurtainPhase('revealing');
    }, 440);

    setTimeout(() => {
      setReturnCurtainPhase('idle');
      returnLockRef.current = false;
    }, 980);
  }, [caseStudyScrollY, smoothScrollY, breathingY]);

  // Hover handlers for the Pagination Scrubbing Overview Rail
  const handleNavMouseEnter = useCallback(() => {
    if (isCaseStudyOpen) return;
    if (navLeaveTimerRef.current) {
      window.clearTimeout(navLeaveTimerRef.current);
      navLeaveTimerRef.current = null;
    }
    setIsNavOverviewOpen((prev) => {
      if (!prev) setNavAnimCycle((c) => c + 1);
      return true;
    });
  }, [isCaseStudyOpen]);

  const handleNavMouseLeave = useCallback(() => {
    if (navLeaveTimerRef.current) {
      window.clearTimeout(navLeaveTimerRef.current);
    }
    navLeaveTimerRef.current = window.setTimeout(() => {
      setIsNavOverviewOpen((prev) => {
        if (prev) setNavAnimCycle((c) => c + 1);
        return false;
      });
    }, 80);
  }, []);

  // Intentional, responsive wheel navigation on Projects showcase stage (velocity-blended by smoothVirtualIdx spring!)
  useEffect(() => {
    if (!isProjectsOpen || isCaseStudyOpen) return;

    const handleWheel = (e: WheelEvent) => {
      const primaryWheelDelta =
        screenTier === 'mobile' && Math.abs(e.deltaX) > Math.abs(e.deltaY)
          ? e.deltaX
          : e.deltaY;
      if (Math.abs(primaryWheelDelta) < 12) return;
      if (wheelLockRef.current) return;

      wheelLockRef.current = true;
      if (primaryWheelDelta > 0) {
        stepProject(1);
      } else {
        stepProject(-1);
      }

      setTimeout(() => {
        wheelLockRef.current = false;
      }, 560);
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [isProjectsOpen, isCaseStudyOpen, stepProject, screenTier]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isProjectsOpen) return;
      if (isCaseStudyOpen) {
        if (e.key === 'Escape') closeCaseStudy();
        return;
      }
      if (e.key === 'Escape') {
        if (isNavOverviewOpen) {
          setIsNavOverviewOpen(false);
          return;
        }
        setIsProjectsOpen(false);
        return;
      }
      if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') {
        e.preventDefault();
        stepProject(1);
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowRight') {
        e.preventDefault();
        stepProject(-1);
      } else if (e.key === 'Enter') {
        openCaseStudyForSlot(virtualProjectIdx);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    isProjectsOpen,
    isCaseStudyOpen,
    isNavOverviewOpen,
    closeCaseStudy,
    stepProject,
    openCaseStudyForSlot,
    virtualProjectIdx,
  ]);

  // Touch & Mouse Pointer Drag swipe for Projects stage:
  // - On Mobile: exclusively horizontal left/right swipe (يمين ويسار وليس فوق وتحت)
  // - On Tablet/Desktop: vertical / dominant axis swipe
  const handleShowcasePointerDown = (e: React.PointerEvent) => {
    if (!isProjectsOpen || isCaseStudyOpen) return;
    pointerDragStartYRef.current = e.clientY;
    pointerDragStartXRef.current = e.clientX;
    didPointerSwipeRef.current = false;
  };

  const handleShowcasePointerMove = (e: React.PointerEvent) => {
    if (
      !isProjectsOpen ||
      isCaseStudyOpen ||
      pointerDragStartYRef.current === null ||
      pointerDragStartXRef.current === null
    )
      return;
    const deltaY = pointerDragStartYRef.current - e.clientY;
    const deltaX = pointerDragStartXRef.current - e.clientX;

    if (screenTier === 'mobile') {
      // On mobile, only horizontal (left/right) gestures scrub the cards
      if (Math.abs(deltaY) > Math.abs(deltaX) * 1.25 && Math.abs(deltaX) < 18) {
        return;
      }
      if (Math.abs(deltaX) > 7) {
        didPointerSwipeRef.current = true;
      }
      smoothVirtualIdx.set(virtualProjectIdx + deltaX / 195);
      return;
    }

    const primaryDelta =
      Math.abs(deltaX) > Math.abs(deltaY) ? deltaX : deltaY;

    if (Math.abs(primaryDelta) > 8) {
      didPointerSwipeRef.current = true;
    }
    smoothVirtualIdx.set(virtualProjectIdx + primaryDelta / 340);
  };

  const handleShowcasePointerUp = (e: React.PointerEvent) => {
    if (
      pointerDragStartYRef.current === null ||
      pointerDragStartXRef.current === null
    )
      return;
    const deltaY = pointerDragStartYRef.current - e.clientY;
    const deltaX = pointerDragStartXRef.current - e.clientX;
    pointerDragStartYRef.current = null;
    pointerDragStartXRef.current = null;

    if (screenTier === 'mobile') {
      if (Math.abs(deltaX) > 24 && Math.abs(deltaX) >= Math.abs(deltaY) * 0.7) {
        const dir: 1 | -1 = deltaX > 0 ? 1 : -1;
        setScrollDirection(dir);
        setVirtualProjectIdx((prev) => {
          const next = prev + dir;
          smoothVirtualIdx.set(next);
          return next;
        });
      } else {
        smoothVirtualIdx.set(virtualProjectIdx);
      }

      setTimeout(() => {
        didPointerSwipeRef.current = false;
      }, 30);
      return;
    }

    const primaryDelta =
      Math.abs(deltaX) > Math.abs(deltaY) ? deltaX : deltaY;

    if (Math.abs(primaryDelta) > 44) {
      const dir: 1 | -1 = primaryDelta > 0 ? 1 : -1;
      setScrollDirection(dir);
      setVirtualProjectIdx((prev) => {
        const next = prev + dir;
        smoothVirtualIdx.set(next);
        return next;
      });
    } else {
      smoothVirtualIdx.set(virtualProjectIdx);
    }

    setTimeout(() => {
      didPointerSwipeRef.current = false;
    }, 30);
  };

  // Case Study scroll handler with automatic bottom snap & zero-flash handoff to Next Project
  const handleCaseStudyScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    if (handoffLockRef.current || returnLockRef.current) {
      el.scrollTop = 0;
      return;
    }
    const top = el.scrollTop;
    caseStudyScrollY.set(top);
    smoothScrollY.set(top);

    const scrolled = top > 18;
    if (scrolled !== isScrolledInCaseStudy) {
      setIsScrolledInCaseStudy(scrolled);
    }

    const maxScroll = el.scrollHeight - el.clientHeight;
    const vh = el.clientHeight || window.innerHeight;
    const distanceFromBottom = maxScroll - top;

    if (snapBottomTimerRef.current) {
      window.clearTimeout(snapBottomTimerRef.current);
      snapBottomTimerRef.current = null;
    }

    if (distanceFromBottom <= vh) {
      const progress = Math.min(Math.max(1 - distanceFromBottom / vh, 0), 1);
      setNextProjectScrollProgress(progress);

      if (distanceFromBottom <= 28 && maxScroll > vh * 1.4) {
        triggerNextProjectHandoff();
      } else if (distanceFromBottom < vh * 0.48 && maxScroll > vh * 1.4) {
        // If user scrolls more than halfway into the Next Project stage and stops, smoothly finish pulling it into place
        snapBottomTimerRef.current = window.setTimeout(() => {
          if (!handoffLockRef.current && caseStudyContainerRef.current) {
            caseStudyContainerRef.current.scrollTo({
              top: caseStudyContainerRef.current.scrollHeight,
              behavior: 'smooth',
            });
          }
        }, 150);
      }
    } else if (nextProjectScrollProgress !== 0) {
      setNextProjectScrollProgress(0);
    }
  };

  const scrollToCaseStudyBody = () => {
    const container = caseStudyContainerRef.current;
    if (container) {
      container.scrollTo({
        top: window.innerHeight - 36,
        behavior: 'smooth',
      });
    }
  };

  const cursorAccent = !isProjectsOpen
    ? '#6C5CE7'
    : isCaseStudyOpen && isCaseStudyCurtainSettled
    ? '#181818'
    : activeProject.dotActiveColor;

  // Render a 9-slot window around virtualProjectIdx: [-4..+4] so rapid scrubbing across all 8 projects is 100% continuous!
  const visibleProjectSlots: number[] = [];
  for (let s = virtualProjectIdx - 4; s <= virtualProjectIdx + 4; s++) {
    visibleProjectSlots.push(s);
  }

  const miniVariants: ('mini' | 'section-1' | 'section-2')[] = [
    'mini',
    'section-1',
    'section-2',
  ];
  const currentMiniVariant = miniVariants[ctaPreviewVariantIdx] || 'mini';

  const caseStudyCardBaseX =
    screenTier === 'mobile' ? 0 : screenTier === 'tablet' ? -45 : -140;
  const caseStudyCardBaseY =
    screenTier === 'mobile' ? -46 : screenTier === 'tablet' ? -15 : 0;
  const titleCenteredX =
    screenTier === 'mobile' ? 0 : screenTier === 'tablet' ? -16 : -24;
  const titleCenteredY =
    screenTier === 'mobile' ? 62 : screenTier === 'tablet' ? -15 : 0;
  const titleShowcaseY =
    screenTier === 'mobile' ? 38 : screenTier === 'tablet' ? -74 : -86;

  return (
    <div
      dir="rtl"
      className="min-h-[100dvh] w-full relative bg-[#ECECEF] overflow-x-hidden"
    >
      {/* Clean, Non-Sticky Ambient Cursor Ring */}
      <MagneticCursor accentColor={cursorAccent} />

      {/* ============================================================
          PRIMARY VIEW: PERSONAL HOME PAGE (نبذة ومنهجية + محطات الخبرة + المهارات + تواصل)
          Glides horizontally to the left (-16%) as the Projects Stage wipes in from the right side!
      ============================================================ */}
      <motion.div
        animate={{
          x: isProjectsOpen ? '-16%' : '0%',
          scale: isProjectsOpen ? 0.96 : 1,
        }}
        transition={{ duration: 0.92, ease: WIPE_EASE }}
        className={`relative z-10 w-full origin-center will-change-transform ${
          isProjectsOpen ? 'pointer-events-none select-none' : ''
        }`}
      >
        <AboutDrawer
          onGoToProjects={() => {
            setIsCaseStudyOpen(false);
            setIsCaseStudyCurtainSettled(false);
            setIsHandoffPose(false);
            setIsNavOverviewOpen(false);
            setIsProjectsOpen(true);
          }}
        />

        {/* Soft dimming veil over Personal Home while Projects curtain covers it from the side */}
        <motion.div
          initial={false}
          animate={{ opacity: isProjectsOpen ? 0.45 : 0 }}
          transition={{ duration: 0.85, ease: WIPE_EASE }}
          className="fixed inset-0 bg-[#121216] pointer-events-none z-40"
        />
      </motion.div>

      {/* ============================================================
          SECONDARY VIEW: INTERACTIVE PROJECTS STAGE (ROBIN NOGUIER 1:1 ARCHITECTURE)
          Covers and uncovers the Personal Home Page via a silky Horizontal Side Curtain Wipe!
      ============================================================ */}
      <AnimatePresence>
        {isProjectsOpen && (
          <motion.div
            key="projects-stage"
            initial={{ x: '100%' }}
            animate={{ x: '0%' }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.92, ease: WIPE_EASE }}
            className="fixed inset-0 z-50 h-screen w-screen overflow-hidden select-none shadow-[-40px_0_100px_rgba(0,0,0,0.35)] will-change-transform"
          >
            {/* Leading Accent Ribbon on the left edge of the horizontal wipe */}
            <motion.div
              initial={{ scaleX: 1 }}
              animate={{ scaleX: 0 }}
              exit={{ scaleX: 1 }}
              transition={{ duration: 0.65, ease: ROBIN_EASE }}
              style={{
                backgroundColor: activeProject.dotActiveColor,
                transformOrigin: 'left',
              }}
              className="fixed inset-y-0 left-0 w-16 z-50 pointer-events-none"
            />

            {/* ============================================================
                TOP-LEVEL Z-50 RETURN CURTAIN OVERLAY
                - Desktop/Tablet: Horizontal wipe
                - Mobile: Vertical wipe (inverted orientation)
            ============================================================ */}
            <AnimatePresence>
              {returnCurtainPhase !== 'idle' && (
                <motion.div
                  key="case-study-return-curtain"
                  initial={
                    screenTier === 'mobile'
                      ? { x: '0%', y: '100%' }
                      : { x: '-100%', y: '0%' }
                  }
                  animate={
                    screenTier === 'mobile'
                      ? {
                          x: '0%',
                          y:
                            returnCurtainPhase === 'covering' ? '0%' : '-100%',
                        }
                      : {
                          x: returnCurtainPhase === 'covering' ? '0%' : '100%',
                          y: '0%',
                        }
                  }
                  exit={
                    screenTier === 'mobile'
                      ? { x: '0%', y: '-100%' }
                      : { x: '100%', y: '0%' }
                  }
                  transition={{
                    duration: 0.52,
                    ease: WIPE_EASE,
                  }}
                  className="fixed inset-0 z-50 bg-[#DFDFDF] flex items-center justify-center pointer-events-auto overflow-hidden"
                >
                  <div className="hidden sm:block absolute inset-y-0 left-0 w-24 bg-[#D5D5D5]/70" />
                  <div className="hidden sm:block absolute inset-y-0 left-24 w-16 bg-[#DADADA]/50" />
                  <div className="hidden sm:block absolute inset-y-0 right-0 w-24 bg-[#D5D5D5]/70" />
                  <div className="hidden sm:block absolute inset-y-0 right-24 w-16 bg-[#DADADA]/50" />
                  <div className="sm:hidden absolute inset-x-0 top-0 h-20 bg-[#D5D5D5]/70" />
                  <div className="sm:hidden absolute inset-x-0 bottom-0 h-20 bg-[#D5D5D5]/70" />

                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{
                      opacity: returnCurtainPhase === 'covering' ? 1 : 0,
                      scale: 1,
                    }}
                    transition={{ duration: 0.25 }}
                    className="text-xs font-extrabold tracking-[0.28em] uppercase text-[#181818]"
                  >
                    أمجد التركي · KEN
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* LAYER 0: DYNAMIC COLOR BACKGROUND STAGE (Dims to pure #050507 theater black during Nav Overview Scrubbing!) */}
            <motion.div
              animate={{
                backgroundColor: isNavOverviewOpen
                  ? '#050507'
                  : activeProject.bgColor,
              }}
              transition={{
                duration: isHandoffPose
                  ? 0
                  : isNavOverviewOpen
                  ? 0.55
                  : 1.05,
                ease: ROBIN_EASE,
              }}
              className="fixed inset-0 z-0 pointer-events-none"
            />

            {/* LAYER 1: THE CURTAIN WIPE FOR CASE STUDY
                - Desktop/Tablet: Wipes horizontally from right to left (leaves 8px color bar on left edge)
                - Mobile: Wipes vertically from bottom to top ("وعند النقر عليه التغطيه تاتي من تحت") leaving 8px color bar at top edge! */}
            <motion.div
              initial={false}
              animate={{
                x:
                  screenTier === 'mobile'
                    ? '0%'
                    : isHeroInCaseStudyPose
                    ? '0%'
                    : '100%',
                y:
                  screenTier === 'mobile'
                    ? isHeroInCaseStudyPose
                      ? '0%'
                      : '100%'
                    : '0%',
                backgroundColor:
                  activeProject.caseStudyCurtainColor || '#DFDFDF',
              }}
              transition={{
                x: {
                  duration:
                    isHandoffPose && !isCaseStudyCurtainSettled ? 0 : 1.02,
                  ease: WIPE_EASE,
                },
                y: {
                  duration:
                    isHandoffPose && !isCaseStudyCurtainSettled ? 0 : 1.02,
                  ease: WIPE_EASE,
                },
                backgroundColor: { duration: 0.5, ease: ROBIN_EASE },
              }}
              className="fixed inset-x-0 bottom-0 top-[8px] sm:top-0 sm:right-0 sm:left-[8px] z-10 pointer-events-none"
            />

            {/* FULL-VIEWPORT LOCKED BOTTOM HOLD STAGE (Stands still on the new project for 1.05s while the top stage settles behind it!) */}
            {isBottomHolding && (
              <div
                style={{
                  backgroundColor: handoffDisplayProject.bgColor,
                }}
                className="fixed inset-0 z-30 w-screen h-[100dvh] overflow-hidden pointer-events-auto select-none"
              >
                {/* Top Progress Bar filling smoothly during the 1.05s dwell pause */}
                <div className="absolute top-0 inset-x-0 h-[6px] bg-black/10 z-40 overflow-hidden">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 1.02, ease: 'linear' }}
                    style={{
                      backgroundColor: handoffDisplayProject.titleColor,
                      transformOrigin: 'right',
                    }}
                    className="w-full h-full"
                  />
                </div>

                {/* Exact 1:1 Pixel-Identical Layout to Top Sticky Stage across Mobile, Tablet, and Desktop */}
                <div className="w-full h-[100dvh] max-w-[1440px] mx-auto px-5 sm:px-8 md:px-16 flex items-center relative">
                  <div className="w-full lg:w-5/12 h-full relative z-30 text-right pointer-events-none">
                    <div className="absolute inset-x-0 top-1/2 -translate-y-1/2">
                      <div
                        style={{
                          transform: `translate3d(${titleCenteredX}px, ${titleCenteredY}px, 0px)`,
                        }}
                        className="relative h-[82px] sm:h-[118px] md:h-[132px] flex items-center justify-center sm:justify-start"
                      >
                        <h2
                          style={{ color: handoffDisplayProject.titleColor }}
                          className="font-serif-display text-[44px] sm:text-8xl md:text-[106px] font-extrabold leading-none tracking-tight whitespace-nowrap"
                        >
                          {handoffDisplayProject.title}
                        </h2>
                      </div>
                    </div>
                  </div>

                  <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-20">
                    <div
                      style={{
                        transform: `translate3d(${caseStudyCardBaseX}px, ${caseStudyCardBaseY}px, 0px) scale(1.064)`,
                      }}
                      className="w-[236px] sm:w-[420px] md:w-[500px] lg:w-[560px] h-[164px] sm:h-[290px] md:h-[340px] lg:h-[380px] flex items-center justify-center transform-gpu"
                    >
                      <motion.div
                        style={{
                          skewX: 10,
                          rotateY: 9,
                          rotateX: 3.5,
                          transformPerspective: 1200,
                        }}
                        className="w-full h-full overflow-hidden shadow-[0_38px_80px_-18px_rgba(0,0,0,0.52)] transform-gpu"
                      >
                        <div
                          style={{
                            transform: 'skewX(-10deg) scale(1.22)',
                          }}
                          className="w-full h-full transform-gpu"
                        >
                          <ProjectArtwork
                            projectId={handoffDisplayProject.id}
                            isGrayscale={false}
                            variant="cover"
                          />
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================
                ULTRA-CLEAN TOP HEADER
            ============================================================ */}
            <motion.header
              animate={{
                opacity: isNavOverviewOpen ? 0.12 : 1,
              }}
              transition={{ duration: 0.35, ease: ROBIN_EASE }}
              style={{
                color: isHeroInCaseStudyPose
                  ? '#181818'
                  : isNavOverviewOpen
                  ? '#FFFFFF'
                  : activeProject.navColor,
              }}
              className="fixed top-0 inset-x-0 z-40 flex items-center justify-between px-5 sm:px-8 md:px-16 py-5 sm:py-8 transition-colors duration-500 pointer-events-none"
            >
              <div className="pointer-events-auto flex items-center gap-3">
                <AnimatePresence mode="wait">
                  {isCaseStudyOpen ? (
                    <motion.button
                      key="back-projects"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.28 }}
                      onClick={closeCaseStudy}
                      className="group inline-flex items-center gap-2.5 sm:gap-3 py-1.5 text-xs font-extrabold tracking-widest uppercase text-[#181818] cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                      <span>{isEn ? 'Back to Projects' : 'العودة للمشاريع'}</span>
                    </motion.button>
                  ) : (
                    <motion.button
                      key="back-personal-home"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.28 }}
                      onClick={() => setIsProjectsOpen(false)}
                      className="group inline-flex items-center gap-2.5 sm:gap-3 py-1.5 text-xs font-extrabold tracking-widest uppercase cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                      <span>{isEn ? 'Back to Home' : 'العودة للرئيسية'}</span>
                    </motion.button>
                  )}
                </AnimatePresence>
                <button
                  onClick={toggleLang}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-black/[0.08] text-xs font-extrabold cursor-pointer"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>{isEn ? 'AR' : 'EN'}</span>
                </button>
              </div>
            </motion.header>

            {/* ============================================================
                SHARED-ELEMENT `LayoutGroup` + VIEW TRANSITIONS API CONTAINER
                Uses `.no-scrollbar` so toggling `overflow-y-auto` causes 0.00px horizontal layout shift!
            ============================================================ */}
              <div
                ref={caseStudyContainerRef}
                onScroll={handleCaseStudyScroll}
                onPointerDown={handleShowcasePointerDown}
                onPointerMove={handleShowcasePointerMove}
                onPointerUp={handleShowcasePointerUp}
                onPointerCancel={handleShowcasePointerUp}
                className={`relative z-20 w-full h-[100dvh] no-scrollbar ${
                  isCaseStudyOpen && !isHandoffPose && !isBottomHolding
                    ? 'overflow-y-auto overflow-x-hidden touch-pan-y'
                    : 'overflow-hidden touch-none'
                }`}
              >
                {/* ============================================================
                    FIRST 100VH VIEWPORT: UNIFIED PERSISTENT GPU-COMPOSITED STAGE (z-10)
                    Contains BOTH the Showcase View (`!isCaseStudyOpen`) and the Case Study Hero View (`isCaseStudyOpen`)
                    on the exact same DOM elements with zero unmount/remount or FLIP layout thrashing!
                ============================================================ */}
                <section className="sticky top-0 z-10 w-full h-[100dvh] max-w-[1440px] mx-auto px-5 sm:px-8 md:px-16 flex items-center">
                  {/* ============================================================
                      RIGHT EDITORIAL COLUMN (Simultaneous Spring Glide + Luxury Opacity Fade)
                  ============================================================ */}
                  <motion.div
                    animate={{
                      opacity: isNavOverviewOpen ? 0 : 1,
                    }}
                    transition={{ duration: 0.38, ease: 'easeOut' }}
                    className="w-full lg:w-5/12 h-full relative z-30 pointer-events-none text-right"
                  >
                    {/* GIANT PROJECT TITLE */}
                    <motion.div
                      style={{
                        y: isCaseStudyOpen ? heroTitleScrollY : 0,
                      }}
                      className="absolute inset-x-0 top-1/2 -translate-y-1/2 z-30"
                    >
                      <motion.div
                        animate={{
                          x: isCenteredLayoutPose ? titleCenteredX : 0,
                          y: isCenteredLayoutPose
                            ? titleCenteredY
                            : titleShowcaseY,
                        }}
                        transition={{
                          type: 'spring',
                          stiffness: 68,
                          damping: 24,
                          mass: 1.08,
                        }}
                        className="relative h-[82px] sm:h-[118px] md:h-[132px] flex items-center justify-start transform-gpu will-change-transform"
                      >
                        <AnimatePresence initial={false}>
                          <motion.h1
                            key={`title-${activeProject.id}`}
                            initial={
                              isHandoffPose
                                ? { opacity: 1, x: 0, y: 0 }
                                : screenTier === 'mobile'
                                ? {
                                    opacity: 0,
                                    x: scrollDirection > 0 ? 44 : -44,
                                    y: 0,
                                  }
                                : {
                                    opacity: 0,
                                    x: 0,
                                    y: scrollDirection > 0 ? 34 : -34,
                                  }
                            }
                            animate={{
                              opacity: 1,
                              x: 0,
                              y: 0,
                              color: isHeroInCaseStudyPose
                                ? '#181818'
                                : activeProject.titleColor,
                            }}
                            exit={
                              screenTier === 'mobile'
                                ? {
                                    opacity: 0,
                                    x: scrollDirection > 0 ? -36 : 36,
                                    y: 0,
                                    transition: {
                                      duration: isHandoffPose ? 0 : 0.28,
                                      ease: [0.4, 0, 1, 1],
                                    },
                                  }
                                : {
                                    opacity: 0,
                                    x: 0,
                                    y: scrollDirection > 0 ? -28 : 28,
                                    transition: {
                                      duration: isHandoffPose ? 0 : 0.28,
                                      ease: [0.4, 0, 1, 1],
                                    },
                                  }
                            }
                            transition={{
                              x: {
                                type: 'spring',
                                stiffness: 68,
                                damping: 24,
                                mass: 1.08,
                              },
                              y: {
                                type: 'spring',
                                stiffness: 68,
                                damping: 24,
                                mass: 1.08,
                              },
                              opacity: {
                                duration: isHandoffPose ? 0 : 0.68,
                                delay: isHandoffPose ? 0 : 0.1,
                                ease: [0.22, 1, 0.36, 1],
                              },
                              color: { duration: 0.85, ease: ROBIN_EASE },
                            }}
                            dir="auto"
                            className={`absolute right-0 left-0 sm:left-auto sm:max-w-[42vw] lg:max-w-[460px] text-center sm:text-right font-serif-display font-extrabold leading-[1.06] tracking-tight transform-gpu will-change-[transform,opacity] ${
                              activeProject.title.length > 7
                                ? 'text-[34px] sm:text-5xl md:text-[58px] lg:text-[66px]'
                                : 'text-[44px] sm:text-7xl md:text-[96px]'
                            }`}
                          >
                            {activeProject.title}
                          </motion.h1>
                        </AnimatePresence>
                      </motion.div>
                    </motion.div>

                    {/* SHOWCASE DESCRIPTION & "استعرض المشروع" LINK (Positioned in lower half below the top horizontal card stream on Mobile, with horizontal left/right spring transitions!) */}
                    <motion.div
                      animate={{
                        opacity: isCenteredLayoutPose ? 0 : 1,
                      }}
                      transition={{ duration: 0.45, ease: 'easeOut' }}
                      className={`absolute inset-x-0 top-[calc(50%+84px)] sm:top-[calc(50%-6px)] z-20 ${
                        isCenteredLayoutPose || isNavOverviewOpen
                          ? 'pointer-events-none'
                          : 'pointer-events-auto'
                      }`}
                    >
                      <AnimatePresence initial={false}>
                        <motion.div
                          key={`desc-${activeProject.id}`}
                          initial={
                            screenTier === 'mobile'
                              ? {
                                  opacity: 0,
                                  x: scrollDirection > 0 ? 34 : -34,
                                  y: 0,
                                }
                              : {
                                  opacity: 0,
                                  x: 0,
                                  y: scrollDirection > 0 ? 22 : -22,
                                }
                          }
                          animate={{ opacity: 1, x: 0, y: 0 }}
                          exit={
                            screenTier === 'mobile'
                              ? {
                                  opacity: 0,
                                  x: scrollDirection > 0 ? -28 : 28,
                                  y: 0,
                                  transition: {
                                    duration: 0.26,
                                    ease: [0.4, 0, 1, 1],
                                  },
                                }
                              : {
                                  opacity: 0,
                                  x: 0,
                                  y: scrollDirection > 0 ? -18 : 18,
                                  transition: {
                                    duration: 0.26,
                                    ease: [0.4, 0, 1, 1],
                                  },
                                }
                          }
                          transition={{
                            x: {
                              type: 'spring',
                              stiffness: 68,
                              damping: 24,
                              mass: 1.08,
                            },
                            y: {
                              type: 'spring',
                              stiffness: 68,
                              damping: 24,
                              mass: 1.08,
                            },
                            opacity: {
                              duration: 0.65,
                              delay: 0.12,
                              ease: [0.22, 1, 0.36, 1],
                            },
                          }}
                          className="absolute inset-x-0 top-0 flex flex-col items-center sm:items-start text-center sm:text-right transform-gpu will-change-[transform,opacity]"
                        >
                          <p
                            style={{ color: activeProject.textColor }}
                            className="text-[13px] sm:text-lg leading-relaxed max-w-[30ch] sm:max-w-[34ch] line-clamp-2 sm:line-clamp-none mb-4 sm:mb-7 font-normal transition-colors duration-700"
                          >
                            {activeProject.description}
                          </p>

                          <button
                            onMouseEnter={() => setIsCtaHovered(true)}
                            onMouseLeave={() => setIsCtaHovered(false)}
                            onClick={() =>
                              openCaseStudyForSlot(virtualProjectIdx)
                            }
                            style={{
                              color: activeProject.navColor,
                            }}
                            className="group inline-flex flex-col items-center sm:items-start gap-2 text-xs font-extrabold tracking-widest uppercase cursor-pointer"
                          >
                            <span className="inline-flex items-center gap-3">
                              <span>{isEn ? 'View Case Study' : 'استعرض المشروع'}</span>
                              <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-x-1.5" />
                            </span>
                            <span
                              style={{
                                backgroundColor: activeProject.dotActiveColor,
                              }}
                              className="h-[2px] w-24 group-hover:w-full transition-all duration-500"
                            />
                          </button>
                        </motion.div>
                      </AnimatePresence>
                    </motion.div>

                    {/* BOTTOM-RIGHT FLAT RECTANGULAR MINI PREVIEW BOX (Gradual Opacity Fade + Slide) */}
                    <motion.div
                      animate={{
                        opacity: isCenteredLayoutPose ? 0 : 1,
                      }}
                      transition={{ duration: 0.45, ease: 'easeOut' }}
                      className={`hidden sm:block absolute bottom-10 right-0 z-20 ${
                        isCenteredLayoutPose || isNavOverviewOpen
                          ? 'pointer-events-none'
                          : 'pointer-events-auto'
                      }`}
                    >
                      <button
                        onClick={() => openCaseStudyForSlot(virtualProjectIdx)}
                        style={{
                          borderColor: activeProject.previewBorderColor,
                        }}
                        className="group relative w-52 h-32 border-[2px] p-1.5 bg-white/5 overflow-hidden cursor-pointer transition-transform duration-500 hover:scale-[1.03] shadow-lg"
                        aria-label={`استعرض مشروع ${activeProject.title}`}
                      >
                        <div className="w-full h-full overflow-hidden relative bg-white">
                          <AnimatePresence initial={false}>
                            <motion.div
                              key={`mini-${activeProject.id}-${currentMiniVariant}`}
                              initial={{
                                opacity: 0,
                                x: scrollDirection > 0 ? '65%' : '-65%',
                              }}
                              animate={{ opacity: 1, x: '0%' }}
                              exit={{
                                opacity: 0,
                                x: scrollDirection > 0 ? '-65%' : '65%',
                              }}
                              transition={{
                                x: {
                                  type: 'spring',
                                  stiffness: 68,
                                  damping: 24,
                                  mass: 1.08,
                                },
                                opacity: {
                                  duration: 0.72,
                                  ease: [0.22, 1, 0.36, 1],
                                },
                              }}
                              className="absolute inset-0 w-full h-full transform-gpu will-change-[transform,opacity]"
                            >
                              <ProjectArtwork
                                projectId={activeProject.id}
                                variant={currentMiniVariant}
                              />
                            </motion.div>
                          </AnimatePresence>
                        </div>
                      </button>
                    </motion.div>
                  </motion.div>

                  {/* ============================================================
                      UNIFIED 120FPS POSTER STREAM (SHOWCASE + OVERVIEW + CASE STUDY HERO)
                      Driven by `smoothVirtualIdx` & `overviewSpring` & `caseStudyPoseSpring`
                      with zero DOM unmounting and 100% velocity preservation!
                  ============================================================ */}
                  <motion.div
                    style={{
                      y: breathingY,
                    }}
                    className="absolute inset-0 pointer-events-none flex items-center justify-center z-20 transform-gpu will-change-transform"
                  >
                    <div className="relative w-full h-full flex items-center justify-center">
                      {visibleProjectSlots.map((slot) => {
                        const projIdx =
                          ((slot % totalProjects) + totalProjects) %
                          totalProjects;
                        const project = projects[projIdx];
                        const isActive = slot === virtualProjectIdx;

                        return (
                          <ProjectStreamCard
                            key={slot}
                            slot={slot}
                            projectId={project.id}
                            isActive={isActive}
                            isHeroInCaseStudyPose={isHeroInCaseStudyPose}
                            screenTier={screenTier}
                            smoothVirtualIdx={smoothVirtualIdx}
                            overviewSpring={overviewSpring}
                            caseStudyPoseSpring={caseStudyPoseSpring}
                            centeredLayoutSpring={centeredLayoutSpring}
                            counterBreathingY={counterBreathingY}
                            heroCardScrollY={heroCardScrollY}
                            heroInnerImageCounterY={heroInnerImageCounterY}
                            smoothScrollY={smoothScrollY}
                            onSelectSlot={selectVirtualSlot}
                            onOpenCaseStudy={openCaseStudyForSlot}
                          />
                        );
                      })}
                    </div>
                  </motion.div>

                  {/* TWO-PHASE ANIMATED SCROLL-DOWN CIRCLE BUTTON (Video @ 00:06-00:07 & 00:27: Phase 1 SVG stroke draw, Phase 2 solid center fill + arrow) */}
                  <AnimatePresence>
                    {isHeroInCaseStudyPose && !isScrolledInCaseStudy && (
                      <motion.button
                        initial={{ opacity: 1 }}
                        animate={{ opacity: 1 }}
                        exit={{
                          opacity: 0,
                          scale: 0,
                          transition: { duration: 0.25, ease: ROBIN_EASE },
                        }}
                        onClick={scrollToCaseStudyBody}
                        aria-label="انزل لتفاصيل المشروع"
                        className="group absolute bottom-9 sm:bottom-10 left-1/2 -translate-x-1/2 z-40 w-13 h-13 sm:w-14 sm:h-14 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300 cursor-pointer pointer-events-auto"
                      >
                        {/* Phase 1: Circular Stroke Drawing Around Perimeter */}
                        <svg
                          viewBox="0 0 56 56"
                          className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
                        >
                          <motion.circle
                            cx="28"
                            cy="28"
                            r="26"
                            fill="none"
                            stroke="#181818"
                            strokeWidth="1.5"
                            strokeDasharray="164"
                            initial={{ strokeDashoffset: 164 }}
                            animate={{ strokeDashoffset: 0 }}
                            transition={{
                              duration: 0.52,
                              delay: 0.12,
                              ease: [0.65, 0, 0.35, 1],
                            }}
                          />
                        </svg>

                        {/* Phase 2: Solid #181818 Disc Expanding from Center */}
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{
                            duration: 0.42,
                            delay: 0.48,
                            ease: ROBIN_EASE,
                          }}
                          className="absolute inset-[1px] rounded-full bg-[#181818] shadow-xl pointer-events-none"
                        />

                        {/* Phase 3: Crisp Down Arrow */}
                        <motion.span
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.32,
                            delay: 0.66,
                            ease: ROBIN_EASE,
                          }}
                          className="relative z-10 text-white"
                        >
                          <ArrowDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                        </motion.span>
                      </motion.button>
                    )}
                  </AnimatePresence>
                </section>

                {/* ============================================================
                    BELOW-THE-FOLD CASE STUDY SHEET + DARK LESSON BLOCK + 100VH NEXT-PROJECT AUTO-HANDOFF STAGE
                ============================================================ */}
                <AnimatePresence>
                  {isCaseStudyOpen && (
                    <motion.section
                      key="case-study-sheet"
                      ref={caseStudyBodyRef}
                      initial={{ opacity: 0, y: 48 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 48 }}
                      transition={{
                        duration: 0.68,
                        delay: 0.08,
                        ease: ROBIN_EASE,
                      }}
                      className={`relative z-30 bg-[#FFFFFF] text-[#181818] pt-28 ml-0 sm:ml-[8px] shadow-[0_-25px_60px_rgba(0,0,0,0.08)] ${
                        isHandoffPose && !isCaseStudyCurtainSettled
                          ? 'mt-0'
                          : '-mt-9'
                      }`}
                    >
                      {/* EDITORIAL CASE STUDY BODY */}
                      <div className="max-w-[980px] mx-auto px-6 md:px-14 text-right">
                        <motion.div
                          initial={{ opacity: 0, y: 40 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.25 }}
                          transition={{ duration: 0.7, ease: ROBIN_EASE }}
                          className="mb-24"
                        >
                          <div className="text-xs font-extrabold tracking-widest uppercase text-[#7A7D85] mb-4">
                            {isEn ? 'ABOUT THE PROJECT' : 'عن المشروع · ABOUT THE PROJECT'}
                          </div>
                          <h2
                            className="font-serif-display text-3xl sm:text-5xl md:text-[54px] font-extrabold text-[#181818] leading-[1.2] mb-14 max-w-[780px]"
                            style={{ textWrap: 'balance' }}
                          >
                            {activeProject.caseStudyHeadline}
                          </h2>

                          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start pt-8 border-t border-[#E8E8EC]">
                            <div className="md:col-span-8 space-y-6 text-lg md:text-xl text-[#3A3C42] leading-relaxed">
                              <p>{activeProject.caseStudyIntro}</p>
                              <p>{activeProject.caseStudySubIntro}</p>
                            </div>

                            <div className="md:col-span-4 space-y-7 bg-[#F8F8FA] p-7 border border-[#ECECEF]">
                              <div>
                                <div className="text-xs font-extrabold tracking-wider uppercase text-[#181818] mb-3">
                                  {isEn ? 'ROLE' : 'الدور والمهام · ROLE'}
                                </div>
                                <ul className="space-y-2 text-sm text-[#4A4D55]">
                                  {activeProject.roleList.map((item, i) => (
                                    <li
                                      key={i}
                                      className="flex items-center gap-2"
                                    >
                                      <span
                                        style={{
                                          backgroundColor:
                                            activeProject.dotActiveColor,
                                        }}
                                        className="w-1.5 h-1.5 rounded-full shrink-0"
                                      />
                                      <span>{item}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <div className="pt-5 border-t border-[#E4E4E8]">
                                <div className="text-xs font-extrabold tracking-wider uppercase text-[#181818] mb-1.5">
                                  {isEn ? 'DATE' : 'الفترة الزمنية · DATE'}
                                </div>
                                <div className="text-sm text-[#4A4D55]">
                                  {activeProject.year}
                                </div>
                              </div>

                              <div className="pt-5 border-t border-[#E4E4E8]">
                                <div className="text-xs font-extrabold tracking-wider uppercase text-[#181818] mb-1.5">
                                  {isEn ? 'CLIENT' : 'العميل · CLIENT'}
                                </div>
                                <div className="text-sm text-[#4A4D55]">
                                  {activeProject.client}
                                </div>
                              </div>

                              <div className="pt-5 border-t border-[#E4E4E8]">
                                <div className="text-xs font-extrabold tracking-wider uppercase text-[#181818] mb-1.5">
                                  {isEn ? 'STATUS' : 'الحالة · STATUS'}
                                </div>
                                <div className="text-sm font-semibold text-[#181818]">
                                  {activeProject.status}
                                </div>
                              </div>

                              <div className="pt-5 border-t border-[#E4E4E8]">
                                <div className="text-xs font-extrabold tracking-wider uppercase text-[#181818] mb-2.5">
                                  {isEn ? 'TECH STACK' : 'التقنيات · TECH STACK'}
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                  {activeProject.techStack.map((tech, idx) => (
                                    <span
                                      key={idx}
                                      className="px-2.5 py-1 text-xs font-bold bg-white border border-[#E2E2E8] text-[#2B2D35]"
                                    >
                                      {tech}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>

                        {/* 2. Multi-Chapter Case Study Narrative */}
                        <div className="space-y-20 sm:space-y-36 pb-20 sm:pb-32">
                          {activeProject.sections.map((sec, idx) => (
                            <div key={idx} className="space-y-10 sm:space-y-14">
                              <motion.div
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.25 }}
                                transition={{ duration: 0.7, ease: ROBIN_EASE }}
                                className="max-w-[720px] mx-auto"
                              >
                                <div className="text-xs font-bold tracking-wider uppercase text-[#7A7D85] mb-3">
                                  {sec.kicker}
                                </div>
                                <h3 className="font-serif-display text-2xl sm:text-4xl font-bold text-[#181818] leading-snug mb-6">
                                  {sec.headline}
                                </h3>
                                <div className="space-y-4">
                                  {sec.paragraphs.map((p, pIdx) => (
                                    <p
                                      key={pIdx}
                                      className="text-base sm:text-lg text-[#4A4D55] leading-relaxed"
                                    >
                                      {p}
                                    </p>
                                  ))}
                                </div>
                              </motion.div>

                              <motion.figure
                                initial={{ opacity: 0, y: 48 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{ duration: 0.75, ease: ROBIN_EASE }}
                                className="space-y-4"
                              >
                                {sec.layout === 'three-phones' ? (
                                  <div
                                    style={{
                                      backgroundColor:
                                        sec.stageBg || activeProject.bgColor,
                                    }}
                                    className="w-full py-12 sm:py-24 px-4 sm:px-12 flex flex-wrap items-center justify-center gap-6 sm:gap-8 md:gap-12 overflow-hidden shadow-inner"
                                  >
                                    {activeProject.phoneScreens.map(
                                      (screen, phoneIdx) => (
                                        <motion.div
                                          key={phoneIdx}
                                          initial={{
                                            opacity: 0,
                                            y: phoneIdx === 1 ? 24 : 56,
                                          }}
                                          whileInView={{
                                            opacity: 1,
                                            y: phoneIdx === 1 ? -20 : 0,
                                          }}
                                          viewport={{ once: true, amount: 0.2 }}
                                          transition={{
                                            duration: 0.75,
                                            delay: phoneIdx * 0.1,
                                            ease: ROBIN_EASE,
                                          }}
                                          className={`w-[240px] sm:w-64 h-[420px] sm:h-[470px] rounded-[32px] sm:rounded-[34px] p-3 shadow-2xl flex flex-col justify-between ${
                                            screen.dark
                                              ? 'bg-[#121216] text-white border border-white/10'
                                              : 'bg-[#FFFFFF] text-[#181818] border border-black/10'
                                          }`}
                                        >
                                          <div className="flex items-center justify-between px-2 pt-1 pb-2.5">
                                            <span className="text-[10px] font-bold tracking-wide opacity-80">
                                              {screen.badge}
                                            </span>
                                            <span
                                              style={{
                                                backgroundColor: screen.accent,
                                              }}
                                              className="w-2 h-2 rounded-full"
                                            />
                                          </div>

                                          <div className="relative flex-1 rounded-[22px] overflow-hidden mb-3">
                                            <img
                                              src={screen.imageUrl}
                                              alt={screen.title}
                                              referrerPolicy="no-referrer"
                                              className="w-full h-full object-cover"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                                            <div className="absolute bottom-3 left-3 right-3 text-white text-right">
                                              <div className="font-serif-display font-bold text-xl leading-tight">
                                                {screen.title}
                                              </div>
                                              <div className="text-xs text-white/85 mt-1">
                                                {screen.subtitle}
                                              </div>
                                            </div>
                                          </div>

                                          <div className="flex items-center justify-between px-2 py-1.5">
                                            <span className="text-xs font-bold opacity-85">
                                              <span dir="auto">{activeProject.title}</span>
                                            </span>
                                            <span
                                              style={{
                                                backgroundColor: screen.accent,
                                              }}
                                              className="px-3 py-1 rounded-full text-[10px] font-bold text-white shadow-sm"
                                            >
                                              {screen.metric}
                                            </span>
                                          </div>
                                        </motion.div>
                                      )
                                    )}
                                  </div>
                                ) : sec.layout === 'split-screens' ? (
                                  <div className="w-full h-[350px] sm:h-[500px] overflow-hidden shadow-xl">
                                    <ProjectArtwork
                                      projectId={activeProject.id}
                                      variant="section-2"
                                    />
                                  </div>
                                ) : (
                                  <div className="w-full h-[350px] sm:h-[540px] overflow-hidden shadow-xl">
                                    <ProjectArtwork
                                      projectId={activeProject.id}
                                      variant="section-1"
                                    />
                                  </div>
                                )}
                                <figcaption className="text-xs text-[#7A7D85] tracking-wide text-center pt-2">
                                  {sec.caption}
                                </figcaption>
                              </motion.figure>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* 3. FULL-WIDTH DARK CHARCOAL "WHAT DID I LEARN?" SECTION */}
                      <div className="w-full bg-[#121212] text-white pt-20 sm:pt-36 pb-12 sm:pb-14 px-5 sm:px-8 md:px-14">
                        <motion.div
                          initial={{ opacity: 0, y: 36 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.35 }}
                          transition={{ duration: 0.75, ease: ROBIN_EASE }}
                          className="max-w-[780px] mx-auto text-right"
                        >
                          <div className="text-xs font-bold tracking-widest uppercase text-white/50 mb-3">
                            04 · خلاصة التجربة
                          </div>
                          <h3 className="font-serif-display text-3xl sm:text-6xl font-extrabold text-white leading-tight mb-8 sm:mb-14">
                            ماذا تعلمت؟
                          </h3>

                          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-start">
                            <div className="md:col-span-5 text-xl sm:text-2xl font-bold text-white leading-snug">
                              {activeProject.lessonTitle}
                            </div>
                            <p className="md:col-span-7 text-base sm:text-lg text-white/75 leading-relaxed">
                              {activeProject.lessonBody}
                            </p>
                          </div>

                          <div className="mt-20 sm:mt-28 pt-8 text-center">
                            <button
                              onClick={triggerNextProjectHandoff}
                              className="text-xs font-medium tracking-wide text-white/70 hover:text-white transition-colors cursor-pointer"
                            >
                              {isEn
                                ? 'Keep scrolling or click to continue to the next project'
                                : 'استمر بالتمرير أو انقر للانتقال إلى المشروع التالي'}
                            </button>
                          </div>
                        </motion.div>
                      </div>

                      {/* 4. FULL-VIEWPORT (100VH) NEXT-PROJECT SEAMLESS SCROLL HANDOFF STAGE */}
                      <div
                        ref={nextProjectStageRef}
                        onClick={triggerNextProjectHandoff}
                        style={{
                          backgroundColor: handoffDisplayProject.bgColor,
                        }}
                        className="relative ml-0 sm:-ml-[8px] w-screen h-[100dvh] overflow-hidden cursor-pointer select-none"
                      >
                        <div className="absolute top-0 inset-x-0 h-[6px] bg-black/10 z-30">
                          <div
                            style={{
                              width: `${Math.min(
                                100,
                                Math.round(nextProjectScrollProgress * 104)
                              )}%`,
                              backgroundColor: handoffDisplayProject.titleColor,
                            }}
                            className="h-full transition-all duration-100"
                          />
                        </div>

                        <div className="w-full h-[100dvh] max-w-[1440px] mx-auto px-5 sm:px-8 md:px-16 flex items-center relative">
                          <div className="w-full lg:w-5/12 h-full relative z-30 text-right pointer-events-none">
                            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2">
                              <div
                                style={{
                                  transform: `translate3d(${titleCenteredX}px, ${titleCenteredY}px, 0px)`,
                                }}
                                className="relative h-[82px] sm:h-[118px] md:h-[132px] flex items-center justify-center sm:justify-start"
                              >
                                <h2
                                  style={{
                                    color: handoffDisplayProject.titleColor,
                                  }}
                                  className="font-serif-display text-[44px] sm:text-8xl md:text-[106px] font-extrabold leading-none tracking-tight whitespace-nowrap"
                                >
                                  {handoffDisplayProject.title}
                                </h2>
                              </div>
                            </div>
                          </div>

                          <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-20">
                            <div
                              style={{
                                transform: `translate3d(${caseStudyCardBaseX}px, ${caseStudyCardBaseY}px, 0px) scale(1.064)`,
                              }}
                              className="w-[236px] sm:w-[420px] md:w-[500px] lg:w-[560px] h-[164px] sm:h-[290px] md:h-[340px] lg:h-[380px] flex items-center justify-center transform-gpu"
                            >
                              <motion.div
                                style={{
                                  skewX: 10,
                                  rotateY: 9,
                                  rotateX: 3.5,
                                  transformPerspective: 1200,
                                }}
                                className="w-full h-full overflow-hidden shadow-[0_38px_80px_-18px_rgba(0,0,0,0.52)] transform-gpu"
                              >
                                <div
                                  style={{
                                    transform: 'skewX(-10deg) scale(1.22)',
                                  }}
                                  className="w-full h-full transform-gpu"
                                >
                                  <ProjectArtwork
                                    projectId={handoffDisplayProject.id}
                                    isGrayscale={false}
                                    variant="cover"
                                  />
                                </div>
                              </motion.div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.section>
                  )}
                </AnimatePresence>
              </div>

            {/* ============================================================
                INTERACTIVE PAGINATION RAIL & SCRUBBING MENU
                - Mobile: Centered horizontal bar at bottom (inverted orientation)
                - Tablet/Desktop: Vertical rail on the left side
            ============================================================ */}
            <motion.nav
              dir="ltr"
              aria-label="تنقل المشاريع"
              onMouseEnter={() => {
                if (window.matchMedia('(pointer: coarse)').matches) return;
                if (screenTier === 'mobile') return;
                handleNavMouseEnter();
              }}
              onMouseLeave={handleNavMouseLeave}
              animate={{
                opacity: isCenteredLayoutPose ? 0 : 1,
                x:
                  screenTier === 'mobile'
                    ? 0
                    : isCenteredLayoutPose
                    ? -30
                    : 0,
                y:
                  screenTier === 'mobile'
                    ? isCenteredLayoutPose
                      ? 24
                      : 0
                    : 0,
              }}
              transition={{ duration: 0.4, ease: ROBIN_EASE }}
              className={`fixed bottom-5 sm:bottom-auto left-1/2 sm:left-6 md:left-11 -translate-x-1/2 sm:translate-x-0 sm:top-1/2 sm:-translate-y-1/2 z-40 py-2.5 sm:py-6 px-4 sm:pr-8 sm:pl-2 ${
                isCenteredLayoutPose
                  ? 'pointer-events-none'
                  : 'pointer-events-auto'
              }`}
            >
              <div className="flex flex-row sm:flex-col items-center sm:items-start gap-3 sm:gap-2.5">
                {projects.map((proj, idx) => {
                  const isCurrent = idx === activeIndex;
                  const staggerDelay = idx * 0.032;

                  return (
                    <button
                      key={proj.id}
                      onMouseEnter={() => {
                        if (window.matchMedia('(pointer: coarse)').matches)
                          return;
                        if (screenTier === 'mobile') return;
                        handleNavMouseEnter();
                        selectProjectByIndex(idx);
                      }}
                      onClick={() => {
                        selectProjectByIndex(idx);
                        setIsNavOverviewOpen(false);
                      }}
                      aria-label={`اختر مشروع ${proj.title}`}
                      className="group relative flex items-center justify-start gap-0 sm:gap-4 py-1 cursor-pointer select-none text-left"
                    >
                      {/* Capsule Pill (Horizontal on Mobile, Vertical on Tablet/Desktop) */}
                      <span className="w-[16px] sm:w-[8px] flex items-center justify-center shrink-0">
                        <span
                          style={{
                            backgroundColor: isCurrent
                              ? isNavOverviewOpen
                                ? proj.titleColor
                                : activeProject.dotActiveColor
                              : isNavOverviewOpen
                              ? 'rgba(255, 255, 255, 0.32)'
                              : activeProject.dotInactiveColor,
                          }}
                          className="block w-[14px] h-[6px] sm:w-[6px] sm:h-[14px] rounded-full transition-colors duration-300"
                        />
                      </span>

                      {/* Project Name + Staggered Skewed Parallelogram Wipe Bar (Tablet/Desktop) */}
                      <div className="hidden sm:flex relative items-center px-2 py-0.5">
                        <motion.span
                          key={`label-${proj.id}-${navAnimCycle}-${isNavOverviewOpen ? 'open' : 'closed'}`}
                          initial={{
                            opacity: isNavOverviewOpen ? 0 : 1,
                            clipPath: isNavOverviewOpen
                              ? 'inset(0% 100% 0% 0%)'
                              : 'inset(0% 0% 0% 0%)',
                          }}
                          animate={{
                            opacity: isNavOverviewOpen ? 1 : 0,
                            clipPath: isNavOverviewOpen
                              ? 'inset(0% 0% 0% 0%)'
                              : 'inset(0% 100% 0% 0%)',
                          }}
                          transition={{
                            duration: 0.28,
                            delay: isNavOverviewOpen
                              ? staggerDelay + 0.19
                              : staggerDelay + 0.08,
                            ease: ROBIN_EASE,
                          }}
                          style={{
                            color: isCurrent
                              ? '#FFFFFF'
                              : 'rgba(255, 255, 255, 0.48)',
                          }}
                          className="block text-[13px] font-extrabold tracking-[0.12em] uppercase whitespace-nowrap transition-colors duration-150"
                        >
                          {proj.title}
                        </motion.span>

                        {/* Solid Skewed Parallelogram Wipe Bar (`skewX(-24deg)`) */}
                        {navAnimCycle > 0 && (
                          <motion.span
                            key={`bar-${proj.id}-${navAnimCycle}-${isNavOverviewOpen ? 'open' : 'closed'}`}
                            initial={{
                              clipPath: isNavOverviewOpen
                                ? 'inset(0% 100% 0% 0%)'
                                : 'inset(0% 0% 0% 100%)',
                            }}
                            animate={{
                              clipPath: isNavOverviewOpen
                                ? [
                                    'inset(0% 100% 0% 0%)',
                                    'inset(0% 0% 0% 0%)',
                                    'inset(0% 0% 0% 100%)',
                                  ]
                                : [
                                    'inset(0% 0% 0% 100%)',
                                    'inset(0% 0% 0% 0%)',
                                    'inset(0% 100% 0% 0%)',
                                  ],
                            }}
                            transition={{
                              duration: 0.48,
                              delay: staggerDelay,
                              times: [0, 0.48, 1],
                              ease: [0.65, 0, 0.35, 1],
                            }}
                            style={{
                              transform: 'skewX(-24deg)',
                              backgroundColor: isCurrent
                                ? proj.titleColor
                                : 'rgba(255, 255, 255, 0.55)',
                            }}
                            className="absolute inset-y-0.5 -inset-x-1 pointer-events-none"
                          />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
      <Analytics />
    </div>
  );
}
