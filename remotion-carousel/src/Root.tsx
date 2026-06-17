import React from "react";
import { Composition } from "remotion";
import { Carousel } from "./Carousel";
import { SLIDE_WIDTH, SLIDE_HEIGHT, FPS, SLIDE_DURATION } from "./theme";

const TOTAL_SLIDES = 8;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Full carousel as a single video */}
      <Composition
        id="Carousel"
        component={Carousel}
        durationInFrames={SLIDE_DURATION * TOTAL_SLIDES}
        fps={FPS}
        width={SLIDE_WIDTH}
        height={SLIDE_HEIGHT}
      />

      {/* Individual slide stills for export */}
      <Composition
        id="Slide01"
        component={Carousel}
        durationInFrames={SLIDE_DURATION}
        fps={FPS}
        width={SLIDE_WIDTH}
        height={SLIDE_HEIGHT}
        defaultProps={{}}
      />
    </>
  );
};
