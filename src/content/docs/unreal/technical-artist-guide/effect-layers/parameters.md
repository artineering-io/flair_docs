---
title: Effect Layer Parameters
sidebar:
  label: Parameters
  order: 3
---

Effect layer parameters drive:

- PPM dynamic instances (MIDs) created from the layer's referenced PPMs
- Surface materials through the referenced MPCs

Each parameter gets its value from a three-tier cascade, where each level overrides the one before it:

1. **Material default:** used when the effect layer doesn't define the parameter.
2. **Effect layer:** its `Default Value` overrides the material. It's also where exposed parameters start.
3. **Flair Style actor:** the artist's value overrides the effect layer (exposed parameters only).

## Creating a Parameter

Create effect layer parameters automatically with the `Fetch Parameters` button ([documented in the breakdown](/unreal/technical-artist-guide/effect-layers/breakdown/#fetch-parameters)), which reads them from the PPMs and MPCs referenced by the layer, or add array elements by hand.

We recommend fetching them, and prefixing the parameters you don't want fetched with `_`. Newly fetched parameters start **unexposed**, so turn on **Exposed** for parameters artists should control.

<figure class="aio-ui-highres">
<img src="/media/unreal/technical-artist-guide/effect-layers/parameters/add-parameter.png" alt="Adding a parameter array element" />
<figcaption>Adding a parameter array element.</figcaption>
</figure>

<figure class="aio-ui-highres">
<img src="/media/unreal/technical-artist-guide/effect-layers/parameters/empty-parameter.png" alt="An empty parameter element" />
<figcaption>An empty parameter element.</figcaption>
</figure>

A parameter is **orphaned** when none of the referenced PPMs or MPCs has its `Name`. It's highlighted in orange so that it can be easily tracked to rename or delete it. **Source Name** shows which PPMs and MPCs define each parameter, which helps when tracking one down.

Collapsed elements show each parameter's name and default value.

## Parameter Configuration

Each element of the `Parameters` array has these settings:

### Name and Variant

- **Name:** the material parameter to drive, matching its name in the PPM or MPC (convention: PascalCase).
- **Variant:** an optional suffix to control same-named parameters separately.

Parameters with the same Name share **one value**, even across effect layers. To separate them, give each layer's parameter its own Variant: `LightingBlend` with `Edge` and `Line` becomes `LightingBlendEdge` and `LightingBlendLine`. Variants won't separate PPMs within the same layer.

### Exposed vs. Unexposed

- **Exposed** (`bExposed`): Appears on each Flair Style actor. Artists tweak it per level or per shot, and can [animate it in Sequencer](/unreal/artist-guide/art-direction/sequencer/) (except textures and iteration counts).
- **Unexposed**: Hidden from artists. Its `Default Value` applies to every Flair Style actor using the layer, unless another enabled layer exposes the same parameter. Good for thresholds and iteration counts that should stay fixed.

### Type and Default Value

- **Type:** Scalar, Vector, Color, Texture, Enum, or Bool
- **Default Value:** Type-specific default value (overridden if exposed). Internal name: `DefaultValue`

**Enum-specific:**

- **Enum Asset**: User Defined Enum asset defining the available dropdown options. Internal name: `EnumAsset`
- **Default Enum Value**: Enum default value (overridden if exposed). Internal name: `DefaultEnumValue`

**Texture-specific:**

- **Seamless**: prepares the texture so it can be [made seamless](/unreal/technical-artist-guide/effect-layers/seamless-textures/). Internal name: `bSeamless`
- **Texture Picker Path** (exposed textures only): limits what artists can pick to the textures in this folder, e.g. `/Flair/Textures/Canvases`. Leave it empty to allow any texture.

**Bool-specific:**

- **Default Bool Value**: shows the value of a static switch in the material. It's read-only, so change it on the material instance. Bool parameters don't appear on the Flair Style actor. Internal name: `DefaultBoolValue`

### Appearance in the Details panel

These settings only change how artists see the parameter, and are shown when **Exposed** is on.

- **Display Name**: Optional display name for the UI. Falls back to Name + Variant if empty.
- **Tooltip:** Tooltip shown when hovering the parameter in the Details panel
- **Group:** Group name for organizing parameters in the Details panel. Falls back to the Effect Layer Name. Groups with the same name are merged across layers.
- **UI Order**: Sort order within the Details panel (lower values appear first). Groups are sorted by the minimum UI Order of their parameters. Parameters within a group are sorted by UI Order. Use gaps (e.g., 10, 20, 30) to allow future insertions without renumbering.

:::note[UI Ordering]
Flair reserves **1 to 2000** within the UI Order for your own parameters so they appear above Flair's parameters.
:::

**Vector-specific:**

- **Vector Dimension**: Number of channels shown for Vector parameters (default: Vec2)
- **Vector Labels:** Custom labels for vector channels (comma-separated, e.g., "U,V" or "R,G,B"). Falls back to X,Y,Z,W

**Texture-specific:**

- **Texture Picker**: Content path filter for the texture picker. When specified, only textures under this path are shown (e.g., "/Flair/Textures/Canvases"). When empty, the picker is unrestricted.

**Scalar-specific**:

- **Min/Max**: hard limits. To remove one, set **Min Value** above **Soft Min Value**, or **Max Value** below **Soft Max Value**.
- **SoftMin/SoftMax**: slider drag range (users can type values beyond this range)

## Shared Parameters

Layers that define a parameter with the same Name and Variant share it, so artists see a single setting that drives them all.

- **Exposed in any enabled layer:** the first of those layers sets the default value, label and range.
- **Exposed in none:** the first enabled layer's `Default Value` applies.

Now that you know how to set up effect layer parameters, let's control things further by defining the art-direction tools with [Control Definitions](/unreal/technical-artist-guide/effect-layers/control-definitions/).
