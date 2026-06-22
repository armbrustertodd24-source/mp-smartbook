import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { SlideBase } from "../components/SlideBase";
import { AnimatedText } from "../components/AnimatedText";
import { Badge } from "../components/Badge";
import { theme } from "../theme";

const steps = [
  {
    num: "1",
    title: "Pick a niche",
    desc: "Real estate, restaurants, coaches, e-commerce",
  },
  {
    num: "2",
    title: "Learn their pain",
    desc: "What tasks drain their time each week?",
  },
  {
    num: "3",
    title: "Show the solution",
    desc: "Demo Claude solving their exact problem",
  },
  {
    num: "4",
    title: "Charge a retainer",
    desc: "$500–$2,000/month per client",
  },
];

export const Slide05AIConsulting: React.FC = () => {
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
          <Badge color={theme.colors.cyan}>04 / 05</Badge>
        </AnimatedText>

        <AnimatedText delay={10}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 64, marginBottom: 12 }}>🎯</div>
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
              AI{" "}
              <span
                style={{
                  background: theme.gradients.purpleCyan,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Consulting
              </span>
            </h1>
            <p
              style={{
                fontSize: 26,
                color: theme.colors.gray400,
                margin: "12px 0 0",
              }}
            >
              Help small businesses use Claude — get paid monthly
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
              [25 + i * 10, 45 + i * 10],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );
            return (
              <div
                key={i}
                style={{
                  opacity: progress,
                  transform: `translateX(${40 * (1 - progress)}px)`,
                  background: theme.gradients.card,
                  border: `1px solid ${theme.colors.cyan}25`,
                  borderRadius: 18,
                  padding: "20px 28px",
                  display: "flex",
                  alignItems: "center",
                  gap: 24,
                }}
              >
                <div
                  style={{
                    width: 50,
                    height: 50,
                    borderRadius: "50%",
                    background: theme.gradients.purpleCyan,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 24,
                    fontWeight: 900,
                    color: theme.colors.white,
                    flexShrink: 0,
                  }}
                >
                  {s.num}
                </div>
                <div>
                  <div
                    style={{
                      fontSize: 27,
                      fontWeight: 700,
                      color: theme.colors.white,
                    }}
                  >
                    {s.title}
                  </div>
                  <div
                    style={{
                      fontSize: 22,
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

        <AnimatedText delay={75}>
          <div
            style={{
              background: `${theme.colors.cyan}15`,
              border: `1px solid ${theme.colors.cyan}40`,
              borderRadius: 16,
              padding: "16px 36px",
              color: theme.colors.cyanLight,
              fontSize: 26,
              fontWeight: 700,
              textAlign: "center",
            }}
          >
            📈 3 clients = $1,500–$6,000/month
          </div>
        </AnimatedText>
      </div>
    </SlideBase>
  );
};
