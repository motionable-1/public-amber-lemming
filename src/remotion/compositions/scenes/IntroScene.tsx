import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Img } from "remotion";
import { FadeInWords, BlurReveal } from "../../library/components/text/TextAnimation";
import { loadFont } from "@remotion/google-fonts/Inter";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "600", "700", "800"],
  subsets: ["latin"],
});

const LOGO_URL = "https://pub-e3bfc0083b0644b296a7080b21024c5f.r2.dev/assets/1772947050560_inhp3novnv_namecheap_logo.svg";

export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Logo entrance with spring
  const logoScale = spring({ frame, fps, config: { damping: 14, stiffness: 100 }, delay: 5 });
  const logoOpacity = interpolate(frame, [5, 20], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  // Search bar entrance
  const searchBarProgress = spring({ frame, fps, config: { damping: 18, stiffness: 120 }, delay: 18 });
  const searchBarY = interpolate(searchBarProgress, [0, 1], [40, 0]);
  const searchBarOpacity = interpolate(frame, [18, 30], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  // Domain extensions stagger
  const extensions = [".com", ".net", ".org", ".io", ".co"];

  // Decorative line animation
  const lineWidth = interpolate(frame, [0, 25], [0, 100], { extrapolateRight: "clamp", easing: (t) => t * t });

  return (
    <AbsoluteFill
      style={{
        fontFamily,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Decorative accent line top */}
      <div
        style={{
          position: "absolute",
          top: 60,
          left: "50%",
          transform: "translateX(-50%)",
          width: `${lineWidth}px`,
          height: 3,
          background: "linear-gradient(90deg, transparent, #D3321F, transparent)",
          borderRadius: 2,
        }}
      />

      {/* Logo */}
      <div
        style={{
          position: "absolute",
          top: 140,
          left: "50%",
          transform: `translateX(-50%) scale(${logoScale})`,
          opacity: logoOpacity,
        }}
      >
        <Img src={LOGO_URL} style={{ height: 70 }} />
      </div>

      {/* Headline */}
      <div
        style={{
          position: "absolute",
          top: 270,
          width: "100%",
          textAlign: "center",
          padding: "0 80px",
        }}
      >
        <FadeInWords
          startFrom={12}
          stagger={0.08}
          duration={0.5}
          ease="power3.out"
          className="text-[52px] font-extrabold leading-tight text-balance"
          style={{ color: "#1A1A2E" }}
        >
          Make More Online, For Less
        </FadeInWords>
      </div>

      {/* Subtitle */}
      <div
        style={{
          position: "absolute",
          top: 390,
          width: "100%",
          textAlign: "center",
          padding: "0 120px",
        }}
      >
        <BlurReveal
          startFrom={28}
          stagger={0.04}
          duration={0.6}
          className="text-[22px] font-normal"
          style={{ color: "#6E6F71", lineHeight: 1.5 }}
        >
          Your affordable partner for domains, hosting, and everything web.
        </BlurReveal>
      </div>

      {/* Search bar mockup */}
      <div
        style={{
          position: "absolute",
          top: 480,
          left: "50%",
          transform: `translateX(-50%) translateY(${searchBarY}px)`,
          opacity: searchBarOpacity,
          display: "flex",
          alignItems: "center",
          width: 600,
          height: 56,
          borderRadius: "12px",
          overflow: "hidden",
          boxShadow: "0 8px 32px rgba(0,0,0,0.08), 0 2px 8px rgba(0,0,0,0.04)",
        }}
      >
        <div
          style={{
            flex: 1,
            height: "100%",
            backgroundColor: "#F5F5F5",
            display: "flex",
            alignItems: "center",
            padding: "0 20px",
            color: "#999",
            fontSize: 16,
            fontWeight: 400,
          }}
        >
          Find your perfect domain name...
        </div>
        <div
          style={{
            height: "100%",
            padding: "0 28px",
            backgroundColor: "#D3321F",
            color: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            fontSize: 16,
            fontWeight: 600,
            letterSpacing: "0.02em",
          }}
        >
          Search
        </div>
      </div>

      {/* Domain extensions */}
      <div
        style={{
          position: "absolute",
          top: 570,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: 16,
        }}
      >
        {extensions.map((ext, i) => {
          const extScale = spring({
            frame,
            fps,
            config: { damping: 12, stiffness: 150 },
            delay: 35 + i * 4,
          });
          const extOpacity = interpolate(frame, [35 + i * 4, 42 + i * 4], [0, 1], {
            extrapolateRight: "clamp",
            extrapolateLeft: "clamp",
          });

          return (
            <div
              key={ext}
              style={{
                padding: "8px 18px",
                borderRadius: 20,
                backgroundColor: i === 0 ? "#D3321F" : "#F0F0F5",
                color: i === 0 ? "#FFFFFF" : "#4A4A4A",
                fontSize: 15,
                fontWeight: 600,
                transform: `scale(${extScale})`,
                opacity: extOpacity,
              }}
            >
              {ext}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
