---
title: Technical Breakdown
description: "How Flair for Unreal Engine fits together: style presets, Flair Slabs, effect layers, art-direction tools and output."
sidebar:
  label: Technical Breakdown
  order: 2
---

```mermaid
graph LR
subgraph L[" "]
    direction TB
subgraph SL["<b>Flair Slab</b>"]
    SLM["Material Instances"]
end

subgraph PRE["<b>Style Preset</b><br><i>.json</i>"]
    direction TB
    PD["Style Parameters<br>Effect Layers"]
end
end

subgraph FS["<b>Flair Style Actor</b>"]
    direction LR
    SP["<b>Style Parameters</b>"]
    subgraph EL["<b>Effect Layers</b>"]
        direction LR
        RP["Render Passes"]
        PPM["Post-Process Materials"]
        MPC["Material Parameter Collections"]
        CD["Control Definitions"]
        subgraph P["Parameters"]
            direction TB
            EX["Exposed"]
            UX["Unexposed"]
        end
    end
end

subgraph AT["<b>Art-direction Tools</b>"]
    direction TB
    subgraph NFX["<b>NoiseFX</b>"]
            NDesc["Relative offsets<br>Procedural 3D noises"]
    end
end

subgraph O["<b>Output</b>"]
    direction TB
    IMG["Scene Textures<br>User Scene Textures (UST)"]
end

    PRE <-- "Load / Save" --> FS
    CD --> AT
    EX -- "Exposes" --> SP
    UX --> PPM
    SP --> PPM
    UX --> MPC
    SP --> MPC
    RP --> PPM
    AT --> SL
    SL --> RP
    MPC --> PPM
    MPC --> SL
    PPM --> O

    style L fill:none,stroke:none
```

From a technical artist's perspective, Flair for Unreal Engine consists of five elements:

- The **Style Presets** containing **parameter values and effect layer references** of a Flair style. Presets are saved in plain-text _.json_ files, making them revision-friendly and platform agnostic.
- The [**Flair Slab**](/unreal/artist-guide/basics/prepare-project/#the-flair-slab), a material function in each of your master materials that **renders the data Flair needs to stylize** on each render pass.
- The **Flair Style actor** containing **parameters and effect layers** defining the style within a level. Effect layers are the building blocks of a style and the most important concept within Flair.
- The **Art-direction Tools**, whose controls come from each effect layer's control definitions. NoiseFX stores its settings in your material instances, and the control passes turn them into buffers that the post-process materials read.
- The **Output** of the post-process materials, which either replaces the scene image or goes into a User Scene Texture (UST) that later materials read.

The heart of Flair within Unreal Engine lies in the Flair Style actor, whose effect layers entirely define the style, so it's time to [create a Flair Effect Layer](/unreal/technical-artist-guide/effect-layers/create/).
