import React from "react";
import { theme } from "../theme";

interface Props {
  children: React.ReactNode;
  color?: string;
  style?: React.CSSProperties;
}

export const Badge: React.FC<Props> = ({
  children,
  color = theme.colors.purple,
  style,
}) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      background: `${color}22`,
      border: `1px solid ${color}55`,
      borderRadius: 100,
      padding: "10px 24px",
      color,
      fontSize: 22,
      fontWeight: 600,
      letterSpacing: 2,
      textTransform: "uppercase" as const,
      ...style,
    }}
  >
    {children}
  </div>
);
