import React from "react";
import { theme, SLIDE_WIDTH, SLIDE_HEIGHT } from "../theme";

interface Props {
  children: React.ReactNode;
  background?: string;
  style?: React.CSSProperties;
}

export const SlideBase: React.FC<Props> = ({
  children,
  background = theme.gradients.hero,
  style,
}) => {
  return (
    <div
      style={{
        width: SLIDE_WIDTH,
        height: SLIDE_HEIGHT,
        background,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: theme.fonts.display,
        overflow: "hidden",
        position: "relative",
        ...style,
      }}
    >
      {/* Subtle grid overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(124,58,237,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          pointerEvents: "none",
        }}
      />
      {/* Glow orb */}
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: theme.gradients.glow,
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
        }}
      />
      {children}
    </div>
  );
};
