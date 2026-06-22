import React from "react";
import { AbsoluteFill, Series, useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { theme } from "./theme";

const W = 1080;
const H = 1920;

// ── Shared helpers ──────────────────────────────────────────────────────────

const useFadeUp = (delay = 0, duration = 18) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [delay, delay + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return {
    opacity: progress,
    transform: `translateY(${(1 - progress) * 48}px)`,
  };
};

const Background: React.FC<{ color?: string }> = ({ color = theme.colors.bg }) => (
  <>
    <div style={{ position: "absolute", inset: 0, background: color }} />
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage:
          "linear-gradient(rgba(124,58,237,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,0.05) 1px, transparent 1px)",
        backgroundSize: "80px 80px",
      }}
    />
    <div
      style={{
        position: "absolute",
        width: 900,
        height: 900,
        borderRadius: "50%",
        background: "radial-gradient(ellipse, rgba(124,58,237,0.22) 0%, transparent 70%)",
        top: "40%",
        left: "50%",
        transform: "translate(-50%, -50%)",
      }}
    />
  </>
);

// ── Scene 1 — Hook ──────────────────────────────────────────────────────────
// "AI feels overwhelming because every day there's a new tool promising to change your life."
const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();

  const line1 = {
    opacity: interpolate(frame, [5, 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    transform: `translateY(${interpolate(frame, [5, 22], [40, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
  };
  const line2 = {
    opacity: interpolate(frame, [28, 45], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    transform: `translateY(${interpolate(frame, [28, 45], [40, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
  };
  const line3 = {
    opacity: interpolate(frame, [55, 72], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    transform: `translateY(${interpolate(frame, [55, 72], [40, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
  };

  return (
    <AbsoluteFill style={{ width: W, height: H }}>
      <Background />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 90px",
          gap: 20,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 72, ...line1 }}>😵</div>
        <div
          style={{
            fontSize: 68,
            fontWeight: 900,
            color: theme.colors.white,
            lineHeight: 1.15,
            letterSpacing: -1,
            fontFamily: theme.fonts.display,
            ...line2,
          }}
        >
          AI feels{" "}
          <span
            style={{
              background: theme.gradients.purpleCyan,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            overwhelming
          </span>
        </div>
        <div
          style={{
            fontSize: 36,
            color: theme.colors.gray400,
            lineHeight: 1.6,
            fontFamily: theme.fonts.body,
            ...line3,
          }}
        >
          every day there's a new tool promising to change your life.
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ── Scene 2 — Pivot ─────────────────────────────────────────────────────────
// "But if you're a business owner, start with three categories."
const Scene02Pivot: React.FC = () => {
  const frame = useCurrentFrame();

  const badge = {
    opacity: interpolate(frame, [5, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    transform: `scale(${interpolate(frame, [5, 20], [0.7, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
  };
  const text = {
    opacity: interpolate(frame, [22, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    transform: `translateY(${interpolate(frame, [22, 40], [40, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
  };

  return (
    <AbsoluteFill style={{ width: W, height: H }}>
      <Background color="linear-gradient(160deg, #0A0A0F 0%, #16082E 60%, #0A0A0F 100%)" />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 90px",
          gap: 40,
          textAlign: "center",
        }}
      >
        <div
          style={{
            background: `${theme.colors.gold}20`,
            border: `2px solid ${theme.colors.gold}60`,
            borderRadius: 100,
            padding: "16px 44px",
            color: theme.colors.goldLight,
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: 2,
            textTransform: "uppercase" as const,
            fontFamily: theme.fonts.display,
            ...badge,
          }}
        >
          🏢 Business Owner?
        </div>
        <div
          style={{
            fontSize: 72,
            fontWeight: 900,
            color: theme.colors.white,
            lineHeight: 1.1,
            letterSpacing: -2,
            fontFamily: theme.fonts.display,
            ...text,
          }}
        >
          Start with{" "}
          <span
            style={{
              background: theme.gradients.goldPurple,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            3 categories.
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ── Scene 3 — Category 1 ────────────────────────────────────────────────────
const Scene03Cat1: React.FC = () => {
  const frame = useCurrentFrame();

  const num = {
    opacity: interpolate(frame, [5, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    transform: `scale(${interpolate(frame, [5, 18], [0.5, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
  };
  const title = {
    opacity: interpolate(frame, [20, 36], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    transform: `translateX(${interpolate(frame, [20, 36], [-50, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
  };
  const sub = {
    opacity: interpolate(frame, [40, 56], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    transform: `translateY(${interpolate(frame, [40, 56], [30, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
  };

  return (
    <AbsoluteFill style={{ width: W, height: H }}>
      <Background />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 90px",
          gap: 32,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 140, fontWeight: 900, color: `${theme.colors.purple}40`, lineHeight: 1, fontFamily: theme.fonts.display, ...num }}>
          01
        </div>
        <div
          style={{
            background: `${theme.colors.purple}18`,
            border: `1px solid ${theme.colors.purple}50`,
            borderRadius: 28,
            padding: "40px 60px",
            display: "flex",
            flexDirection: "column",
            gap: 20,
            ...title,
          }}
        >
          <div style={{ fontSize: 52, }}>✍️</div>
          <div
            style={{
              fontSize: 60,
              fontWeight: 900,
              color: theme.colors.white,
              lineHeight: 1.1,
              fontFamily: theme.fonts.display,
            }}
          >
            Writing{" "}
            <span style={{ color: theme.colors.purpleLight }}>Assistant</span>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
            width: "100%",
            ...sub,
          }}
        >
          {["📧 Emails", "📱 Captions", "💡 Ideas"].map((item, i) => (
            <div
              key={i}
              style={{
                background: theme.gradients.card,
                border: `1px solid ${theme.colors.purple}30`,
                borderRadius: 18,
                padding: "22px 36px",
                fontSize: 34,
                color: theme.colors.gray200,
                fontWeight: 600,
                fontFamily: theme.fonts.body,
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ── Scene 4 — Category 2 ────────────────────────────────────────────────────
const Scene04Cat2: React.FC = () => {
  const frame = useCurrentFrame();

  const num = {
    opacity: interpolate(frame, [5, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    transform: `scale(${interpolate(frame, [5, 18], [0.5, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
  };
  const title = {
    opacity: interpolate(frame, [20, 36], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    transform: `translateX(${interpolate(frame, [20, 36], [50, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
  };
  const sub = {
    opacity: interpolate(frame, [40, 56], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    transform: `translateY(${interpolate(frame, [40, 56], [30, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
  };

  return (
    <AbsoluteFill style={{ width: W, height: H }}>
      <Background color="linear-gradient(160deg, #0A0A0F 0%, #0A1A2E 60%, #0A0A0F 100%)" />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 90px",
          gap: 32,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 140, fontWeight: 900, color: `${theme.colors.cyan}30`, lineHeight: 1, fontFamily: theme.fonts.display, ...num }}>
          02
        </div>
        <div
          style={{
            background: `${theme.colors.cyan}12`,
            border: `1px solid ${theme.colors.cyan}40`,
            borderRadius: 28,
            padding: "40px 60px",
            display: "flex",
            flexDirection: "column",
            gap: 20,
            ...title,
          }}
        >
          <div style={{ fontSize: 52 }}>🎨</div>
          <div
            style={{
              fontSize: 56,
              fontWeight: 900,
              color: theme.colors.white,
              lineHeight: 1.1,
              fontFamily: theme.fonts.display,
            }}
          >
            Design &{" "}
            <span style={{ color: theme.colors.cyanLight }}>Video</span>
            {" "}Tool
          </div>
        </div>
        <div
          style={{
            background: `${theme.colors.cyan}10`,
            border: `1px solid ${theme.colors.cyan}25`,
            borderRadius: 18,
            padding: "24px 36px",
            fontSize: 34,
            color: theme.colors.gray200,
            fontWeight: 500,
            fontFamily: theme.fonts.body,
            ...sub,
          }}
        >
          ⚡ Faster content creation
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ── Scene 5 — Category 3 ────────────────────────────────────────────────────
const Scene05Cat3: React.FC = () => {
  const frame = useCurrentFrame();

  const num = {
    opacity: interpolate(frame, [5, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    transform: `scale(${interpolate(frame, [5, 18], [0.5, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
  };
  const title = {
    opacity: interpolate(frame, [20, 36], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    transform: `translateX(${interpolate(frame, [20, 36], [-50, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
  };
  const sub = {
    opacity: interpolate(frame, [40, 56], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    transform: `translateY(${interpolate(frame, [40, 56], [30, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
  };

  return (
    <AbsoluteFill style={{ width: W, height: H }}>
      <Background color="linear-gradient(160deg, #0A0A0F 0%, #0A1F0A 60%, #0A0A0F 100%)" />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 90px",
          gap: 32,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 140, fontWeight: 900, color: `${theme.colors.success}25`, lineHeight: 1, fontFamily: theme.fonts.display, ...num }}>
          03
        </div>
        <div
          style={{
            background: `${theme.colors.success}10`,
            border: `1px solid ${theme.colors.success}40`,
            borderRadius: 28,
            padding: "40px 60px",
            display: "flex",
            flexDirection: "column",
            gap: 20,
            ...title,
          }}
        >
          <div style={{ fontSize: 52 }}>🔗</div>
          <div
            style={{
              fontSize: 52,
              fontWeight: 900,
              color: theme.colors.white,
              lineHeight: 1.1,
              fontFamily: theme.fonts.display,
            }}
          >
            <span style={{ color: theme.colors.success }}>Automation</span>
            {" "}Tool
          </div>
        </div>
        <div
          style={{
            background: `${theme.colors.success}10`,
            border: `1px solid ${theme.colors.success}25`,
            borderRadius: 18,
            padding: "24px 36px",
            fontSize: 32,
            color: theme.colors.gray200,
            fontWeight: 500,
            fontFamily: theme.fonts.body,
            ...sub,
          }}
        >
          🔄 Connects the apps you already use
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ── Scene 6 — "That's it." punch ────────────────────────────────────────────
const Scene06ThatsIt: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({ frame, fps, config: { damping: 10, stiffness: 180 } });
  const opacity = interpolate(frame, [0, 8], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ width: W, height: H }}>
      <Background color="linear-gradient(135deg, #0A0A0F 0%, #1A1A2E 100%)" />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          opacity,
        }}
      >
        <div
          style={{
            fontSize: 140,
            fontWeight: 900,
            lineHeight: 1,
            fontFamily: theme.fonts.display,
            transform: `scale(${scale})`,
            background: theme.gradients.purpleCyan,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textAlign: "center",
            padding: "0 60px",
          }}
        >
          That's
          <br />
          it.
        </div>
        <div
          style={{
            fontSize: 44,
            color: theme.colors.gray400,
            marginTop: 32,
            fontFamily: theme.fonts.body,
            opacity: interpolate(frame, [20, 36], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          Just 3 categories.
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ── Scene 7 — Pokémon joke ───────────────────────────────────────────────────
const Scene07Pokemon: React.FC = () => {
  const frame = useCurrentFrame();

  const line1 = {
    opacity: interpolate(frame, [5, 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    transform: `translateY(${interpolate(frame, [5, 22], [-40, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
  };
  const line2 = {
    opacity: interpolate(frame, [30, 48], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    transform: `translateY(${interpolate(frame, [30, 48], [40, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
  };

  return (
    <AbsoluteFill style={{ width: W, height: H }}>
      <Background color="linear-gradient(160deg, #0F0A1F 0%, #1A0A2E 50%, #0A0A0F 100%)" />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 90px",
          gap: 48,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 100, ...line1 }}>🎮</div>
        <div
          style={{
            fontSize: 64,
            fontWeight: 900,
            color: theme.colors.white,
            lineHeight: 1.2,
            letterSpacing: -1,
            fontFamily: theme.fonts.display,
            ...line2,
          }}
        >
          Don't collect AI tools like{" "}
          <span
            style={{
              background: theme.gradients.goldPurple,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Pokémon.
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ── Scene 8 — Pick the right tool ───────────────────────────────────────────
const Scene08Pick: React.FC = () => {
  const frame = useCurrentFrame();

  const header = {
    opacity: interpolate(frame, [5, 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    transform: `translateY(${interpolate(frame, [5, 22], [30, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
  };

  const criteria = [
    { icon: "⏱️", text: "Saves time" },
    { icon: "📲", text: "Makes content easier" },
    { icon: "📬", text: "Helps you follow up faster" },
  ];

  return (
    <AbsoluteFill style={{ width: W, height: H }}>
      <Background />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 80px",
          gap: 40,
        }}
      >
        <div
          style={{
            fontSize: 52,
            fontWeight: 900,
            color: theme.colors.white,
            lineHeight: 1.2,
            textAlign: "center",
            fontFamily: theme.fonts.display,
            ...header,
          }}
        >
          Pick tools that{" "}
          <span
            style={{
              background: theme.gradients.purpleCyan,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            do one of these:
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20, width: "100%" }}>
          {criteria.map((c, i) => {
            const progress = interpolate(frame, [28 + i * 14, 46 + i * 14], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return (
              <div
                key={i}
                style={{
                  opacity: progress,
                  transform: `translateX(${(1 - progress) * -60}px)`,
                  background: theme.gradients.card,
                  border: `1px solid ${theme.colors.purple}35`,
                  borderRadius: 24,
                  padding: "32px 40px",
                  display: "flex",
                  alignItems: "center",
                  gap: 28,
                }}
              >
                <span style={{ fontSize: 52 }}>{c.icon}</span>
                <span
                  style={{
                    fontSize: 38,
                    fontWeight: 700,
                    color: theme.colors.gray100,
                    fontFamily: theme.fonts.body,
                  }}
                >
                  {c.text}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ── Scene 9 — Closing / Don't need it yet ───────────────────────────────────
const Scene09Closing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lineA = {
    opacity: interpolate(frame, [5, 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    transform: `translateY(${interpolate(frame, [5, 22], [40, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
  };
  const lineB = {
    opacity: interpolate(frame, [30, 48], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    transform: `translateY(${interpolate(frame, [30, 48], [40, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
  };
  const cta = {
    opacity: interpolate(frame, [60, 76], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    transform: `scale(${interpolate(frame, [60, 76], [0.85, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
  };

  return (
    <AbsoluteFill style={{ width: W, height: H }}>
      <Background color="linear-gradient(160deg, #0A0A0F 0%, #16082E 50%, #0A0A0F 100%)" />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 80px",
          gap: 44,
          textAlign: "center",
        }}
      >
        <div
          style={{
            background: `${theme.colors.purple}15`,
            border: `1px solid ${theme.colors.purple}40`,
            borderRadius: 24,
            padding: "32px 48px",
            fontSize: 42,
            fontWeight: 700,
            color: theme.colors.gray200,
            lineHeight: 1.5,
            fontFamily: theme.fonts.body,
            ...lineA,
          }}
        >
          If a tool doesn't do one of those things…
        </div>

        <div
          style={{
            fontSize: 72,
            fontWeight: 900,
            lineHeight: 1.15,
            fontFamily: theme.fonts.display,
            ...lineB,
          }}
        >
          <span style={{ color: theme.colors.white }}>You probably</span>
          <br />
          <span
            style={{
              background: theme.gradients.purpleCyan,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            don't need it
          </span>
          <br />
          <span style={{ color: theme.colors.gray400, fontSize: 52 }}>yet.</span>
        </div>

        <div
          style={{
            fontSize: 32,
            color: theme.colors.gray400,
            fontFamily: theme.fonts.body,
            ...cta,
          }}
        >
          Follow{" "}
          <span style={{ color: theme.colors.purpleLight, fontWeight: 700 }}>
            @bruster_automates
          </span>{" "}
          for more 🤖
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ── Main composition ─────────────────────────────────────────────────────────

export const ScriptVideo: React.FC = () => {
  return (
    <AbsoluteFill>
      <Series>
        {/* Scene 1 — Hook: ~4s */}
        <Series.Sequence durationInFrames={120}>
          <Scene01Hook />
        </Series.Sequence>

        {/* Scene 2 — Pivot: ~3s */}
        <Series.Sequence durationInFrames={90}>
          <Scene02Pivot />
        </Series.Sequence>

        {/* Scene 3 — Category 1: ~3s */}
        <Series.Sequence durationInFrames={90}>
          <Scene03Cat1 />
        </Series.Sequence>

        {/* Scene 4 — Category 2: ~3s */}
        <Series.Sequence durationInFrames={90}>
          <Scene04Cat2 />
        </Series.Sequence>

        {/* Scene 5 — Category 3: ~3.5s */}
        <Series.Sequence durationInFrames={105}>
          <Scene05Cat3 />
        </Series.Sequence>

        {/* Scene 6 — That's it: ~2s */}
        <Series.Sequence durationInFrames={60}>
          <Scene06ThatsIt />
        </Series.Sequence>

        {/* Scene 7 — Pokémon: ~2.5s */}
        <Series.Sequence durationInFrames={75}>
          <Scene07Pokemon />
        </Series.Sequence>

        {/* Scene 8 — Pick the right tool: ~4s */}
        <Series.Sequence durationInFrames={120}>
          <Scene08Pick />
        </Series.Sequence>

        {/* Scene 9 — Closing: ~4s */}
        <Series.Sequence durationInFrames={120}>
          <Scene09Closing />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
