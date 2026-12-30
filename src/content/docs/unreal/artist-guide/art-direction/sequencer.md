---
title: Animating in Sequencer
description: Animate Flair style parameters in Unreal Engine's Sequencer so your stylized look evolves across a shot.
sidebar:
  order: 8
---

You can animate a Flair Style's parameters over time with Unreal's Sequencer so your look can evolve across a shot.

## Add a Flair parameter track

1. Add your **Flair Style** actor to a Level Sequence in one of two ways:
   - Drag the Flair Style actor from the Outliner into Sequencer.
   - Click `+ Add` in Sequencer, go to `Add Actor Track` and select the desired Flair Style actor.
     <figure class="aio-ui-highres"><img src="/media/unreal/artist-guide/sequencer/add-actor-track.png" alt="Adding an actor track for a Flair Style" /></figure>
2. Click **+** on the style's row and choose **Flair Parameters**.
   <figure class="aio-ui-highres"><img src="/media/unreal/artist-guide/sequencer/flair-parameters-track.png" alt="The Flair Parameters track" /></figure>
3. Pick the parameter you want to animate. Parameters are organized into the same **groups and order** you see in the Details panel, so they're easy to find.
4. A track is added with a key at the playhead, holding the parameter's current value, so adding it doesn't change your look.

:::tip
Track channels use the same friendly parameter names you see in the Details panel. Hover over a channel to see its internal name, and for numeric parameters, its value limits if it has any.
:::

## Key your animation

- Scrub to a time, then change the value next to the parameter **in Sequencer** to add a key. Changes in the Details panel don't add keys.
- As you move the playhead, the style updates **live** in the viewport so you can see the result while you work.
- To animate more parameters, repeat step 2. They all go on the same **Flair Parameters** track.

## Values restore automatically

So your style doesn't get stuck on an animated value, it gets its original values back:

- When you close the sequence
- When playback leaves a section set to **When Finished → Restore State**

## What you can (and can't) key

- **Keyable:** exposed scalar, vector, color, and enum parameters.
- **Not keyable:** textures, on/off switches, unexposed parameters and parameters linked to an effect's _iteration count_. Animating iteration counts would force expensive rebuilds every frame.

:::tip
If a parameter you expect isn't in the picker, check that its effect layer is enabled.
:::

Next, some [Tips and Best Practices](/unreal/artist-guide/tips/).
