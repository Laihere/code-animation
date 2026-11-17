---
title: Sunset
description: The sun sinks into the sea while the sky turns from blue to orange to dusk.
alt: "Animated sunset: the sun sinks into the sea, the sky shifts from blue to orange to deep purple, and the sun's reflection shimmers on the water."
order: 1
status: live
difficulty: Beginner
languages: [JavaScript]
sketch: animations/sunset/sketch.js
poster: "linear-gradient(#2d2d6e, #f06e46 62%, #3b2a3f 64%, #1b1b33)"
learn:
  - The animation loop (requestAnimationFrame)
  - Gradients for the sky and sea
  - Blending numbers and colours (mix, also called lerp)
  - Sine waves for shimmering water
layout: animation.njk
---

1. **One number runs the show.** `t` goes from 0 (afternoon) to 1 (dusk) over 20 seconds.
   Everything else is worked out from `t`: where the sun is, what colour it is, what colour the sky is.
2. **Key moments, blended.** The sky has four key moments (afternoon, golden hour, sunset, dusk).
   `skyAt(t)` finds the two moments either side of `t` and blends between them.
3. **Painted back to front.** Each frame paints the sky, then the sun, then the sea *over* the sun,
   which is how the sun disappears below the horizon without any extra code.
4. **Shimmer.** The reflection is a stack of short lines. Each one sways with `Math.sin`, and each
   gets a different offset so they don't move in step.

**Try this:** change `DURATION` to `5`, or add a fifth key moment to `SKY` with your own colours.
