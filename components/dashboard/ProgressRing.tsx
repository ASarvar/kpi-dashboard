"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";

interface ProgressRingProps {
  percentage: number | null;
  size?: number;
  strokeWidth?: number;
  color?: string;
}

const VARIANT_COLORS = {
  achieved: "#059669",
  near: "#d97706",
  critical: "#dc2626",
  empty: "#d4d4d8",
};

function getColor(pct: number | null): string {
  if (pct === null) return VARIANT_COLORS.empty;
  if (pct >= 100) return VARIANT_COLORS.achieved;
  if (pct >= 80) return VARIANT_COLORS.near;
  return VARIANT_COLORS.critical;
}

export function ProgressRing({
  percentage,
  size = 64,
  strokeWidth = 5,
}: ProgressRingProps) {
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const pct = Math.min(percentage ?? 0, 150); // cap visual at 150%
  const fillFraction = pct / 100;

  const motionPct = useMotionValue(0);
  const dashOffset = useTransform(
    motionPct,
    (v) => circumference - (v / 100) * circumference
  );

  useEffect(() => {
    const controls = animate(motionPct, pct, { duration: 1.2, ease: "easeOut" });
    return controls.stop;
  }, [pct, motionPct]);

  const color = getColor(percentage);
  const displayPct = percentage !== null ? `${percentage}%` : "—";

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        {/* Background track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#e4e4e7"
          strokeWidth={strokeWidth}
        />
        {/* Animated progress */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          style={{ strokeDashoffset: dashOffset }}
        />
      </svg>
      <span
        className="absolute text-xs font-bold tabular-nums"
        style={{ color }}
      >
        {displayPct}
      </span>
    </div>
  );
}
