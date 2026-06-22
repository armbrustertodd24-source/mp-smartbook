import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { SlideBase } from "../components/SlideBase";
import { AnimatedText } from "../components/AnimatedText";
import { Badge } from "../components/Badge";
import { theme } from "../theme";

const services = [
  { label: "Blog posts & articles", rate: "$50–200/post" },
  { label: "Email newsletters", rate: "$75–300/email" },
  { label: "Social media captions", rate: "$200–500/mo" },
  { label: "Website copy", rate: "$300–1,500/site" },
];

export const Slide03FreelanceWriting: React.FC = () => {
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
          <Badge color={theme.colors.purpleLight}>02 / 05</Badge>
        </AnimatedText>

        <AnimatedText delay={10}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 64, marginBottom: 12 }}>✍️</div>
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
              Freelance{" "}
              <span
                style={{
                  background: theme.gradients.purpleCyan,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Writing
              </span>
            </h1>
            <p
              style={{
                fontSize: 26,
                color: theme.colors.gray400,
                margin: "16px 0 0",
              }}
            >
              Use Claude to write, you edit & deliver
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
          {services.map((s, i) => {
            const progress = interpolate(
              frame,
              [25 + i * 12, 45 + i * 12],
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
                  padding: "22px 32px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                  }}
                >
                  <div
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      background: theme.gradients.purpleCyan,
                    }}
                  />
                  <span
                    style={{
                      fontSize: 26,
                      color: theme.colors.gray200,
                      fontWeight: 500,
                    }}
                  >
                    {s.label}
                  </span>
                </div>
                <span
                  style={{
                    fontSize: 26,
                    color: theme.colors.success,
                    fontWeight: 700,
                  }}
                >
                  {s.rate}
                </span>
              </div>
            );
          })}
        </div>

        <AnimatedText delay={75}>
          <div
            style={{
              background: `${theme.colors.success}15`,
              border: `1px solid ${theme.colors.success}40`,
              borderRadius: 16,
              padding: "16px 36px",
              color: theme.colors.success,
              fontSize: 28,
              fontWeight: 700,
              textAlign: "center",
            }}
          >
            🚀 Start on Fiverr, Upwork, or LinkedIn
          </div>
        </AnimatedText>
      </div>
    </SlideBase>
  );
};
