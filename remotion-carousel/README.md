# Instagram Carousel — Make Money with Claude AI

A Remotion-powered Instagram carousel (1080×1080) for new users learning to earn online using Claude.

## Slides

| # | Slide | Topic |
|---|-------|-------|
| 1 | Cover | "Make Real Money with Claude" |
| 2 | What Is Claude? | Intro + capabilities overview |
| 3 | Freelance Writing | Rates, platforms, workflow |
| 4 | Sell Digital Products | eBooks, prompts, courses, templates |
| 5 | AI Consulting | 4-step client acquisition system |
| 6 | Content Agency | Social media management pricing |
| 7 | Get Started in 4 Steps | Action roadmap |
| 8 | CTA | Drive to claude.ai |

## Setup

```bash
npm install
```

## Preview in Studio (live preview, hot reload)

```bash
npm start
```

Open http://localhost:3000

## Render Full Video

```bash
npm run render
# Output: out/carousel.mp4
```

## Export Individual PNG Stills

Use Remotion Studio's screenshot feature (camera icon) or render a specific frame:

```bash
# Export cover slide (frame 0)
npx remotion still src/index.ts Carousel --frame=0 out/slide-01-cover.png

# Export each slide (frame 0 of each = first frame)
npx remotion still src/index.ts Carousel --frame=0   out/slide-01.png
npx remotion still src/index.ts Carousel --frame=90  out/slide-02.png
npx remotion still src/index.ts Carousel --frame=180 out/slide-03.png
npx remotion still src/index.ts Carousel --frame=270 out/slide-04.png
npx remotion still src/index.ts Carousel --frame=360 out/slide-05.png
npx remotion still src/index.ts Carousel --frame=450 out/slide-06.png
npx remotion still src/index.ts Carousel --frame=540 out/slide-07.png
npx remotion still src/index.ts Carousel --frame=630 out/slide-08.png
```

## Customization

- **Colors & gradients**: `src/theme.ts`
- **Slide content**: `src/slides/Slide0X*.tsx`
- **Timing**: Change `SLIDE_DURATION` in `src/theme.ts` (default: 90 frames = 3s at 30fps)
- **Format**: Width/height in `src/theme.ts` (default: 1080×1080)

## Design

- **Theme**: Dark background with purple/cyan gradient accents
- **Format**: 1080×1080 Instagram square
- **FPS**: 30
- **Duration per slide**: 3 seconds (90 frames)
- **Total**: 8 slides × 3s = 24 seconds
- **Animations**: Fade + slide-in per element, staggered by delay
