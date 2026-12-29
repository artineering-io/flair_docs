---
title: Control Definitions
sidebar:
  order: 4
---

Control definitions configure the art-direction controls available to [NoiseFX](/unreal/artist-guide/art-direction/noisefx/) and future tools. They are authored on Flair Effect Layers and gathered by the Flair Style actor to populate the art-direction tools.

## Creating a Control Definition

Control Definitions are created manually within a Flair Effect Layer by adding array elements.

<figure class="aio-ui-highres"><img src="/media/unreal/technical-artist-guide/effect-layers/control-definitions/add-control-definition.png" alt="Adding a control definition array element" /></figure>

Once a Control Definition has been added, its properties appear to customize the control.

<figure class="aio-ui-highres">
<img src="/media/unreal/technical-artist-guide/effect-layers/control-definitions/empty-control-definition.png" alt="An empty control definition" />
<figcaption>An empty control definition</figcaption>
</figure>

Collapsed elements show each control's Effect name, Target and Channel.

## Control Configuration

Each element of the `Control Definitions` array has these settings:

### Target and Channel

- **Target:** The control target this control affects i.e., Pigment, Distortion, Edge or Abstract
- **Channel:** R, G, or B within the control target (alpha is reserved for blending)

**Target** and **Channel** decide which material parameters a control drives, whatever its **Effect** name is. See the [Control Schema](#control-schema).

### Labels

- **Effect:** The name of the control, used by art-direction tools and to de-duplicate controls across layers
- **Description:** A short description of the control, for art-direction tools to show
- **Noise Label:** Name for the control's noise option (e.g., "Turbulence")
- **Increase/Decrease Label:** Names for the two directions of the control

### Behaviour and Order

- **Only Positive:** Marks a control that only takes positive values (vs. bidirectional)
- **UIOrder:** Sort order in art-direction tools (lower values appear first). Use gaps (e.g., 10, 20, 30) to allow future insertions without renumbering.

:::note
Flair reserves **1 to 99** within the UIOrder for your own control definitions so they appear above Flair's controls.
:::

## Control Schema

In total, there are currently 4 control targets, each with 3 control channels = **12 max control slots** per style. The targets are named by intent, so that following this schema lets art direction carry across styles:

| Target | R | G | B |
| --- | --- | --- | --- |
| **Pigment Control** | Pigmentation | Application | Density |
| **Distortion Control** | Distortion | Orientation | Shape |
| **Edge Control** | Edge | Width | Transition |
| **Abstraction Control** | Abstraction | Detail | Blending |

This schema is used by NoiseFX parameters on surface materials to assign an intention to otherwise abstract controls i.e., `{Param}{Attr}NFX`:

- `{Param}`: control parameter name (e.g., `Pigmentation`)
- `{Attr}`: NoiseFX attribute: `Scale`, `Intensity`, `Phase`, `Shift`, `Type`
- `NFX`: literal suffix

Example: `PigmentationScaleNFX`, `ApplicationIntensityNFX`, `DensityTypeNFX`

The `{Param}NFX` static switch enables/disables the noise for that control on the material.

## Shared Control Definitions

Layers that define a control with the same **Effect** name (ignoring case) share it, so artists see a single control. The Flair Style actor gathers the controls of all enabled layers and sorts them by `UIOrder`.

- **Same Effect name:** the first enabled layer in the stack defines the control.
- **Different names, same Target and Channel:** both controls are listed, and drive the same parameters.

Now that you know how to set up control definitions, let's render what they control with [Custom Render Passes](/unreal/technical-artist-guide/effect-layers/render-passes/).
