---
title: Artist Breakdown
description: See how style presets, the Flair Style actor and NoiseFX work together to stylize your Unreal Engine scenes.
sidebar:
  label: Artist Breakdown
  order: 3
---

```mermaid
graph LR
    subgraph Preset["<b>Style Preset</b>"]
        direction TB
        PP["Style Parameters<br>Effect Layers"]
    end

    subgraph FS["<b>Flair Style Actor</b>"]
        direction TB
            Params["Style Parameters"]
            FX["Effect Layers"]
            Params ~~~ FX
    end

    subgraph NFX["<b>NoiseFX</b>"]
        direction TB
        subgraph AD["Art-direction per material"]
                NDesc["Relative offsets<br>3D noises"]
        end
    end

    Preset <-- "Load / Save" --> FS
    FS -- "Defines controls for" --> NFX
```

From an artist's perspective, Flair for Unreal Engine currently consists of only three elements:

- A **Style Preset** can **load or save** the details of a **Flair Style actor**, including its style parameters and effect layers.
- The **Flair Style actor** lives in your level and holds the **style parameters and effect layers** that define the style.
- **NoiseFX** has the **controls to art-direct effects per material**. The Flair Style actor defines which controls it offers.

The heart of Flair within Unreal Engine lies in the Flair Style actor, so it's time to [create a Flair Style actor](/unreal/artist-guide/flair-style/create-style-actor/).
