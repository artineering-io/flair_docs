---
title: Effects
description: The stylized effects in Flair for Unreal Engine, such as lines, bleeding and pigment, and their effect layers.
---

Each effect comes from one or more effect layers in `/Flair/Effects`. Add them to the **Effect Layers** of a Flair Style actor; their parameters then appear under **Parameters** in the actor's Details panel. See [Breaking down the Flair Style Actor](/unreal/artist-guide/flair-style/style-actor/) for how both work.

| Effect | Effect layers |
| --- | --- |
| Ambient Occlusion | `Flair_AO` |
| Atmosphere | `Flair_Atmosphere_Tint` |
| Bleeding | `Flair_Bleeding_2Pass`, `Flair_Bleeding_4Pass` |
| Edge Darkening | `Flair_Edge_Darkening` |
| Lines | `Flair_Line_Detection`, `Flair_Line_Dilation`, `Flair_Line_Drawing` |
| Pigment | `Flair_Pigment_Density` |
| Sketch Lines | `Flair_Line_Sketch`, part of the Sketch add-on in `/Game/FlairStyles/Sketch/Effects` |

The [Mix-and-Match Flair Effect Layers](/unreal/technical-artist-guide/mix-and-match/) walkthrough builds a lines style from the line layers.

And that's all folks! You've gone through the entire documentation and are now ready to start Flairing as the developers intended ;).

Thorough, human-made documentation takes time to write, so thank you for reading this far. If you wish for us to go deeper into any feature topic, please let us know!
