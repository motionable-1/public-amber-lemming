import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Img } from "remotion";
import { FadeInWords, BounceChars } from "../../library/components/text/TextAnimation";
import { loadFont } from "@remotion/google-fonts/Inter";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "600", "700", "800"],
  subsets: ["latin"],
});

const LOGO_URL = "https://pub-e3bfc0083b0644b296a7080b21024c5f.r2.dev/assets/1772947050560_inhp3novnv_namecheap_logo.svg";

export const CtaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Logo entrance
  const logoScale = spring({ frame, fps, config: { damping: 12, stiffness: 100 }, delay: 5 });
  const logoOpacity = interpolate(frame, [5, 18], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  // CTA button entrance
  const btnScale = spring({ frame, fps, config: { damping: 10, stiffness: 150 }, delay: 35 });
  const btnOpacity = interpolate(frame, [35, 45], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  // Button subtle pulse
  const btnPulse = 1 + Math.sin(frame / fps * 3) * 0.015;

  // URL text
  const urlOpacity = interpolate(frame, [50, 60], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });
  const urlY = interpolate(frame, [50, 65], [15, 0], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  // Feature badges
  const features = ["24/7 Support", "18M+ Domains", "100% Uptime"];

  return (
    <AbsoluteFill style={{ fontFamily, justifyContent: "center", alignItems: "center" }}>
      {/* Gradient accent bg */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: 600,
          height: 600,
          transform: "translate(-50%, -50%)",
          background: "radial-gradient(circle, rgba(211,50,31,0.04) 0%, transparent 70%)",
          borderRadius: "50%",
        }}
      />

      {/* Logo */}
      <div
        style={{
          position: "absolute",
          top: 150,
          left: "50%",
          transform: `translateX(-50%) scale(${logoScale})`,
          opacity: logoOpacity,
        }}
      >
        <Img src={LOGO_URL} style={{ height: 55 }} />
      </div>

      {/* CTA Headline */}
      <div style={{ position: "absolute", top: 260, width: "100%", textAlign: "center", padding: "0 100px" }}>
        <FadeInWords
          startFrom={12}
          stagger={0.1}
          duration={0.5}
          ease="power3.out"
          className="text-[48px] font-extrabold leading-tight text-balance"
          style={{ color: "#1A1A2E" }}
        >
          Start Building Today
        </FadeInWords>
      </div>

      {/* Subtitle */}
      <div style={{ position: "absolute", top: 350, width: "100%", textAlign: "center", padding: "0 160px" }}>
        <BounceChars
          startFrom={22}
          stagger={0.02}
          duration={0.6}
          className="text-[20px] font-normal"
          style={{ color: "#8A8A9A" }}
        >
          Join millions who trust Namecheap
        </BounceChars>
      </div>

      {/* CTA Button */}
      <div
        style={{
          position: "absolute",
          top: 430,
          left: "50%",
          transform: `translateX(-50%) scale(${btnScale * btnPulse})`,
          opacity: btnOpacity,
        }}
      >
        <div
          style={{
            padding: "16px 48px",
            borderRadius: 12,
            background: "linear-gradient(135deg, #D3321F 0%, #E04A38 100%)",
            color: "#FFFFFF",
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: "0.02em",
            boxShadow: "0 8px 24px rgba(211,50,31,0.3), 0 2px 8px rgba(211,50,31,0.15)",
          }}
        >
          Get Started — namecheap.com
        </div>
      </div>

      {/* URL */}
      <div
        style={{
          position: "absolute",
          top: 510,
          left: "50%",
          transform: `translateX(-50%) translateY(${urlY}px)`,
          opacity: urlOpacity,
          fontSize: 16,
          fontWeight: 500,
          color: "#B0B0B0",
          letterSpacing: "0.05em",
        }}
      >
        www.namecheap.com
      </div>

      {/* Trust badges */}
      <div
        style={{
          position: "absolute",
          top: 570,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: 20,
        }}
      >
        {features.map((feature, i) => {
          const badgeScale = spring({
            frame,
            fps,
            config: { damping: 12, stiffness: 160 },
            delay: 55 + i * 5,
          });
          const badgeOpacity = interpolate(frame, [55 + i * 5, 62 + i * 5], [0, 1], {
            extrapolateRight: "clamp",
            extrapolateLeft: "clamp",
          });

          return (
            <div
              key={feature}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                transform: `scale(${badgeScale})`,
                opacity: badgeOpacity,
              }}
            >
              <div
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  backgroundColor: "#22C55E",
                }}
              />
              <span style={{ fontSize: 14, fontWeight: 600, color: "#6E6F71" }}>{feature}</span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
