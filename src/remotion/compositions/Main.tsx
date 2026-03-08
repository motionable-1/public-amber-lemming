import { Artifact, Sequence } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { Audio } from "@remotion/media";
import { slide } from "@remotion/transitions/slide";
import { fade } from "@remotion/transitions/fade";
import { Background } from "./scenes/Background";
import { IntroScene } from "./scenes/IntroScene";
import { DomainScene } from "./scenes/DomainScene";
import { HostingScene } from "./scenes/HostingScene";
import { TransferScene } from "./scenes/TransferScene";
import { CtaScene } from "./scenes/CtaScene";

// Sound effects
const SFX_SWOOSH = "https://pub-e3bfc0083b0644b296a7080b21024c5f.r2.dev/sfx/1772947061097_crewmxp192l_sfx_Modern_tech_corporate_swoosh_t.mp3";
const SFX_CHIME = "https://pub-e3bfc0083b0644b296a7080b21024c5f.r2.dev/sfx/1772947070727_mrwqhbvd7f_sfx_Soft_uplifting_digital_chime_n.mp3";

// Scene durations (in frames at 30fps)
const INTRO_DUR = 120; // 4s
const DOMAIN_DUR = 120; // 4s
const HOSTING_DUR = 120; // 4s
const TRANSFER_DUR = 120; // 4s
const CTA_DUR = 120; // 4s
const TRANSITION_DUR = 15; // 0.5s transition

// Total = 600 - (4 * 15) = 540 frames = 18s

export const Main: React.FC = () => {
  // Sound effects at transition points
  const transitionFrames = [
    INTRO_DUR - TRANSITION_DUR,
    INTRO_DUR + DOMAIN_DUR - 2 * TRANSITION_DUR,
    INTRO_DUR + DOMAIN_DUR + HOSTING_DUR - 3 * TRANSITION_DUR,
    INTRO_DUR + DOMAIN_DUR + HOSTING_DUR + TRANSFER_DUR - 4 * TRANSITION_DUR,
  ];

  return (
    <>
      {/* Thumbnail */}
      <Artifact content={Artifact.Thumbnail} filename="thumbnail.jpeg" />

      {/* Persistent animated background */}
      <Background />

      {/* Scene transitions */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={INTRO_DUR}>
          <IntroScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: TRANSITION_DUR })}
        />

        <TransitionSeries.Sequence durationInFrames={DOMAIN_DUR}>
          <DomainScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_DUR })}
        />

        <TransitionSeries.Sequence durationInFrames={HOSTING_DUR}>
          <HostingScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-left" })}
          timing={linearTiming({ durationInFrames: TRANSITION_DUR })}
        />

        <TransitionSeries.Sequence durationInFrames={TRANSFER_DUR}>
          <TransferScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_DUR })}
        />

        <TransitionSeries.Sequence durationInFrames={CTA_DUR}>
          <CtaScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Sound effects at transitions */}
      {transitionFrames.map((f, i) => (
        <Sequence key={i} from={f} durationInFrames={45}>
          <Audio src={SFX_SWOOSH} volume={0.15} />
        </Sequence>
      ))}

      {/* Chime on CTA */}
      <Sequence from={transitionFrames[3] + 35} durationInFrames={30}>
        <Audio src={SFX_CHIME} volume={0.2} />
      </Sequence>
    </>
  );
};
