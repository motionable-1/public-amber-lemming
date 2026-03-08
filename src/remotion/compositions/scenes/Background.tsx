import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from "remotion";

export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;

  // Slowly shifting gradient position
  const gradX = 30 + Math.sin(time * 0.3) * 15;
  const gradY = 20 + Math.cos(time * 0.25) * 10;
  const grad2X = 70 + Math.cos(time * 0.2) * 12;
  const grad2Y = 60 + Math.sin(time * 0.35) * 10;

  return (
    <AbsoluteFill style={{ backgroundColor: "#FFFFFF" }}>
      {/* Animated gradient orbs */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `
            radial-gradient(circle at ${gradX}% ${gradY}%, rgba(211,50,31,0.06), transparent 50%),
            radial-gradient(circle at ${grad2X}% ${grad2Y}%, rgba(86,126,227,0.05), transparent 50%)
          `,
        }}
      />
      {/* Subtle dot grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(circle, rgba(0,0,0,0.04) 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
          opacity: interpolate(
            Math.sin(time * 0.5),
            [-1, 1],
            [0.3, 0.6]
          ),
        }}
      />
      {/* Floating decorative shapes */}
      {[0, 1, 2, 3, 4].map((i) => {
        const baseX = [15, 80, 60, 25, 90][i];
        const baseY = [20, 75, 15, 80, 45][i];
        const size = [40, 30, 50, 35, 25][i];
        const speed = [0.4, 0.3, 0.5, 0.35, 0.45][i];
        const colors = [
          "rgba(211,50,31,0.04)",
          "rgba(86,126,227,0.05)",
          "rgba(211,50,31,0.03)",
          "rgba(86,126,227,0.04)",
          "rgba(211,50,31,0.03)",
        ];
        const x = baseX + Math.sin(time * speed + i * 1.5) * 3;
        const y = baseY + Math.cos(time * speed * 0.8 + i) * 3;
        const rotation = time * (10 + i * 5);

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${x}%`,
              top: `${y}%`,
              width: size,
              height: size,
              borderRadius: i % 2 === 0 ? "50%" : "8px",
              backgroundColor: colors[i],
              transform: `translate(-50%, -50%) rotate(${rotation}deg)`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
