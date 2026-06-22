import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { SlideBase } from "../components/SlideBase";
import { AnimatedText } from "../components/AnimatedText";
import { Badge } from "../components/Badge";
import { theme } from "../theme";

const deliverables = [
  { icon: "📸", label: "Instagram captions (30/mo)", price: "$200" },
  { icon: "🐦", label: "Twitter/X threads (8/mo)", price: "$300" },
  { icon: "📰", label: "LinkedIn posts (12/mo)", price: "$250" },
  { icon: "📧", label: "Email sequences", price: "$400" },
];

export const Slide06ContentAgency: React.FC = () => {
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
          <Badge color={theme.colors.purpleLight}>05 / 05</Badge>
        </AnimatedText>

        <AnimatedText delay={10}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 64, marginBottom: 12 }}>🏢</div>
            <h1
              style={{
                fontSize: 64,
                fontWeight: 900,
                color: theme.colors.white,
                margin: 0,
                lineHeight: 1.1,
                letterSpacing: -2,
              }}
            >
              Content{" "}
              <span
                style={{
                  background: theme.gradients.purpleBlue,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Agency
              </span>
            </h1>
            <p
              style={{
                fontSize: 26,
                color: theme.colors.gray400,
                margin: "12px 0 0",
              }}
            >
              Manage social media for businesses using Claude
            </p>
          </div>
        </AnimatedText>

        <div
          style={{
            width: "100%",
            maxWidth: 860,
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {deliverables.map((d, i) => {
            const progress = interpolate(
              frame,
              [25 + i * 10, 45 + i * 10],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );
            return (
              <div
                key={i}
                style={{
                  opacity: progress,
                  transform: `translateX(${-40 * (1 - progress)}px)`,
                  background: theme.gradients.card,
                  border: `1px solid ${theme.colors.purple}30`,
                  borderRadius: 18,
                  padding: "20px 32px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <span style={{ fontSize: 36 }}>{d.icon}</span>
                  <span
                    style={{
                      fontSize: 25,
                      color: theme.colors.gray200,
                      fontWeight: 500,
                    }}
                  >
                    {d.label}
                  </span>
                </div>
                <div
                  style={{
                    background: `${theme.colors.success}18`,
                    border: `1px solid ${theme.colors.success}40`,
                    borderRadius: 10,
                    padding: "6px 18px",
                    color: theme.colors.success,
                    fontSize: 24,
                    fontWeight: 700,
                  }}
                >
                  {d.price}
                </div>
              </div>
            );
          })}
        </div>

        <AnimatedText delay={72}>
          <div
            style={{
              display: "flex",
              gap: 20,
              alignItems: "center",
            }}
          >
            <div
              style={{
                background: `${theme.colors.purple}18`,
                border: `1px solid ${theme.colors.purple}40`,
                borderRadius: 16,
                padding: "16px 28px",
                textAlign: "center",
              }}
            >
              <div style={{ color: theme.colors.purpleLight, fontSize: 36, fontWeight: 900 }}>5</div>
              <div style={{ color: theme.colors.gray400, fontSize: 20 }}>clients</div>
            </div>
            <div style={{ color: theme.colors.gray600, fontSize: 36 }}>×</div>
            <div
              style={{
                background: `${theme.colors.cyan}15`,
                border: `1px solid ${theme.colors.cyan}40`,
                borderRadius: 16,
                padding: "16px 28px",
                textAlign: "center",
              }}
            >
              <div style={{ color: theme.colors.cyanLight, fontSize: 36, fontWeight: 900 }}>$800</div>
              <div style={{ color: theme.colors.gray400, fontSize: 20 }}>avg/mo</div>
            </div>
            <div style={{ color: theme.colors.gray600, fontSize: 36 }}>=</div>
            <div
              style={{
                background: `${theme.colors.gold}15`,
                border: `1px solid ${theme.colors.gold}40`,
                borderRadius: 16,
                padding: "16px 28px",
                textAlign: "center",
              }}
            >
              <div style={{ color: theme.colors.goldLight, fontSize: 36, fontWeight: 900 }}>$4K</div>
              <div style={{ color: theme.colors.gray400, fontSize: 20 }}>per month</div>
            </div>
          </div>
        </AnimatedText>
      </div>
    </SlideBase>
  );
};
