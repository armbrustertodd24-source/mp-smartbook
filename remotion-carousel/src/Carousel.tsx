import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { SLIDE_DURATION } from "./theme";
import { Slide01Cover } from "./slides/Slide01Cover";
import { Slide02WhatIsClaude } from "./slides/Slide02WhatIsClaude";
import { Slide03FreelanceWriting } from "./slides/Slide03FreelanceWriting";
import { Slide04DigitalProducts } from "./slides/Slide04DigitalProducts";
import { Slide05AIConsulting } from "./slides/Slide05AIConsulting";
import { Slide06ContentAgency } from "./slides/Slide06ContentAgency";
import { Slide07GetStarted } from "./slides/Slide07GetStarted";
import { Slide08CTA } from "./slides/Slide08CTA";

export const Carousel: React.FC = () => {
  return (
    <AbsoluteFill>
      <Series>
        <Series.Sequence durationInFrames={SLIDE_DURATION}>
          <Slide01Cover />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SLIDE_DURATION}>
          <Slide02WhatIsClaude />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SLIDE_DURATION}>
          <Slide03FreelanceWriting />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SLIDE_DURATION}>
          <Slide04DigitalProducts />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SLIDE_DURATION}>
          <Slide05AIConsulting />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SLIDE_DURATION}>
          <Slide06ContentAgency />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SLIDE_DURATION}>
          <Slide07GetStarted />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SLIDE_DURATION}>
          <Slide08CTA />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
