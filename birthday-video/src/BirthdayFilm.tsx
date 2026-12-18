import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { loadFont as loadSerif } from "@remotion/google-fonts/CormorantGaramond";
import { loadFont as loadSans } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadHand } from "@remotion/google-fonts/Caveat";

const { fontFamily: serifFont } = loadSerif("normal", {
  weights: ["600", "700"],
  subsets: ["latin"],
});
const { fontFamily: sansFont } = loadSans("normal", {
  weights: ["400", "500", "600"],
  subsets: ["latin"],
});
const { fontFamily: handFont } = loadHand("normal", {
  weights: ["600", "700"],
  subsets: ["latin"],
});

const PALETTE = {
  cream: "#FFF7F4",
  blush: "#FBE5E0",
  rose: "#8B2246",
  berry: "#B5385E",
  gold: "#D4A373",
  ink: "#2D1920",
  softInk: "#6B4350",
};

const BokehLayer: React.FC<{ seed?: number }> = ({ seed = 0 }) => {
  const frame = useCurrentFrame();
  const dots = [
    { x: 140, y: 180, r: 90, speed: 0.4, color: "rgba(212, 163, 115, 0.16)" },
    { x: 1720, y: 220, r: 130, speed: 0.3, color: "rgba(181, 56, 94, 0.11)" },
    { x: 340, y: 860, r: 110, speed: 0.35, color: "rgba(212, 163, 115, 0.14)" },
    { x: 1580, y: 820, r: 95, speed: 0.45, color: "rgba(181, 56, 94, 0.10)" },
    { x: 960, y: 140, r: 75, speed: 0.5, color: "rgba(255, 255, 255, 0.45)" },
  ];

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      {dots.map((d, idx) => {
        const dy = Math.sin((frame + seed * 17 + idx * 23) * 0.03 * d.speed) * 24;
        const dx = Math.cos((frame + seed * 13 + idx * 19) * 0.025 * d.speed) * 18;
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: d.x - d.r,
              top: d.y - d.r,
              width: d.r * 2,
              height: d.r * 2,
              borderRadius: "50%",
              backgroundColor: d.color,
              filter: "blur(24px)",
              translate: `${dx}px ${dy}px`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

interface PolaroidCardProps {
  src: string;
  caption?: string;
  width: number;
  height: number;
  tiltDeg: number;
  delayFrames?: number;
}

const PolaroidCard: React.FC<PolaroidCardProps> = ({
  src,
  caption,
  width,
  height,
  tiltDeg,
  delayFrames = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: { damping: 18, stiffness: 90, mass: 0.9 },
  });

  const kenBurns = interpolate(frame, [0, 180], [1, 1.06], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const floatY = Math.sin((frame + delayFrames * 5) * 0.04) * 6;

  return (
    <div
      style={{
        width,
        padding: "16px 16px 48px 16px",
        backgroundColor: "#FFFFFF",
        borderRadius: 12,
        boxShadow:
          "0 24px 60px rgba(61, 21, 36, 0.16), 0 4px 14px rgba(61, 21, 36, 0.08)",
        border: "1px solid rgba(212, 163, 115, 0.25)",
        opacity: interpolate(enter, [0, 0.4], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        scale: `${interpolate(enter, [0, 1], [0.88, 1])}`,
        translate: `0px ${interpolate(enter, [0, 1], [48, 0]) + floatY}px`,
        rotate: `${tiltDeg}deg`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: "100%",
          height: height - 64,
          borderRadius: 6,
          overflow: "hidden",
          backgroundColor: PALETTE.blush,
        }}
      >
        <Img
          src={staticFile(src)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            scale: `${kenBurns}`,
          }}
        />
      </div>
      {caption ? (
        <div
          style={{
            marginTop: 14,
            fontFamily: handFont,
            fontSize: 30,
            color: PALETTE.rose,
            letterSpacing: "0.01em",
            textAlign: "center",
          }}
        >
          {caption}
        </div>
      ) : null}
    </div>
  );
};

const OpeningScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 80 },
  });

  const subOpacity = interpolate(frame, [24, 52], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 40%, #FFFDFB 0%, ${PALETTE.blush} 65%, #F6D5CE 100%)`,
        justifyContent: "center",
        alignItems: "center",
        padding: 120,
      }}
    >
      <BokehLayer seed={1} />
      <div
        style={{
          textAlign: "center",
          maxWidth: 1200,
          opacity: interpolate(titleSpring, [0, 0.5], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: `0px ${interpolate(titleSpring, [0, 1], [36, 0])}px`,
        }}
      >
        <div
          style={{
            fontFamily: handFont,
            fontSize: 48,
            color: PALETTE.gold,
            marginBottom: 16,
          }}
        >
          December 19 • Special Edition
        </div>
        <div
          style={{
            fontFamily: serifFont,
            fontSize: 124,
            fontWeight: 700,
            color: PALETTE.rose,
            lineHeight: 1.02,
            letterSpacing: "-0.02em",
          }}
        >
          Happy Birthday,
          <br />
          Kuchupuchu
        </div>
        <div
          style={{
            marginTop: 32,
            fontFamily: sansFont,
            fontSize: 32,
            fontWeight: 500,
            color: PALETTE.softInk,
            opacity: subOpacity,
          }}
        >
          A little film of my favorite memories with you
        </div>
      </div>
    </AbsoluteFill>
  );
};

interface PhotoSceneProps {
  photos: { src: string; caption?: string }[];
  headline: string;
  subline: string;
  seed: number;
}

const MultiPhotoScene: React.FC<PhotoSceneProps> = ({
  photos,
  headline,
  subline,
  seed,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const textIn = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 22, stiffness: 90 },
  });

  const count = photos.length;
  const cardWidth = count === 2 ? 430 : count === 3 ? 370 : 285;
  const cardHeight = count === 2 ? 620 : count === 3 ? 540 : 420;
  const tilts =
    count === 2
      ? [-3.5, 3.5]
      : count === 3
        ? [-4, 1.5, 4.5]
        : [-4, 2.5, -2, 3.5, -3];

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(155deg, ${PALETTE.cream} 0%, ${PALETTE.blush} 100%)`,
        justifyContent: "space-between",
        alignItems: "center",
        padding: "68px 80px 72px 80px",
      }}
    >
      <BokehLayer seed={seed} />

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: count >= 4 ? 28 : 48,
          flex: 1,
          zIndex: 2,
        }}
      >
        {photos.map((p, idx) => (
          <PolaroidCard
            key={p.src}
            src={p.src}
            caption={p.caption}
            width={cardWidth}
            height={cardHeight}
            tiltDeg={tilts[idx % tilts.length]}
            delayFrames={idx * 7}
          />
        ))}
      </div>

      <div
        style={{
          textAlign: "center",
          zIndex: 2,
          opacity: interpolate(textIn, [0, 0.5], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: `0px ${interpolate(textIn, [0, 1], [20, 0])}px`,
        }}
      >
        <div
          style={{
            fontFamily: serifFont,
            fontSize: 58,
            fontWeight: 700,
            color: PALETTE.rose,
            lineHeight: 1.1,
          }}
        >
          {headline}
        </div>
        <div
          style={{
            marginTop: 10,
            fontFamily: sansFont,
            fontSize: 26,
            fontWeight: 500,
            color: PALETTE.softInk,
          }}
        >
          {subline}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const FinaleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 80 },
  });

  const heartBeat = 1 + Math.sin(frame * 0.14) * 0.06;

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 45%, #FFF8F5 0%, #F8DCD6 60%, #EFC7BE 100%)`,
        justifyContent: "center",
        alignItems: "center",
        padding: 120,
      }}
    >
      <BokehLayer seed={99} />
      <div
        style={{
          textAlign: "center",
          maxWidth: 1150,
          backgroundColor: "rgba(255, 255, 255, 0.78)",
          padding: "72px 88px",
          borderRadius: 32,
          border: "1px solid rgba(212, 163, 115, 0.35)",
          boxShadow: "0 30px 80px rgba(61, 21, 36, 0.14)",
          opacity: interpolate(cardIn, [0, 0.5], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: `${interpolate(cardIn, [0, 1], [0.92, 1])}`,
        }}
      >
        <div
          style={{
            fontSize: 64,
            color: PALETTE.berry,
            scale: `${heartBeat}`,
            marginBottom: 16,
          }}
        >
          ♥
        </div>
        <div
          style={{
            fontFamily: serifFont,
            fontSize: 84,
            fontWeight: 700,
            color: PALETTE.rose,
            lineHeight: 1.08,
          }}
        >
          Always &amp; Forever Yours
        </div>
        <div
          style={{
            marginTop: 24,
            fontFamily: sansFont,
            fontSize: 30,
            lineHeight: 1.5,
            color: PALETTE.ink,
          }}
        >
          May this year bring you endless laughter, warm hugs, and every dream
          your heart wishes for. Happy Birthday, my Kuchupuchu!
        </div>
        <div
          style={{
            marginTop: 28,
            fontFamily: handFont,
            fontSize: 44,
            color: PALETTE.gold,
          }}
        >
          Love you to the moon and back ♥
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const BirthdayFilm: React.FC = () => {
  const { fps } = useVideoConfig();

  const tFade = linearTiming({ durationInFrames: Math.round(0.5 * fps) });

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.cream }}>
      <Audio src={staticFile("music.wav")} volume={0.75} />
      <TransitionSeries>
        <TransitionSeries.Sequence name="Opening" durationInFrames={4 * fps}>
          <OpeningScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={tFade} />

        <TransitionSeries.Sequence name="Scene 1" durationInFrames={5.5 * fps}>
          <MultiPhotoScene
            seed={2}
            headline="The Smile That Stole My Heart"
            subline="Every time you smile, my whole world lights up."
            photos={[
              { src: "photos/photo-01.jpeg", caption: "my sunshine" },
              { src: "photos/photo-02.jpeg", caption: "pure magic" },
            ]}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={tFade}
        />

        <TransitionSeries.Sequence name="Scene 2" durationInFrames={5.5 * fps}>
          <MultiPhotoScene
            seed={3}
            headline="My Favorite Adventures"
            subline="Every ordinary day turns into magic with you."
            photos={[
              { src: "photos/photo-03.jpeg", caption: "little joys" },
              { src: "photos/photo-04.jpeg", caption: "always laughing" },
              { src: "photos/photo-05.jpeg", caption: "my safe place" },
            ]}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={tFade} />

        <TransitionSeries.Sequence name="Scene 3" durationInFrames={5.5 * fps}>
          <MultiPhotoScene
            seed={4}
            headline="Pure Cutie Energy"
            subline="Tumhari ek muskaan aur mera din ban jata hai."
            photos={[
              { src: "photos/photo-06.jpeg", caption: "cutest ever" },
              { src: "photos/photo-07.jpeg", caption: "dil se pyaari" },
              { src: "photos/photo-08.jpeg", caption: "my favorite view" },
            ]}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-left" })}
          timing={tFade}
        />

        <TransitionSeries.Sequence name="Scene 4" durationInFrames={5.5 * fps}>
          <MultiPhotoScene
            seed={5}
            headline="Moments I Replay Forever"
            subline="Little moments, endless laughter, and my favorite human."
            photos={[
              { src: "photos/photo-09.jpeg", caption: "golden hour" },
              { src: "photos/photo-10.jpeg", caption: "so much love" },
              { src: "photos/photo-11.jpeg", caption: "unforgettable" },
            ]}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={tFade} />

        <TransitionSeries.Sequence name="Scene 5" durationInFrames={5.5 * fps}>
          <MultiPhotoScene
            seed={6}
            headline="You & Me, Always"
            subline="With you, every place feels like home."
            photos={[
              { src: "photos/photo-12.jpeg", caption: "together" },
              { src: "photos/photo-13.jpeg", caption: "hand in hand" },
              { src: "photos/photo-14.jpeg", caption: "my person" },
            ]}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={tFade}
        />

        <TransitionSeries.Sequence name="Scene 6" durationInFrames={5.5 * fps}>
          <MultiPhotoScene
            seed={7}
            headline="Sabse Pyaari, Meri Kuchupuchu"
            subline="Graceful, radiant, and endlessly loved."
            photos={[
              { src: "photos/photo-15.jpeg", caption: "gorgeous" },
              { src: "photos/photo-16.jpeg", caption: "radiant" },
              { src: "photos/photo-17.jpeg", caption: "all mine" },
            ]}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={tFade} />

        <TransitionSeries.Sequence name="Scene 7" durationInFrames={6 * fps}>
          <MultiPhotoScene
            seed={8}
            headline="Every Little Memory"
            subline="Snapshots of why I fall for you all over again."
            photos={[
              { src: "photos/photo-18.jpeg" },
              { src: "photos/photo-19.jpeg" },
              { src: "photos/photo-20.jpeg" },
              { src: "photos/photo-21.jpeg" },
              { src: "photos/photo-22.jpeg" },
            ]}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={tFade} />

        <TransitionSeries.Sequence name="Finale" durationInFrames={5 * fps}>
          <FinaleScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
