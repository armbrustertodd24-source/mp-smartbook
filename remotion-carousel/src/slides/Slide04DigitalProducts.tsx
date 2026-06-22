import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { SlideBase } from "../components/SlideBase";
import { AnimatedText } from "../components/AnimatedText";
import { Badge } from "../components/Badge";
import { theme } from "../theme";

const products = [
  { icon: "📘", name: "eBooks", desc: "Write & sell on Amazon KDP", color: theme.colors.purple },
  { icon: "📋", name: "Prompt Packs", desc: "Sell Claude prompt bundles", color: theme.colors.cyan },
  { icon: "🎓", name: "Mini Courses", desc: "Gumroad or Teachable", color: theme.colors.gold },
  { icon: "📝", name: "Templates", desc: "Notion, Canva, Google Docs", color: theme.colors.success },
];

export const Slide04DigitalProducts: React.FC = () => {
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
          padding: "60px 80px",
          width: "100%",
        }}
      >
        <AnimatedText delay={5}>
          <Badge color={theme.colors.gold}>03 / 05</Badge>
        </AnimatedText>

        <AnimatedText delay={10}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 64, marginBottom: 12 }}>📦</div>
            <h1
              style={{
                fontSize: 68,
                fontWeight: 900,
                color: theme.colors.white,
                margin: 0,
                lineHeight: 1.1,
                letterSpacing: -2,
              }}
            >
              Sell{" "}
              <span
                style={{
                  background: theme.gradients.goldPurple,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Digital
              </span>
              <br />Products
            </h1>
            <p
              style={{
                fontSize: 26,
                color: theme.colors.gray400,
                margin: "12px 0 0",
              }}
            >
              Create once. Earn forever.
            </p>
          </div>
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
          {products.map((p, i) => {
            const progress = interpolate(
              frame,
              [28 + i * 10, 50 + i * 10],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );
            return (
              <div
                key={i}
                style={{
                  opacity: progress,
                  transform: `scale(${0.85 + 0.15 * progress})`,
                  background: `${p.color}12`,
                  border: `1px solid ${p.color}40`,
                  borderRadius: 24,
                  padding: "30px 28px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <span style={{ fontSize: 44 }}>{p.icon}</span>
                <span
                  style={{
                    fontSize: 30,
                    fontWeight: 800,
                    color: p.color,
                  }}
                >
                  {p.name}
                </span>
                <span
                  style={{
                    fontSize: 22,
                    color: theme.colors.gray400,
                    lineHeight: 1.4,
                  }}
                >
                  {p.desc}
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
              padding: "16px 36px",
              color: theme.colors.goldLight,
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            💰 Passive income that scales while you sleep
          </div>
        </AnimatedText>
      </div>
    </SlideBase>
  );
};
