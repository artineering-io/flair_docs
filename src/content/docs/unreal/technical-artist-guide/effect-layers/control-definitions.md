---
title: Control Definitions
description: Define the art-direction controls of your Flair effects, so artists can adjust them per material with NoiseFX.
sidebar:
  order: 4
---

Control definitions configure the art-direction controls available to [NoiseFX](/unreal/artist-guide/art-direction/noisefx/) and future tools. They are authored on Flair Effect Layers and gathered by the Flair Style actor to populate the art-direction tools.

## Creating a control definition

Add an element to the `Control Definitions` array of a Flair Effect Layer.

<figure class="aio-ui-highres"><img src="/media/unreal/technical-artist-guide/effect-layers/control-definitions/add-control-definition.png" alt="Adding a control definition array element" /></figure>

<figure class="aio-ui-highres">
<img src="/media/unreal/technical-artist-guide/effect-layers/control-definitions/empty-control-definition.png" alt="An empty control definition" />
<figcaption>An empty control definition</figcaption>
</figure>

Collapsed elements show each control's Effect name, Target and Channel.

## Control configuration

Each element of the `Control Definitions` array has these settings:

### Target and channel

- **Target:** Pigment, Distortion, Edge or Abstraction
- **Channel:** R, G, or B within the control target. Alpha is reserved for blending, so don't read it as a fourth control.

**Target** and **Channel** decide which control slot it drives, whatever its **Effect** name is.

#### Control schema

There are currently 4 control targets with 3 channels each, giving **12 control slots** per style. The targets are named by intent, so following this schema lets art direction carry across styles:

| Target | R | G | B |
| --- | --- | --- | --- |
| **Pigment Control** | Pigmentation | Application | Density |
| **Distortion Control** | Distortion | Orientation | Shape |
| **Edge Control** | Edge | Width | Transition |
| **Abstraction Control** | Abstraction | Detail | Blending |

### Name and labels

- **Effect:** The name of the control, used by art-direction tools and to de-duplicate controls across layers
- **Description:** A short description of the control, for art-direction tools to show
- **Increase/Decrease Label:** Names for the two directions of the control
- **Noise Label:** Name for the control's noise option (e.g., "Turbulence")

### Range and order

- **Only Positive:** tells art-direction tools that the control takes positive values only. It doesn't clamp, so use `max(value, 0)` if your effect can't take negatives.
- **UIOrder:** Sort order in art-direction tools (lower values appear first). Use gaps (e.g., 10, 20, 30) to allow future insertions without renumbering.

:::note[UI Ordering]
Flair reserves **1 to 99** within the UIOrder for your own control definitions so they appear above Flair's controls.
:::

## Connecting to your effect

A control definition describes a control, but it doesn't wire it up. For the effect to respond, the layer also needs:

1. The render pass for the control's **Target** in its **Render Passes** array
2. A PPM that reads the control's **Channel** from that pass's User Scene Texture (UST) and modifies the effect

A control reads `0` where nothing drives it. Positive values increase the effect and negative values decrease it.

| Target | Render Pass | User Scene Texture |
| --- | --- | --- |
| **Pigment Control** | `Flair_PigmentCtrl_Pass` | `Flair_PigmentCtrl` |
| **Distortion Control** | `Flair_DistortionCtrl_Pass` | `Flair_DistortionCtrl` |
| **Edge Control** | `Flair_EdgeCtrl_Pass` | `Flair_EdgeCtrl` |
| **Abstraction Control** | `Flair_AbstractionCtrl_Pass` | `Flair_AbstractionCtrl` |

Once the control render pass has been referenced, the Flair Slab writes the control data onto the corresponding UST.

## Example: NoiseFX

[NoiseFX](/unreal/artist-guide/art-direction/noisefx/) uses the [Control Schema](#control-schema) to art-direct your surface materials. The Flair Slab defines parameters on your surface materials for each control slot, named after the slot in that schema and not after the control's **Effect** name:

- `{Control}NFX`: static switch that enables the noise, e.g. `PigmentationNFX`
- `{Control}{Attribute}NFX`: its settings, where `{Attribute}` is `Scale`, `Intensity`, `Phase`, `Shift` or `Type`, e.g. `ApplicationIntensityNFX`

## Shared controls

Layers that define a control with the same **Effect** name (ignoring case) share it, so artists see a single control. The Flair Style actor gathers the controls of all enabled layers and sorts them by `UIOrder`.

- **Same Effect name:** the first enabled layer in the stack defines the control.
- **Different names, same Target and Channel:** both controls are listed, and drive the same parameters.

Now that you know how to set up control definitions, let's render what they control with [Render Passes](/unreal/technical-artist-guide/effect-layers/render-passes/).
