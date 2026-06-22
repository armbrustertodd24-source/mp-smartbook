import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

interface Props {
  children: React.ReactNode;
  delay?: number;
  style?: React.CSSProperties;
  direction?: "up" | "down" | "left" | "right";
}

export const AnimatedText: React.FC<Props> = ({
  children,
  delay = 0,
  style,
  direction = "up",
}) => {
  const frame = useCurrentFrame();

  const progress = interpolate(frame, [delay, delay + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const distance = 40;
  const offsetMap = {
    up: { x: 0, y: distance },
    down: { x: 0, y: -distance },
    left: { x: distance, y: 0 },
    right: { x: -distance, y: 0 },
  };
  const offset = offsetMap[direction];

  return (
    <div
      style={{
        opacity: progress,
        transform: `translate(${offset.x * (1 - progress)}px, ${offset.y * (1 - progress)}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
