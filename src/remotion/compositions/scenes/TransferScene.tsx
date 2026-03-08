import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Img } from "remotion";
import { FadeInWords, SlideInText } from "../../library/components/text/TextAnimation";
import { loadFont } from "@remotion/google-fonts/Inter";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "600", "700", "800"],
  subsets: ["latin"],
});

const ARROW_ICON = "https://api.iconify.design/lucide/arrow-left-right.svg?color=%23D3321F&width=64";

export const TransferScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Animated domain blocks moving
  const transferDomains = [
    "startup.com",
    "mybrand.net",
    "agency.io",
    "store.co",
    "blog.org",
  ];

  // Icon entrance
  const iconScale = spring({ frame, fps, config: { damping: 12, stiffness: 140 }, delay: 5 });
  const iconOpacity = interpolate(frame, [5, 15], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  // Arrow animation
  const arrowSlide = interpolate(frame % 40, [0, 20, 40], [-10, 10, -10]);

  return (
    <AbsoluteFill style={{ fontFamily, justifyContent: "center", alignItems: "center" }}>
      {/* Section label */}
      <div
        style={{
          position: "absolute",
          top: 80,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <div
          style={{
            width: 40,
            height: 3,
            background: "#D3321F",
            borderRadius: 2,
            opacity: interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" }),
            transform: `scaleX(${interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" })})`,
          }}
        />
        <SlideInText
          startFrom={3}
          direction="bottom"
          distance={20}
          stagger={0.04}
          className="text-sm font-semibold uppercase tracking-[0.15em]"
          style={{ color: "#D3321F" }}
        >
          Bulk Transfer
        </SlideInText>
        <div
          style={{
            width: 40,
            height: 3,
            background: "#D3321F",
            borderRadius: 2,
            opacity: interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" }),
            transform: `scaleX(${interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" })})`,
          }}
        />
      </div>

      {/* Icon */}
      <div
        style={{
          position: "absolute",
          top: 135,
          left: "50%",
          transform: `translateX(-50%) scale(${iconScale})`,
          opacity: iconOpacity,
        }}
      >
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: "50%",
            backgroundColor: "rgba(211,50,31,0.08)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Img
            src={ARROW_ICON}
            style={{
              width: 40,
              height: 40,
              transform: `translateX(${arrowSlide}px)`,
            }}
          />
        </div>
      </div>

      {/* Headline */}
      <div style={{ position: "absolute", top: 240, width: "100%", textAlign: "center", padding: "0 80px" }}>
        <FadeInWords
          startFrom={10}
          stagger={0.1}
          duration={0.5}
          ease="power3.out"
          className="text-[42px] font-extrabold leading-tight text-balance"
          style={{ color: "#1A1A2E" }}
        >
          Transfer All Your Domains at Once
        </FadeInWords>
      </div>

      {/* Subtitle */}
      <div style={{ position: "absolute", top: 330, width: "100%", textAlign: "center", padding: "0 140px" }}>
        <SlideInText
          startFrom={20}
          direction="bottom"
          distance={15}
          stagger={0.03}
          className="text-[18px] font-normal"
          style={{ color: "#8A8A9A" }}
        >
          Move multiple domains to Namecheap in just a few clicks
        </SlideInText>
      </div>

      {/* Animated domain conveyor */}
      <div
        style={{
          position: "absolute",
          top: 410,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          gap: 12,
          width: 520,
        }}
      >
        {transferDomains.map((domain, i) => {
          const rowDelay = 28 + i * 5;
          const rowProgress = spring({
            frame,
            fps,
            config: { damping: 16, stiffness: 130 },
            delay: rowDelay,
          });
          const rowOpacity = interpolate(frame, [rowDelay, rowDelay + 10], [0, 1], {
            extrapolateRight: "clamp",
            extrapolateLeft: "clamp",
          });
          const rowX = interpolate(rowProgress, [0, 1], [i % 2 === 0 ? -60 : 60, 0]);

          // Checkmark animation
          const checkDelay = rowDelay + 12;
          const checkScale = spring({
            frame,
            fps,
            config: { damping: 10, stiffness: 200 },
            delay: checkDelay,
          });

          return (
            <div
              key={domain}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "12px 20px",
                borderRadius: 10,
                backgroundColor: "#FAFAFA",
                border: "1.5px solid #F0F0F0",
                opacity: rowOpacity,
                transform: `translateX(${rowX}px)`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 8,
                    backgroundColor: "rgba(211,50,31,0.06)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 14,
                    color: "#D3321F",
                    fontWeight: 700,
                  }}
                >
                  {i + 1}
                </div>
                <span style={{ fontSize: 16, fontWeight: 600, color: "#1A1A2E" }}>{domain}</span>
              </div>
              <div
                style={{
                  transform: `scale(${checkScale})`,
                  width: 24,
                  height: 24,
                  borderRadius: "50%",
                  backgroundColor: "#22C55E",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span style={{ color: "#FFFFFF", fontSize: 14, fontWeight: 700 }}>✓</span>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
