# Interactive graphics — engineering notes

[Project README and demos](../README.md) · [Browser adaptations](index.html)

## Original workstation project

The C++/OpenGL scene models a desk with geometric primitives, textures, lighting and camera navigation. The design decomposes drawing responsibilities into object-specific functions, with shared preparation for materials and textures.

| Problem | Implementation / decision |
|---|---|
| Objects look incorrectly proportioned | Scale relative to a selected reference object; isolate transforms and inspect from multiple views |
| Keyboard detail is expensive to model | Use a texture to convey fine surface detail |
| Lamp components appear disconnected | Inspect local geometry boundaries and adjust component transforms |
| Camera perspective changes perceived scale | Compare perspective and orthographic projections |
| Scene becomes harder to maintain as detail grows | Separate object drawing and preparation responsibilities |

Source and design evidence:
- [Native project source archive](../CS330_Final_Project_Workstation_.zip)
- [Original design decisions](../CS330_Final_Project_Design_Decisions.docx)
- [Browser demo](https://phillipollison.github.io/CS-330/?workstation)

Extract the native archive and inspect its project structure and dependency configuration. The browser demo is an adaptation, not a claim that the desktop OpenGL program runs unmodified in a browser.

## Butterfly Break

The original C++ animation simulates moving circles, brick collisions and velocity exchange. Per-brick hit counters provide visible collision state. The interactive adaptation supplies pause and restart controls.

- [Native project archive](../Butterfly-Break/8-2_Assignment.zip)
- [Design explanation](../Butterfly-Break/Butterfly%20Break.docx)
- [Browser demo](https://phillipollison.github.io/CS-330/?butterfly)

## Validation checklist

- Verify geometry alignment and visibility from multiple camera angles.
- Check input interactions and reset behavior.
- Inspect collision responses and decrementing hit counters.
- Distinguish the native environment from the browser adaptation when reporting results.

The native source archives are retained as provided. Build and runtime tests were not rerun for this documentation update. A future improvement is to publish an extracted, cleaned source tree once course starter-code ownership and redistribution permission are confirmed.
