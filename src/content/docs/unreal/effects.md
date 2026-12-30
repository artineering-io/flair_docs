---
title: Effects
description: The stylized effects in Flair for Unreal Engine, such as lines, bleeding and pigment, and their effect layers.
---

Each effect comes from one or more effect layers. Add them to the **Effect Layers** of a Flair Style actor; their parameters then appear under **Parameters** in the actor's Details panel. See [Breaking down the Flair Style Actor](/unreal/artist-guide/flair-style/style-actor/) for how both work.

## Included with Flair

These effects are part of the Flair framework, in `/Flair/Effects`.

| Effect | Effect layers |
| --- | --- |
| Ambient Occlusion | `Flair_AO` |
| Atmosphere | `Flair_Atmosphere_Tint` |
| Bleeding | `Flair_Bleeding_2Pass`, `Flair_Bleeding_4Pass` |
| Blur | `Flair_Blur` |
| Canvas | `Flair_Canvas`, `Flair_Canvas_Shading`, `Flair_Canvas_Distortion`, `Flair_Canvas_Override` |
| Edge Darkening | `Flair_Edge_Detection`, `Flair_Edge_Darkening` |
| Lines | `Flair_Line_Detection`, `Flair_Line_Dilation`, `Flair_Line_Drawing` |
| Pigment | `Flair_Pigment_Density`, `Flair_Pigment_Saturation`, `Flair_Pigment_Variation` |

Some layers need others, such as `Flair_Beauty`, which keeps a copy of the rendered image. Flair inserts them for you when you add a layer.

`Flair_Override_Albedo` replaces the base colors, and `Flair_Inspector` helps you [troubleshoot User Scene Textures](/unreal/technical-artist-guide/ppms/authoring/).

## Add-ons

Add-ons are separate downloads that need Flair. See [Installation](/unreal/setup/installation/) to add them to your project.

| Add-on | Effect | Effect layers |
| --- | --- | --- |
| Sketch | Sketch Lines | `Flair_Line_Sketch`, in `/Game/FlairStyles/Sketch/Effects` |

The [Mix-and-Match Flair Effect Layers](/unreal/technical-artist-guide/mix-and-match/) walkthrough builds a lines style from the line layers.

And that's all folks! You've gone through the entire documentation and are now ready to start Flairing as the developers intended ;).

Thorough, human-made documentation takes time to write, so thank you for reading this far. If you wish for us to go deeper into any feature topic, please let us know!
