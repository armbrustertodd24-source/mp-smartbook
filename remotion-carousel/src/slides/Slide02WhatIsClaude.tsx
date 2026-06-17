import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { SlideBase } from "../components/SlideBase";
import { AnimatedText } from "../components/AnimatedText";
import { Badge } from "../components/Badge";
import { theme } from "../theme";

const features = [
  { icon: "🧠", label: "Writes content instantly" },
  { icon: "💻", label: "Codes apps & automations" },
  { icon: "📊", label: "Analyzes data & research" },
  { icon: "🎯", label: "Strategizes & brainstorms" },
];

export const Slide02WhatIsClaude: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <SlideBase>
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 40,
          padding: "0 80px",
          width: "100%",
        }}
      >
        <AnimatedText delay={5}>
          <Badge color={theme.colors.purpleLight}>01 / 05</Badge>
        </AnimatedText>

        <AnimatedText delay={12}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 72, marginBottom: 16 }}>🤖</div>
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
              What Is{" "}
              <span
                style={{
                  background: theme.gradients.purpleCyan,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Claude?
              </span>
            </h1>
          </div>
        </AnimatedText>

        <AnimatedText delay={22}>
          <p
            style={{
              fontSize: 30,
              color: theme.colors.gray400,
              textAlign: "center",
              margin: 0,
              lineHeight: 1.6,
              maxWidth: 800,
            }}
          >
            Claude is Anthropic's AI assistant — like having a genius
            co-worker who works 24/7 for just a few dollars a month.
          </p>
        </AnimatedText>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 20,
            width: "100%",
            maxWidth: 860,
          }}
        >
          {features.map((f, i) => {
            const progress = interpolate(
              frame,
              [35 + i * 10, 55 + i * 10],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );
            return (
              <div
                key={i}
                style={{
                  opacity: progress,
                  transform: `translateY(${20 * (1 - progress)}px)`,
                  background: theme.gradients.card,
                  border: `1px solid ${theme.colors.purple}33`,
                  borderRadius: 20,
                  padding: "28px 32px",
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                }}
              >
                <span style={{ fontSize: 40 }}>{f.icon}</span>
                <span
                  style={{
                    fontSize: 26,
                    color: theme.colors.gray200,
                    fontWeight: 600,
                  }}
                >
                  {f.label}
                </span>
              </div>
            );
          })}
        </div>

        <AnimatedText delay={75}>
          <div
            style={{
              background: `${theme.colors.gold}15`,
              border: `1px solid ${theme.colors.gold}40`,
              borderRadius: 16,
              padding: "18px 40px",
              color: theme.colors.goldLight,
              fontSize: 26,
              fontWeight: 700,
              textAlign: "center",
            }}
          >
            💡 You don't need to be technical to use it
          </div>
        </AnimatedText>
      </div>
    </SlideBase>
  );
};
