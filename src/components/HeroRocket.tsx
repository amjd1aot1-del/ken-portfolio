import React, { useEffect } from 'react';
import {
  motion,
  MotionValue,
  useMotionValue,
  useTransform,
  animate,
} from 'motion/react';

// منحنى التسارع السينمائي المطابق للفيديو (00:00 -> 00:03)
const VIDEO_LAUNCH_EASE: [number, number, number, number] = [0.19, 1, 0.22, 1];

export interface HeroRocketProps {
  progress?: MotionValue<number>;
  scrollProgress?: MotionValue<number>;
  mouseX?: MotionValue<number>;
  mouseY?: MotionValue<number>;
  isWipingUp?: boolean;
}

export interface HeroCloudsProps {
  progress?: MotionValue<number>;
  scrollProgress?: MotionValue<number>;
  mouseX?: MotionValue<number>;
  mouseY?: MotionValue<number>;
  isWipingUp?: boolean;
}

/**
 * HeroRocket (Pure GPU 120fps Architecture):
 * - Zero CPU SVG `<filter>` (`feGaussianBlur`) tags — uses hardware-accelerated multi-stop vector gradients.
 * - Zero redundant spring chains — reads parent `progress`, `mouseX`, `mouseY` directly on the GPU compositor.
 */
export const HeroRocket: React.FC<HeroRocketProps> = React.memo(({
  progress,
  mouseX,
  mouseY,
  isWipingUp = false,
}) => {
  const autoProgress = useMotionValue(0);
  const fallbackMouseX = useMotionValue(0);
  const fallbackMouseY = useMotionValue(0);

  useEffect(() => {
    if (progress) return;
    autoProgress.set(0);
    const controls = animate(autoProgress, 1, {
      duration: 2.8,
      delay: 0.12,
      ease: VIDEO_LAUNCH_EASE,
    });
    return () => controls.stop();
  }, [progress, autoProgress]);

  const effectiveProgress = progress || autoProgress;
  const activeMouseX = mouseX || fallbackMouseX;
  const activeMouseY = mouseY || fallbackMouseY;

  const rocketParallaxX = useTransform(activeMouseX, [-1, 1], [-12, 12]);
  const rocketParallaxY = useTransform(activeMouseY, [-1, 1], [-6, 6]);
  const rocketTilt = useTransform(activeMouseX, [-1, 1], [-2.2, 2.2]);

  // مسار صعود الصاروخ من تحت الغيوم (00:00) إلى قمة الدائرة الوردية خلف العنوان (00:03)
  const rocketY = useTransform(
    effectiveProgress,
    [0, 0.12, 0.28, 0.62, 1],
    [470, 385, 295, 118, 0]
  );

  const rocketOpacity = useTransform(
    effectiveProgress,
    [0, 0.08, 0.18, 1],
    [0, 0.55, 1, 1]
  );
  const contrailScaleY = useTransform(
    effectiveProgress,
    [0, 0.2, 0.62, 1],
    [0.15, 0.48, 0.85, 1]
  );

  return (
    <motion.div
      dir="ltr"
      style={{
        x: rocketParallaxX,
        y: rocketParallaxY,
        rotate: rocketTilt,
      }}
      className="pointer-events-none select-none absolute bottom-0 left-1/2 -translate-x-1/2 z-10 h-[430px] sm:h-[530px] md:h-[585px] scale-[0.78] sm:scale-[0.92] md:scale-100 origin-bottom flex flex-col items-center justify-start transform-gpu will-change-transform"
    >
      <motion.div
        animate={isWipingUp ? { y: -320, opacity: 0 } : { y: 0, opacity: 1 }}
        transition={{ duration: 0.62, ease: VIDEO_LAUNCH_EASE }}
        className="relative flex flex-col items-center transform-gpu will-change-[transform,opacity]"
      >
        <motion.div
          style={{
            y: rocketY,
            opacity: rocketOpacity,
          }}
          className="relative flex flex-col items-center transform-gpu will-change-[transform,opacity]"
        >
        {/* الصاروخ الوردي ثلاثي الأبعاد (Pure Vector Gradients - Zero CPU Filter) */}
        <div className="relative w-[24px] h-[62px] flex flex-col items-center z-20">
          <svg
            viewBox="0 0 36 92"
            className="w-full h-full overflow-visible"
          >
            <defs>
              <linearGradient id="rocket3DBody" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FFF5F4" />
                <stop offset="28%" stopColor="#FDD0CE" />
                <stop offset="65%" stopColor="#F29595" />
                <stop offset="100%" stopColor="#DE6D6D" />
              </linearGradient>
              <linearGradient id="rocket3DFin" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#F08A8A" />
                <stop offset="100%" stopColor="#D45B5B" />
              </linearGradient>
              <radialGradient id="rocketSoftHalo" cx="50%" cy="55%" r="50%">
                <stop offset="0%" stopColor="#E06C6C" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#E06C6C" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* هالة ظل ناعمة بالـ RadialGradient بدلاً من drop-shadow الثقيل */}
            <ellipse cx="18" cy="48" rx="18" ry="42" fill="url(#rocketSoftHalo)" />

            <path
              d="M11 54 L3 76 C2.5 79, 5.5 80, 8 77 L13 68 Z"
              fill="url(#rocket3DFin)"
            />
            <path
              d="M25 54 L33 76 C33.5 79, 30.5 80, 28 77 L23 68 Z"
              fill="url(#rocket3DFin)"
            />
            <path
              d="M18 2 C24.5 18, 26.5 42, 24.5 71 C24.5 74.5, 21.5 76.5, 18 76.5 C14.5 76.5, 11.5 74.5, 11.5 71 C9.5 42, 11.5 18, 18 2 Z"
              fill="url(#rocket3DBody)"
            />
            <path
              d="M16.5 9 C13 24, 12.2 45, 13.2 67"
              stroke="#FFFFFF"
              strokeWidth="1.8"
              strokeLinecap="round"
              fill="none"
              opacity="0.9"
            />
            <rect
              x="16.8"
              y="52"
              width="2.4"
              height="25"
              rx="1.2"
              fill="#CF5656"
            />
          </svg>
        </div>

        {/* عمود الدخان الأبيض المخروطي الناعم (Hardware-Accelerated Multi-Gradient Plume) */}
        <motion.div
          style={{
            scaleY: contrailScaleY,
            transformOrigin: 'top center',
          }}
          className="relative -mt-3 flex flex-col items-center z-10 pointer-events-none transform-gpu will-change-transform"
        >
          <svg
            viewBox="0 0 320 540"
            className="w-[260px] sm:w-[320px] h-[510px] sm:h-[540px] overflow-visible"
          >
            <defs>
              <linearGradient id="plumeCoreGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
                <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0.97" />
                <stop offset="82%" stopColor="#FFFFFF" stopOpacity="0.88" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="plumeSoftAuraGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
                <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.45" />
                <stop offset="88%" stopColor="#FFFFFF" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>
              <radialGradient id="plumeBaseMistGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
                <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* الهالة الخارجية الناعمة للعادم بدون feGaussianBlur */}
            <path
              d="M153 0 L167 0 C173 175, 204 355, 294 535 L26 535 C116 355, 147 175, 153 0 Z"
              fill="url(#plumeSoftAuraGrad)"
            />
            {/* القلب الأبيض الناصع للعادم */}
            <path
              d="M156.5 0 L163.5 0 C166.5 180, 184 360, 246 525 L74 525 C136 360, 153.5 180, 156.5 0 Z"
              fill="url(#plumeCoreGrad)"
            />
            {/* ضباب قاعدة العادم بتدرج شعاعي فوري على GPU */}
            <ellipse
              cx="160"
              cy="465"
              rx="135"
              ry="70"
              fill="url(#plumeBaseMistGrad)"
            />
          </svg>
        </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
});

/**
 * HeroClouds (120FPS Pure GPU Layer Architecture):
 * - Every cloud wing is rasterized ONCE as a static GPU texture and moved strictly via `translate3d(x, y, 0)` and `scale`.
 * - Zero SVG `<filter>` tags (`feDropShadow`/`feGaussianBlur`) and zero per-frame SVG `<path>` geometry mutations.
 * - Preserves full multi-layer parting (Coral-Pink, Mint-Sage, Foreground White), thrust valley glow, and the 00:04 upward wipe.
 */
export const HeroClouds: React.FC<HeroCloudsProps> = React.memo(({
  progress,
  scrollProgress,
  mouseX,
  mouseY,
  isWipingUp = false,
}) => {
  const autoProgress = useMotionValue(0);
  const fallbackScrollProgress = useMotionValue(0);
  const fallbackMouseX = useMotionValue(0);
  const fallbackMouseY = useMotionValue(0);

  useEffect(() => {
    if (progress) return;
    autoProgress.set(0);
    const controls = animate(autoProgress, 1, {
      duration: 2.8,
      delay: 0.12,
      ease: VIDEO_LAUNCH_EASE,
    });
    return () => controls.stop();
  }, [progress, autoProgress]);

  const effectiveProgress = progress || autoProgress;
  const activeScroll = scrollProgress || fallbackScrollProgress;
  const activeMouseX = mouseX || fallbackMouseX;
  const activeMouseY = mouseY || fallbackMouseY;

  // ============================================================
  // تفاعل موجة دفع الصاروخ (Rocket Thrust Shockwave: 00:01 -> 00:02)
  // ============================================================
  const thrustShockwaveScale = useTransform(
    effectiveProgress,
    [0, 0.18, 0.42, 0.75, 1],
    [0.9, 0.95, 1.05, 1.015, 1]
  );
  const thrustValleyPushLeft = useTransform(
    effectiveProgress,
    [0, 0.2, 0.48, 1],
    [45, 15, -26, -18]
  );
  const thrustValleyPushRight = useTransform(
    effectiveProgress,
    [0, 0.2, 0.48, 1],
    [-45, -15, 26, 18]
  );
  const thrustGlowOpacity = useTransform(
    effectiveProgress,
    [0, 0.15, 0.4, 0.85, 1],
    [0, 0.85, 1, 0.65, 0.45]
  );

  // ============================================================
  // 1. الطبقة الوردية الخلفية (Back Coral Clouds)
  // ============================================================
  const pinkY = useTransform(
    effectiveProgress,
    [0, 0.24, 0.62, 1],
    [240, 92, 18, 0]
  );
  const pinkLeftX = useTransform(
    effectiveProgress,
    [0, 0.28, 0.65, 1],
    [92, 26, -24, -18]
  );
  const pinkRightX = useTransform(
    effectiveProgress,
    [0, 0.28, 0.65, 1],
    [-92, -26, 24, 18]
  );

  const bgMouseX = useTransform(activeMouseX, [-1, 1], [-14, 14]);
  const bgMouseY = useTransform(activeMouseY, [-1, 1], [-7, 7]);
  const bgScrollLeft = useTransform(activeScroll, [0, 1], [0, -52]);
  const bgScrollRight = useTransform(activeScroll, [0, 1], [0, 52]);

  const totalPinkLeftX = useTransform(
    [pinkLeftX, bgScrollLeft, bgMouseX],
    ([px, sx, mx]: number[]) => (px ?? 0) + (sx ?? 0) + (mx ?? 0)
  );
  const totalPinkRightX = useTransform(
    [pinkRightX, bgScrollRight, bgMouseX],
    ([px, sx, mx]: number[]) => (px ?? 0) + (sx ?? 0) + (mx ?? 0)
  );
  const totalPinkY = useTransform(
    [pinkY, bgMouseY],
    ([py, my]: number[]) => (py ?? 0) + (my ?? 0)
  );

  // ============================================================
  // 2. الطبقة الخضراء الوسطى (Mid Mint-Sage Clouds)
  // ============================================================
  const mintY = useTransform(
    effectiveProgress,
    [0, 0.26, 0.62, 1],
    [152, 50, 10, 0]
  );
  const mintLeftX = useTransform(effectiveProgress, [0, 0.3, 1], [72, 16, -22]);
  const mintRightX = useTransform(effectiveProgress, [0, 0.3, 1], [-72, -16, 22]);

  const mgMouseX = useTransform(activeMouseX, [-1, 1], [-24, 24]);
  const mgMouseY = useTransform(activeMouseY, [-1, 1], [-10, 10]);
  const mgScrollLeft = useTransform(activeScroll, [0, 1], [0, -72]);
  const mgScrollRight = useTransform(activeScroll, [0, 1], [0, 72]);

  const totalMintLeftX = useTransform(
    [mintLeftX, mgScrollLeft, mgMouseX],
    ([lx, sx, mx]: number[]) => (lx ?? 0) + (sx ?? 0) + (mx ?? 0)
  );
  const totalMintRightX = useTransform(
    [mintRightX, mgScrollRight, mgMouseX],
    ([rx, sx, mx]: number[]) => (rx ?? 0) + (sx ?? 0) + (mx ?? 0)
  );
  const totalMintY = useTransform(
    [mintY, mgMouseY],
    ([my, mmy]: number[]) => (my ?? 0) + (mmy ?? 0)
  );

  // ============================================================
  // 3. الطبقة البيضاء الأمامية (Foreground White Clouds)
  // ============================================================
  const whiteY = useTransform(
    effectiveProgress,
    [0, 0.26, 0.65, 1],
    [112, 36, 8, 0]
  );
  const fgMouseX = useTransform(activeMouseX, [-1, 1], [-34, 34]);
  const fgMouseY = useTransform(activeMouseY, [-1, 1], [-14, 14]);
  const fgScrollLeft = useTransform(activeScroll, [0, 1], [0, -90]);
  const fgScrollRight = useTransform(activeScroll, [0, 1], [0, 90]);

  const totalWhiteLeftX = useTransform(
    [thrustValleyPushLeft, fgScrollLeft, fgMouseX],
    ([wx, sx, mx]: number[]) => (wx ?? 0) + (sx ?? 0) + (mx ?? 0)
  );
  const totalWhiteRightX = useTransform(
    [thrustValleyPushRight, fgScrollRight, fgMouseX],
    ([wx, sx, mx]: number[]) => (wx ?? 0) + (sx ?? 0) + (mx ?? 0)
  );
  const totalWhiteY = useTransform(
    [whiteY, fgMouseY],
    ([wy, my]: number[]) => (wy ?? 0) + (my ?? 0)
  );

  // دوامات البخار الفردية في وادي الإطلاق الأوسط
  const vortexLeftX = useTransform(
    effectiveProgress,
    [0, 0.2, 0.55, 1],
    [35, 10, -32, -22]
  );
  const vortexRightX = useTransform(
    effectiveProgress,
    [0, 0.2, 0.55, 1],
    [-35, -10, 32, 22]
  );
  const vortexY = useTransform(
    effectiveProgress,
    [0, 0.25, 0.6, 1],
    [88, 24, -12, 0]
  );
  const vortexScale = useTransform(
    effectiveProgress,
    [0, 0.2, 0.5, 1],
    [0.55, 0.85, 1.15, 1.03]
  );

  return (
    <motion.div
      dir="ltr"
      animate={isWipingUp ? { y: '-82vh' } : { y: 0 }}
      transition={{ duration: 0.82, ease: VIDEO_LAUNCH_EASE }}
      className="pointer-events-none select-none absolute inset-x-0 bottom-0 h-[285px] sm:h-[380px] md:h-[440px] overflow-visible z-30 transform-gpu will-change-transform"
    >
      {/* ============================================================
          1. الغيوم الوردية الخلفية التفاعلية (Static Rasterized SVGs + Pure GPU Translate)
      ============================================================ */}
      <motion.div
        style={{
          y: totalPinkY,
          scale: thrustShockwaveScale,
          transformOrigin: 'bottom center',
        }}
        className="absolute inset-x-0 bottom-0 h-full z-10 pointer-events-none transform-gpu will-change-transform"
      >
        {/* الجناح الوردي الأيسر */}
        <motion.div
          style={{ x: totalPinkLeftX }}
          className="absolute left-[-8%] sm:left-[-5%] bottom-0 w-[72%] sm:w-[60%] h-[240px] sm:h-[350px] md:h-[405px] transform-gpu will-change-transform"
        >
          <svg
            viewBox="0 0 900 450"
            preserveAspectRatio="xMinYMax meet"
            className="w-full h-full overflow-visible"
          >
            <defs>
              <linearGradient
                id="coralBackGradL"
                x1="0"
                y1="40"
                x2="0"
                y2="420"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#FFE8E6" />
                <stop offset="24%" stopColor="#F9B5B4" />
                <stop offset="68%" stopColor="#F19695" />
                <stop offset="100%" stopColor="#E98382" />
              </linearGradient>
              <linearGradient
                id="coralFrontLobeGradL"
                x1="0"
                y1="130"
                x2="0"
                y2="440"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#FFF3F2" />
                <stop offset="32%" stopColor="#FAC4C3" />
                <stop offset="100%" stopColor="#F29D9C" />
              </linearGradient>
            </defs>

            <path
              d="M -40 450 L -40 160 A 155 155 0 0 1 215 115 A 165 165 0 0 1 510 175 A 135 135 0 0 1 710 275 A 105 105 0 0 1 830 375 L 830 450 Z"
              fill="url(#coralBackGradL)"
            />
            <path
              d="M -30 450 L -30 235 A 142 142 0 0 1 215 205 A 138 138 0 0 1 465 258 A 118 118 0 0 1 655 340 L 655 450 Z"
              fill="url(#coralFrontLobeGradL)"
              opacity="0.94"
            />
          </svg>
        </motion.div>

        {/* الجناح الوردي الأيمن */}
        <motion.div
          style={{ x: totalPinkRightX }}
          className="absolute right-[-5%] bottom-0 w-[64%] sm:w-[56%] h-[310px] sm:h-[385px] transform-gpu will-change-transform"
        >
          <svg
            viewBox="0 0 900 450"
            preserveAspectRatio="xMaxYMax meet"
            className="w-full h-full overflow-visible"
          >
            <defs>
              <linearGradient
                id="coralBackGradR"
                x1="0"
                y1="60"
                x2="0"
                y2="420"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#FFE8E6" />
                <stop offset="25%" stopColor="#F9B5B4" />
                <stop offset="70%" stopColor="#F19695" />
                <stop offset="100%" stopColor="#E98382" />
              </linearGradient>
            </defs>
            <path
              d="M 120 450 L 120 350 A 115 115 0 0 1 295 255 A 155 155 0 0 1 575 165 A 160 160 0 0 1 865 140 L 940 140 L 940 450 Z"
              fill="url(#coralBackGradR)"
            />
            <path
              d="M 220 450 L 220 355 A 120 120 0 0 1 420 265 A 145 145 0 0 1 695 215 L 920 215 L 920 450 Z"
              fill="url(#coralFrontLobeGradL)"
              opacity="0.9"
            />
          </svg>
        </motion.div>
      </motion.div>

      {/* ============================================================
          2. الغيوم الخضراء الوسطى التفاعلية (Mint-Sage Clouds - Pure GPU Layers)
      ============================================================ */}
      <motion.div
        style={{ y: totalMintY }}
        className="absolute inset-x-0 bottom-0 h-full z-20 pointer-events-none transform-gpu will-change-transform"
      >
        {/* جناح المينت الأيسر */}
        <motion.div
          style={{ x: totalMintLeftX }}
          className="absolute left-[-4%] bottom-0 w-[58%] sm:w-[50%] h-[260px] sm:h-[325px] transform-gpu will-change-transform"
        >
          <svg
            viewBox="0 0 800 400"
            preserveAspectRatio="xMinYMax meet"
            className="w-full h-full overflow-visible"
          >
            <defs>
              <linearGradient
                id="mintUnifiedGradL"
                x1="0"
                y1="50"
                x2="0"
                y2="380"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#F7FBF6" />
                <stop offset="35%" stopColor="#E4F0E2" />
                <stop offset="100%" stopColor="#D4E5D2" />
              </linearGradient>
            </defs>
            <path
              d="M -30 400 L -30 165 A 150 150 0 0 1 230 160 A 135 135 0 0 1 465 225 A 110 110 0 0 1 635 310 L 635 400 Z"
              fill="url(#mintUnifiedGradL)"
            />
          </svg>
        </motion.div>

        {/* جناح المينت الأيمن الضخم */}
        <motion.div
          style={{ x: totalMintRightX }}
          className="absolute right-[-4%] bottom-0 w-[64%] sm:w-[56%] h-[305px] sm:h-[380px] transform-gpu will-change-transform"
        >
          <svg
            viewBox="0 0 850 430"
            preserveAspectRatio="xMaxYMax meet"
            className="w-full h-full overflow-visible"
          >
            <defs>
              <linearGradient
                id="mintUnifiedGradR"
                x1="0"
                y1="25"
                x2="0"
                y2="390"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#F9FCF8" />
                <stop offset="32%" stopColor="#E3EFE1" />
                <stop offset="75%" stopColor="#D5E6D3" />
                <stop offset="100%" stopColor="#CBE0C8" />
              </linearGradient>
              <linearGradient
                id="mintInnerLobeR"
                x1="0"
                y1="120"
                x2="0"
                y2="410"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="45%" stopColor="#EBF5E9" />
                <stop offset="100%" stopColor="#DCECD9" />
              </linearGradient>
            </defs>
            <path
              d="M 110 430 L 110 320 A 115 115 0 0 1 285 225 A 155 155 0 0 1 555 130 A 170 170 0 0 1 880 100 L 880 430 Z"
              fill="url(#mintUnifiedGradR)"
            />
            <path
              d="M 180 430 L 180 335 A 125 125 0 0 1 395 250 A 145 145 0 0 1 665 195 A 140 140 0 0 1 880 185 L 880 430 Z"
              fill="url(#mintInnerLobeR)"
              opacity="0.9"
            />
          </svg>
        </motion.div>
      </motion.div>

      {/* ============================================================
          3. الغيوم البيضاء الأمامية + دوامات وادي الصاروخ + الستارة البيضاء
      ============================================================ */}
      <motion.div
        style={{ y: totalWhiteY }}
        className="absolute inset-x-0 bottom-0 h-full z-30 pointer-events-none transform-gpu will-change-transform"
      >
        {/* توهج وادي الغيوم الأوسط بتدرج شعاعي فوري بدون blur-2xl الثقيل */}
        <motion.div
          style={{
            opacity: thrustGlowOpacity,
            scale: vortexScale,
            background:
              'radial-gradient(ellipse at 50% 65%, rgba(255,255,255,0.98) 0%, rgba(255,245,245,0.72) 42%, rgba(255,255,255,0) 76%)',
          }}
          className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-[10px] w-[460px] h-[190px] rounded-full transform-gpu will-change-[transform,opacity]"
        />

        {/* دوامات الغيوم البيضاء الفردية على جانبي الصاروخ */}
        <motion.div
          style={{
            x: vortexLeftX,
            y: vortexY,
            scale: vortexScale,
          }}
          className="pointer-events-none absolute left-[calc(50%-185px)] bottom-[18px] w-[210px] h-[135px] rounded-full bg-white transform-gpu will-change-transform"
        />
        <motion.div
          style={{
            x: vortexRightX,
            y: vortexY,
            scale: vortexScale,
          }}
          className="pointer-events-none absolute right-[calc(50%-185px)] bottom-[18px] w-[210px] h-[135px] rounded-full bg-white transform-gpu will-change-transform"
        />

        {/* السحابة البيضاء الأمامية اليسرى */}
        <motion.div
          style={{ x: totalWhiteLeftX }}
          className="absolute left-[-5%] bottom-0 w-[72%] sm:w-[66%] h-[225px] sm:h-[280px] transform-gpu will-change-transform"
        >
          <svg
            viewBox="0 0 960 340"
            preserveAspectRatio="xMinYMax meet"
            className="w-full h-full overflow-visible"
          >
            <defs>
              <linearGradient
                id="whiteCloudGradL"
                x1="0"
                y1="30"
                x2="0"
                y2="320"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="65%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#F6FAF6" />
              </linearGradient>
            </defs>
            <path
              d="M -40 340 L -40 145 A 145 145 0 0 1 205 145 A 130 130 0 0 1 425 168 A 120 120 0 0 1 625 190 A 110 110 0 0 1 805 225 A 95 95 0 0 1 935 285 L 935 340 Z"
              fill="url(#whiteCloudGradL)"
            />
          </svg>
        </motion.div>

        {/* السحابة البيضاء الأمامية اليمنى */}
        <motion.div
          style={{ x: totalWhiteRightX }}
          className="absolute right-[-5%] bottom-0 w-[72%] sm:w-[66%] h-[225px] sm:h-[280px] transform-gpu will-change-transform"
        >
          <svg
            viewBox="0 0 960 340"
            preserveAspectRatio="xMaxYMax meet"
            className="w-full h-full overflow-visible"
          >
            <defs>
              <linearGradient
                id="whiteCloudGradR"
                x1="0"
                y1="30"
                x2="0"
                y2="320"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="65%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#F6FAF6" />
              </linearGradient>
            </defs>
            <path
              d="M 25 340 L 25 285 A 95 95 0 0 1 155 225 A 110 110 0 0 1 335 190 A 125 125 0 0 1 535 165 A 135 135 0 0 1 755 140 A 145 145 0 0 1 1000 135 L 1000 340 Z"
              fill="url(#whiteCloudGradR)"
            />
          </svg>
        </motion.div>

        {/* وسادة البخار الناعمة في قلب الوادي بتدرج شعاعي بدون blur-xl */}
        <div
          style={{
            background:
              'radial-gradient(ellipse at 50% 55%, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.82) 48%, rgba(255,255,255,0) 78%)',
          }}
          className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-[20px] w-[420px] h-[135px] rounded-full"
        />

        {/* الجسر الأبيض السفلي + الستارة البيضاء الممتدة (165vh) التي تمسح الشاشة في الثانية 00:04 */}
        <div className="pointer-events-none absolute inset-x-[-15vw] bottom-0 h-[88px] bg-[#FFFFFF]" />
        <div className="pointer-events-none absolute inset-x-[-15vw] top-[calc(100%-4px)] h-[165vh] bg-[#FFFFFF]" />
      </motion.div>
    </motion.div>
  );
});