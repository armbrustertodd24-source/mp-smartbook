import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { SlideBase } from "../components/SlideBase";
import { AnimatedText } from "../components/AnimatedText";
import { Badge } from "../components/Badge";
import { theme } from "../theme";

export const Slide01Cover: React.FC = () => {
  const frame = useCurrentFrame();

  const ringScale = interpolate(frame, [0, 60], [0.8, 1.1], {
    extrapolateRight: "clamp",
  });
  const ringOpacity = interpolate(frame, [0, 20, 50, 90], [0, 0.6, 0.4, 0.2]);

  return (
    <SlideBase>
      {/* Animated ring */}
      <div
        style={{
          position: "absolute",
          width: 700,
          height: 700,
          borderRadius: "50%",
          border: `2px solid ${theme.colors.purple}33`,
          transform: `scale(${ringScale})`,
          opacity: ringOpacity,
          top: "50%",
          left: "50%",
          marginTop: -350,
          marginLeft: -350,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          borderRadius: "50%",
          border: `1px solid ${theme.colors.cyan}22`,
          transform: `scale(${ringScale * 0.9})`,
          opacity: ringOpacity,
          top: "50%",
          left: "50%",
          marginTop: -250,
          marginLeft: -250,
        }}
      />

      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 32,
          padding: "0 80px",
          textAlign: "center",
        }}
      >
        <AnimatedText delay={5}>
          <Badge color={theme.colors.cyan}>
            💰 Income Guide for Beginners
          </Badge>
        </AnimatedText>

        <AnimatedText delay={15}>
          <div
            style={{
              fontSize: 96,
              fontWeight: 900,
              lineHeight: 1,
              letterSpacing: -3,
            }}
          >
            <span
              style={{
                background: theme.gradients.purpleCyan,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Make Real
              <br />
              Money
            </span>
            <br />
            <span style={{ color: theme.colors.white }}>with Claude</span>
          </div>
        </AnimatedText>

        <AnimatedText delay={30}>
          <p
            style={{
              fontSize: 32,
              color: theme.colors.gray400,
              margin: 0,
              lineHeight: 1.5,
              maxWidth: 700,
            }}
          >
            No experience needed. Swipe to discover 5 proven
            ways to earn online using AI.
          </p>
        </AnimatedText>

        <AnimatedText delay={45}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              marginTop: 8,
            }}
          >
            {["✍️ Write", "🤖 Build", "📦 Sell"].map((item, i) => (
              <div
                key={i}
                style={{
                  background: `${theme.colors.purple}18`,
                  border: `1px solid ${theme.colors.purple}40`,
                  borderRadius: 12,
                  padding: "12px 28px",
                  color: theme.colors.purpleLight,
                  fontSize: 26,
                  fontWeight: 600,
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </AnimatedText>

        {/* Swipe indicator */}
        <AnimatedText delay={55}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              color: theme.colors.gray400,
              fontSize: 22,
              marginTop: 16,
            }}
          >
            <span>Swipe left to start</span>
            <span style={{ fontSize: 28 }}>→</span>
          </div>
        </AnimatedText>
      </div>
    </SlideBase>
  );
};
