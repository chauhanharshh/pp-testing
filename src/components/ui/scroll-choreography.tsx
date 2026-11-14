"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

import { ReactNode } from "react";

interface ScrollChoreographyProps {
  className?: string;
  cards: {
    topLeft: ReactNode;
    topRight: ReactNode;
    bottomLeft: ReactNode;
    bottomRight: ReactNode;
    bottomLeftPhase2?: ReactNode;
    topRightPhase2?: ReactNode;
    topRightPhase3?: ReactNode;
    topRightPhase4?: ReactNode;
  };
}

export function ScrollChoreography({
  className,
  cards,
}: ScrollChoreographyProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 400, // Higher stiffness for a slightly faster snap
    damping: 50,   // Play with damping to add a little bounce/jerk
    mass: 1.2,     // Adds a bit more weight to the movement
    restDelta: 0.001,
  });

  // Default positions relative to center
  const xLeft = "-20vw";
  const xRight = "20vw";
  const yTop = "-14vh";
  const yBottom = "14vh";

  // Phase 1: 0 - 0.3 (Diagonal movement)
  // Phase 2: 0.35 - 0.65 (Stack alignment to center)
  // Phase 3: 0.7 - 0.9 (Top Right expands to full screen)

  // Top Left -> moves to Bottom Left, then to Center
  const tlX = useTransform(smoothProgress, [0, 0.3, 0.35, 0.65, 1], [xLeft, xLeft, xLeft, "0vw", "0vw"]);
  const tlY = useTransform(smoothProgress, [0, 0.3, 0.35, 0.65, 1], [yTop, yBottom, yBottom, "0vh", "0vh"]);

  // Bottom Right -> moves to Top Right, then to Center
  const brX = useTransform(smoothProgress, [0, 0.3, 0.35, 0.65, 1], [xRight, xRight, xRight, "0vw", "0vw"]);
  const brY = useTransform(smoothProgress, [0, 0.3, 0.35, 0.65, 1], [yBottom, yTop, yTop, "0vh", "0vh"]);

  // Bottom Left -> stays, then moves to Center
  const blX = useTransform(smoothProgress, [0, 0.3, 0.35, 0.65, 1], [xLeft, xLeft, xLeft, "0vw", "0vw"]);
  const blY = useTransform(smoothProgress, [0, 0.3, 0.35, 0.65, 1], [yBottom, yBottom, yBottom, "0vh", "0vh"]);

  // Top Right -> stays, then moves to Center, then expands
  const trX = useTransform(smoothProgress, [0, 0.3, 0.35, 0.65, 1], [xRight, xRight, xRight, "0vw", "0vw"]);
  const trY = useTransform(smoothProgress, [0, 0.3, 0.35, 0.65, 1], [yTop, yTop, yTop, "0vh", "0vh"]);

  // Top Right (Hero) scaling/expansion properties
  const heroWidth = useTransform(smoothProgress, [0.65, 0.7, 0.9, 1], ["36vw", "36vw", "100vw", "100vw"]);
  const heroHeight = useTransform(smoothProgress, [0.65, 0.7, 0.9, 1], ["24vh", "24vh", "100vh", "100vh"]);

  // Opacity fading for images underneath the hero as it expands
  const underImagesOpacity = useTransform(smoothProgress, [0.75, 0.85], [1, 0]);

  // Text crossfades
  const phase1Opacity = useTransform(smoothProgress, [0.25, 0.3], [1, 0]);
  const phase2OpacityBL = useTransform(smoothProgress, [0.25, 0.3], [0, 1]);

  const phase2OpacityTR = useTransform(smoothProgress, [0.25, 0.3, 0.6, 0.65], [0, 1, 1, 0]);
  const phase3OpacityTR = useTransform(smoothProgress, [0.6, 0.65, 0.75, 0.8], [0, 1, 1, 0]);
  const phase4OpacityTR = useTransform(smoothProgress, [0.75, 0.8], [0, 1]);

  const baseImageStyle: React.CSSProperties = {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    margin: "auto",
    width: "36vw",
    height: "24vh",
    overflow: "hidden",
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
    willChange: "transform",
  };

  return (
    <div ref={containerRef} className={className} style={{ position: "relative", height: "300vh", width: "100%" }}>
      <div style={{ position: "sticky", top: 0, height: "100vh", width: "100%", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>

          {/* Top Left Card */}
          <motion.div
            style={{ ...baseImageStyle, x: tlX, y: tlY, opacity: underImagesOpacity, zIndex: 10 }}
          >
            {cards.topLeft}
          </motion.div>

          {/* Bottom Right Card */}
          <motion.div
            style={{ ...baseImageStyle, x: brX, y: brY, opacity: underImagesOpacity, zIndex: 20 }}
          >
            {cards.bottomRight}
          </motion.div>

          {/* Bottom Left Card */}
          <motion.div
            style={{ ...baseImageStyle, x: blX, y: blY, opacity: underImagesOpacity, zIndex: 30 }}
          >
            <motion.div style={{ position: "absolute", inset: 0, opacity: phase1Opacity }}>
              {cards.bottomLeft}
            </motion.div>
            {cards.bottomLeftPhase2 && (
              <motion.div style={{ position: "absolute", inset: 0, opacity: phase2OpacityBL }}>
                {cards.bottomLeftPhase2}
              </motion.div>
            )}
          </motion.div>

          {/* Top Right Card (Hero - expands at the end) */}
          <motion.div
            style={{
              ...baseImageStyle,
              x: trX,
              y: trY,
              width: heroWidth,
              height: heroHeight,
              zIndex: 40,
              transformOrigin: "center"
            }}
          >
            <motion.div style={{ position: "absolute", inset: 0, opacity: phase1Opacity }}>
              {cards.topRight}
            </motion.div>
            {cards.topRightPhase2 && (
              <motion.div style={{ position: "absolute", inset: 0, opacity: phase2OpacityTR }}>
                {cards.topRightPhase2}
              </motion.div>
            )}
            {cards.topRightPhase3 && (
              <motion.div style={{ position: "absolute", inset: 0, opacity: phase3OpacityTR }}>
                {cards.topRightPhase3}
              </motion.div>
            )}
            {cards.topRightPhase4 && (
              <motion.div style={{ position: "absolute", inset: 0, opacity: phase4OpacityTR }}>
                {cards.topRightPhase4}
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default ScrollChoreography;
