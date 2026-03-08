import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Img } from "remotion";
import { FadeInChars, SlideInText } from "../../library/components/text/TextAnimation";
import { Counter } from "../../library/components/text/Counter";
import { loadFont } from "@remotion/google-fonts/Inter";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "600", "700", "800"],
  subsets: ["latin"],
});

const GLOBE_ICON = "https://api.iconify.design/lucide/globe.svg?color=%23D3321F&width=64";

export const DomainScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Icon entrance
  const iconScale = spring({ frame, fps, config: { damping: 12, stiffness: 140 }, delay: 5 });
  const iconOpacity = interpolate(frame, [5, 15], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  // Floating icon pulse
  const iconFloat = Math.sin(frame / fps * 2) * 4;

  // Price card entrance
  const cardScale = spring({ frame, fps, config: { damping: 16, stiffness: 100 }, delay: 25 });
  const cardOpacity = interpolate(frame, [25, 38], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  // Badge entrance
  const badgeScale = spring({ frame, fps, config: { damping: 10, stiffness: 200 }, delay: 45 });

  // Domain list items
  const domains = [
    { name: "yourbusiness.com", price: "$6.79", hot: true },
    { name: "yourbrand.net", price: "$9.48", hot: false },
    { name: "mystore.io", price: "$12.98", hot: false },
  ];

  return (
    <AbsoluteFill style={{ fontFamily, justifyContent: "center", alignItems: "center" }}>
      {/* Feature label */}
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
          Domain Registration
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
          transform: `translateX(-50%) scale(${iconScale}) translateY(${iconFloat}px)`,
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
          <Img src={GLOBE_ICON} style={{ width: 44, height: 44 }} />
        </div>
      </div>

      {/* Headline */}
      <div style={{ position: "absolute", top: 240, width: "100%", textAlign: "center", padding: "0 80px" }}>
        <FadeInChars
          startFrom={10}
          stagger={0.02}
          duration={0.4}
          ease="power3.out"
          className="text-[44px] font-extrabold leading-tight"
          style={{ color: "#1A1A2E" }}
        >
          .COM Domains from
        </FadeInChars>
      </div>

      {/* Price card */}
      <div
        style={{
          position: "absolute",
          top: 320,
          left: "50%",
          transform: `translateX(-50%) scale(${cardScale})`,
          opacity: cardOpacity,
          display: "flex",
          alignItems: "baseline",
          gap: 4,
        }}
      >
        <span style={{ fontSize: 32, fontWeight: 700, color: "#D3321F" }}>$</span>
        <Counter
          from={0}
          to={6}
          duration={0.8}
          delay={1}
          ease="smooth"
          className="text-[80px] font-extrabold"
          style={{ color: "#D3321F", lineHeight: 1 }}
        />
        <span style={{ fontSize: 48, fontWeight: 800, color: "#D3321F" }}>.79</span>
        <span style={{ fontSize: 20, fontWeight: 500, color: "#999", marginLeft: 8 }}>/yr</span>
      </div>

      {/* Save badge */}
      <div
        style={{
          position: "absolute",
          top: 310,
          left: "calc(50% + 135px)",
          transform: `scale(${badgeScale}) rotate(-12deg)`,
          backgroundColor: "#567EE3",
          color: "#FFFFFF",
          padding: "6px 14px",
          borderRadius: 8,
          fontSize: 13,
          fontWeight: 700,
          boxShadow: "0 4px 12px rgba(86,126,227,0.3)",
        }}
      >
        BEST DEAL
      </div>

      {/* Domain list */}
      <div
        style={{
          position: "absolute",
          top: 450,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          gap: 10,
          width: 480,
        }}
      >
        {domains.map((domain, i) => {
          const rowProgress = spring({
            frame,
            fps,
            config: { damping: 16, stiffness: 120 },
            delay: 50 + i * 6,
          });
          const rowOpacity = interpolate(frame, [50 + i * 6, 58 + i * 6], [0, 1], {
            extrapolateRight: "clamp",
            extrapolateLeft: "clamp",
          });
          const rowX = interpolate(rowProgress, [0, 1], [30, 0]);

          return (
            <div
              key={domain.name}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "14px 20px",
                borderRadius: 12,
                backgroundColor: domain.hot ? "rgba(211,50,31,0.04)" : "#FAFAFA",
                border: domain.hot ? "1.5px solid rgba(211,50,31,0.15)" : "1.5px solid #F0F0F0",
                opacity: rowOpacity,
                transform: `translateX(${rowX}px)`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    backgroundColor: domain.hot ? "#D3321F" : "#CCC",
                  }}
                />
                <span style={{ fontSize: 17, fontWeight: 600, color: "#1A1A2E" }}>{domain.name}</span>
              </div>
              <span
                style={{
                  fontSize: 17,
                  fontWeight: 700,
                  color: domain.hot ? "#D3321F" : "#4A4A4A",
                }}
              >
                {domain.price}
              </span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
