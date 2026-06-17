import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { SlideBase } from "../components/SlideBase";
import { AnimatedText } from "../components/AnimatedText";
import { Badge } from "../components/Badge";
import { theme } from "../theme";

const steps = [
  {
    emoji: "1️⃣",
    title: "Sign up for Claude",
    desc: "Free plan available at claude.ai",
  },
  {
    emoji: "2️⃣",
    title: "Choose ONE method",
    desc: "Writing, products, consulting, or agency",
  },
  {
    emoji: "3️⃣",
    title: "Land your first client",
    desc: "Post on LinkedIn, message 10 businesses",
  },
  {
    emoji: "4️⃣",
    title: "Deliver & scale",
    desc: "Get a testimonial, raise rates, add clients",
  },
];

export const Slide07GetStarted: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <SlideBase>
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 36,
          padding: "50px 80px",
          width: "100%",
        }}
      >
        <AnimatedText delay={5}>
          <Badge color={theme.colors.success}>Your Roadmap</Badge>
        </AnimatedText>

        <AnimatedText delay={12}>
          <div style={{ textAlign: "center" }}>
            <h1
              style={{
                fontSize: 72,
                fontWeight: 900,
                color: theme.colors.white,
                margin: 0,
                lineHeight: 1.1,
                letterSpacing: -2,
              }}
            >
              Start in{" "}
              <span
                style={{
                  background: theme.gradients.purpleCyan,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                4 Steps
              </span>
            </h1>
            <p
              style={{
                fontSize: 26,
                color: theme.colors.gray400,
                margin: "12px 0 0",
              }}
            >
              From zero to first dollar in under 7 days
            </p>
          </div>
        </AnimatedText>

        <div
          style={{
            width: "100%",
            maxWidth: 860,
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          {steps.map((s, i) => {
            const progress = interpolate(
              frame,
              [25 + i * 12, 47 + i * 12],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );
            const lineProgress = interpolate(
              frame,
              [35 + i * 12, 60 + i * 12],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );
            return (
              <div
                key={i}
                style={{
                  opacity: progress,
                  transform: `translateX(${-30 * (1 - progress)}px)`,
                  background: theme.gradients.card,
                  border: `1px solid ${theme.colors.success}25`,
                  borderRadius: 18,
                  padding: "18px 28px",
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Progress bar background */}
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: `${lineProgress * 100}%`,
                    background: `${theme.colors.success}08`,
                    transition: "none",
                  }}
                />
                <span style={{ fontSize: 36, zIndex: 1 }}>{s.emoji}</span>
                <div style={{ zIndex: 1 }}>
                  <div
                    style={{
                      fontSize: 26,
                      fontWeight: 700,
                      color: theme.colors.white,
                    }}
                  >
                    {s.title}
                  </div>
                  <div
                    style={{
                      fontSize: 21,
                      color: theme.colors.gray400,
                      marginTop: 4,
                    }}
                  >
                    {s.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <AnimatedText delay={78}>
          <div
            style={{
              background: `${theme.colors.success}15`,
              border: `1px solid ${theme.colors.success}40`,
              borderRadius: 16,
              padding: "16px 36px",
              color: theme.colors.success,
              fontSize: 26,
              fontWeight: 700,
              textAlign: "center",
            }}
          >
            ✅ The best time to start is right now
          </div>
        </AnimatedText>
      </div>
    </SlideBase>
  );
};
