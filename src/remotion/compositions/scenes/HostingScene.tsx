import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Img } from "remotion";
import { FadeInWords, SlideInText } from "../../library/components/text/TextAnimation";
import { loadFont } from "@remotion/google-fonts/Inter";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "600", "700", "800"],
  subsets: ["latin"],
});

const SERVER_ICON = "https://api.iconify.design/lucide/server.svg?color=%23567EE3&width=64";
const MAIL_ICON = "https://api.iconify.design/lucide/mail.svg?color=%23567EE3&width=48";

interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
  delay: number;
  index: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description, delay, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardScale = spring({ frame, fps, config: { damping: 14, stiffness: 110 }, delay });
  const cardOpacity = interpolate(frame, [delay, delay + 12], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });
  const cardY = interpolate(cardScale, [0, 1], [30, 0]);

  // Subtle hover-like float
  const floatY = Math.sin((frame / fps) * 1.5 + index * 1.2) * 2;

  return (
    <div
      style={{
        width: 260,
        padding: "28px 24px",
        borderRadius: 16,
        backgroundColor: "#FFFFFF",
        border: "1.5px solid #EFEFEF",
        boxShadow: "0 4px 20px rgba(0,0,0,0.04), 0 1px 4px rgba(0,0,0,0.02)",
        opacity: cardOpacity,
        transform: `translateY(${cardY + floatY}px) scale(${cardScale})`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        gap: 14,
      }}
    >
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: 14,
          backgroundColor: "rgba(86,126,227,0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Img src={icon} style={{ width: 32, height: 32 }} />
      </div>
      <div style={{ fontSize: 18, fontWeight: 700, color: "#1A1A2E" }}>{title}</div>
      <div style={{ fontSize: 14, fontWeight: 400, color: "#8A8A9A", lineHeight: 1.5 }}>{description}</div>
    </div>
  );
};

export const HostingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const services = [
    {
      icon: SERVER_ICON,
      title: "Web Hosting",
      description: "Blazing fast shared, VPS & dedicated servers",
    },
    {
      icon: MAIL_ICON,
      title: "Pro Email",
      description: "Business email with your own domain name",
    },
    {
      icon: "https://api.iconify.design/lucide/shield-check.svg?color=%23567EE3&width=48",
      title: "SSL Security",
      description: "Free SSL certificates to protect your site",
    },
  ];

  // Decorative rotating ring
  const ringRotation = frame * 0.3;
  const ringScale = spring({ frame, fps, config: { damping: 20, stiffness: 80 }, delay: 0 });

  return (
    <AbsoluteFill style={{ fontFamily, justifyContent: "center", alignItems: "center" }}>
      {/* Background decorative ring */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: 500,
          height: 500,
          transform: `translate(-50%, -50%) rotate(${ringRotation}deg) scale(${ringScale})`,
          border: "1px solid rgba(86,126,227,0.06)",
          borderRadius: "50%",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: 380,
          height: 380,
          transform: `translate(-50%, -50%) rotate(-${ringRotation * 0.7}deg) scale(${ringScale})`,
          border: "1px dashed rgba(86,126,227,0.08)",
          borderRadius: "50%",
        }}
      />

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
            background: "#567EE3",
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
          style={{ color: "#567EE3" }}
        >
          Web Services
        </SlideInText>
        <div
          style={{
            width: 40,
            height: 3,
            background: "#567EE3",
            borderRadius: 2,
            opacity: interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" }),
            transform: `scaleX(${interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" })})`,
          }}
        />
      </div>

      {/* Headline */}
      <div style={{ position: "absolute", top: 140, width: "100%", textAlign: "center", padding: "0 80px" }}>
        <FadeInWords
          startFrom={8}
          stagger={0.1}
          duration={0.5}
          ease="power3.out"
          className="text-[42px] font-extrabold leading-tight"
          style={{ color: "#1A1A2E" }}
        >
          Everything You Need Online
        </FadeInWords>
      </div>

      {/* Subtitle */}
      <div style={{ position: "absolute", top: 220, width: "100%", textAlign: "center", padding: "0 160px" }}>
        <SlideInText
          startFrom={18}
          direction="bottom"
          distance={15}
          stagger={0.03}
          className="text-[18px] font-normal"
          style={{ color: "#8A8A9A" }}
        >
          Hosting, email, and security — all under one roof
        </SlideInText>
      </div>

      {/* Service cards */}
      <div
        style={{
          position: "absolute",
          top: 310,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: 24,
        }}
      >
        {services.map((service, i) => (
          <ServiceCard
            key={service.title}
            icon={service.icon}
            title={service.title}
            description={service.description}
            delay={22 + i * 8}
            index={i}
          />
        ))}
      </div>

      {/* Free trial badge */}
      <div
        style={{
          position: "absolute",
          top: 580,
          left: "50%",
          transform: `translateX(-50%) scale(${spring({ frame, fps, config: { damping: 12, stiffness: 150 }, delay: 55 })})`,
          opacity: interpolate(frame, [55, 65], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" }),
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "10px 24px",
          borderRadius: 30,
          backgroundColor: "rgba(86,126,227,0.08)",
          border: "1px solid rgba(86,126,227,0.15)",
        }}
      >
        <div style={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: "#567EE3" }} />
        <span style={{ fontSize: 15, fontWeight: 600, color: "#567EE3" }}>
          1 Month Free Hosting Trial
        </span>
      </div>
    </AbsoluteFill>
  );
};
