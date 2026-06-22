import React from "react";
import { Composition } from "remotion";
import { Carousel } from "./Carousel";
import { ScriptVideo } from "./ScriptVideo";
import { SLIDE_WIDTH, SLIDE_HEIGHT, FPS, SLIDE_DURATION } from "./theme";

const TOTAL_SLIDES = 8;

// ScriptVideo: 9 scenes — total 870 frames @ 30fps = 29s
const SCRIPT_TOTAL_FRAMES = 120 + 90 + 90 + 90 + 105 + 60 + 75 + 120 + 120; // 870

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Instagram carousel video */}
      <Composition
        id="Carousel"
        component={Carousel}
        durationInFrames={SLIDE_DURATION * TOTAL_SLIDES}
        fps={FPS}
        width={SLIDE_WIDTH}
        height={SLIDE_HEIGHT}
      />

      {/* AI Tools script video — vertical 9:16 for Reels/TikTok */}
      <Composition
        id="ScriptVideo"
        component={ScriptVideo}
        durationInFrames={SCRIPT_TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
    </>
  );
};
