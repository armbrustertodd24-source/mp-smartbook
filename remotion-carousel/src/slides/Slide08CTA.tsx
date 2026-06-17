import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { SlideBase } from "../components/SlideBase";
import { AnimatedText } from "../components/AnimatedText";
import { theme } from "../theme";

export const Slide08CTA: React.FC = () => {
  const frame = useCurrentFrame();

  const pulseScale = interpolate(
    frame,
    [0, 30, 60, 90],
    [1, 1.04, 1, 1.04],
    { extrapolateRight: "clamp" }
  );

  const shimmer = interpolate(frame, [0, 90], [0, 1]);

  return (
    <SlideBase background={`linear-gradient(135deg, #0A0A0F 0%, #16082E 50%, #0A0A0F 100%)`}>
      {/* Big glow */}
      <div
        style={{
          position: "absolute",
          width: 800,
          height: 800,
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse, rgba(124,58,237,0.35) 0%, rgba(6,182,212,0.1) 40%, transparent 70%)",
          top: "50%",
          left: "50%",
          transform: `translate(-50%, -50%) scale(${pulseScale})`,
        }}
      />

      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 40,
          padding: "0 80px",
          textAlign: "center",
        }}
      >
        <AnimatedText delay={5}>
          <div style={{ fontSize: 72 }}>🚀</div>
        </AnimatedText>

        <AnimatedText delay={12}>
          <h1
            style={{
              fontSize: 88,
              fontWeight: 900,
              margin: 0,
              lineHeight: 1,
              letterSpacing: -3,
            }}
          >
            <span style={{ color: theme.colors.white }}>Your Income</span>
            <br />
            <span
              style={{
                background: theme.gradients.purpleCyan,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Starts Today
            </span>
          </h1>
        </AnimatedText>

        <AnimatedText delay={25}>
          <p
            style={{
              fontSize: 30,
              color: theme.colors.gray400,
              margin: 0,
              lineHeight: 1.6,
              maxWidth: 760,
            }}
          >
            Thousands of people are already earning with AI.
            You have the same tools — the only difference is starting.
          </p>
        </AnimatedText>

        {/* CTA Button */}
        <AnimatedText delay={38}>
          <div
            style={{
              background: theme.gradients.purpleCyan,
              borderRadius: 20,
              padding: "24px 64px",
              fontSize: 34,
              fontWeight: 800,
              color: theme.colors.white,
              transform: `scale(${pulseScale})`,
              letterSpacing: 0.5,
              boxShadow: "0 0 40px rgba(124,58,237,0.5)",
            }}
          >
            Get Started Free → claude.ai
          </div>
        </AnimatedText>

        {/* Income methods recap */}
        <AnimatedText delay={52}>
          <div
            style={{
              display: "flex",
              gap: 16,
              flexWrap: "wrap" as const,
              justifyContent: "center",
            }}
          >
            {[
              "✍️ Writing",
              "📦 Products",
              "🎯 Consulting",
              "🏢 Agency",
            ].map((item, i) => (
              <div
                key={i}
                style={{
                  background: `${theme.colors.purple}15`,
                  border: `1px solid ${theme.colors.purple}35`,
                  borderRadius: 12,
                  padding: "12px 24px",
                  color: theme.colors.purpleLight,
                  fontSize: 24,
                  fontWeight: 600,
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </AnimatedText>

        <AnimatedText delay={65}>
          <div
            style={{
              color: theme.colors.gray600,
              fontSize: 22,
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <span>Like & save for later</span>
            <span style={{ fontSize: 26 }}>🔖</span>
            <span>Follow for more AI income tips</span>
          </div>
        </AnimatedText>
      </div>
    </SlideBase>
  );
};
