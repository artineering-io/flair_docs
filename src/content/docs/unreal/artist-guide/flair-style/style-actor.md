---
title: Breaking down the Flair Style Actor
description: Adjust a stylized look through the parameters and effect layers of the Flair Style actor in Unreal Engine.
sidebar:
  label: Breakdown
  order: 6
---

The Flair Style actor controls the entire style it represents. It is the building that effect layers, Flair's building blocks, make up. It composites all their effects according to the set parameters. Make sure to [create a Flair Style Actor](/unreal/artist-guide/flair-style/create-style-actor/) to follow along.

<div class="icon-row large">
<figure>
<img src="/media/unreal/artist-guide/flair-shelf/param.png" alt="PARAM" />
</figure>

Click the `PARAM` shelf button to select the Flair Style actor or select it normally through the viewport/outliner.

</div>

The details panel will show two important sections under the _Flair_ category.

- Parameters
- Effect Layers

As an artist, you will mainly work with the _Parameters_. However, it is important to know that the parameters available have been exposed by the _Effect Layers_ within the style.

<figure class="aio-ui-highres">
<img src="/media/unreal/artist-guide/style-actor/flair-category.png" alt="The Flair category in the Details panel of a Flair Style actor" />
<figcaption>The Details panel of a Flair Style actor. Clicking on <code>Style</code> will open the <a href="/unreal/artist-guide/flair-style/style-presets/">style presets</a>.</figcaption>
</figure>

## Parameters

The parameters section is available in the Flair Style actor _Details_ panel. It contains all **exposed parameters** for the style organized into groups (1).

Each parameter has:

- A **name** and **tooltip** upon hovering (2)
- A **slider or input** appropriate to its type (number, color, texture) (3)
- A **reset button** that appears when the value differs from the default (4)

<figure class="aio-ui-highres"><img src="/media/unreal/artist-guide/style-actor/parameters.png" alt="Parameters of a Flair Style actor" /></figure>

Feel free to change the parameters within your style to your liking!

:::tip
Many sliders accept values beyond their range. Type the number to go further.
:::

You can also set parameters from Blueprint, with **Set Scalar Parameter**, **Set Vector Parameter** (also for colors) and **Set Texture Parameter**. Use the internal name shown in the parameter's tooltip.

Most exposed parameters can also be **animated over time** in Unreal's Sequencer. Learn more at [Animating in Sequencer](/unreal/artist-guide/art-direction/sequencer/).

### Parameter types

| Type | Control | Description |
| --- | --- | --- |
| **Scalar** | Slider + number input | Single float value (e.g., blur intensity, edge width) |
| **Vector** | Multi-channel spinboxes | 2, 3, or 4 component values with custom labels |
| **Color** | Color picker swatch | RGBA color with live viewport preview |
| **Texture** | Asset picker | Texture reference (e.g., canvas texture) |
| **Enum** | Dropdown | One option from a list |

## Effect Layers

Effect layers are the building blocks of your look. Each layer is a reusable **data asset** containing one or more post-process materials representing an effect and their parameters.

1. Select your Flair Style actor
2. In the **Details panel**, find **Flair→Effect Layers**
3. Click **+** to add an element
   <figure class="aio-ui-highres"><img src="/media/unreal/artist-guide/style-actor/add-layer.png" alt="Adding an effect layer element" /></figure>
4. Pick an existing `FlairEffectLayer` asset from the dropdown. If the layer needs other layers, Flair adds them above it automatically.
5. Use the **checkbox** to enable or disable a layer. A disabled layer's parameters are hidden.

Layers are computed **top to bottom**, so the order matters. Drag to reorder.

:::tip
Multiple Flair Style actors can reference the same effect layer, enabling reuse.
:::

For the most part, you won't need to touch the Effect Layers once they have been configured by the style authors. But you can learn more about them in the [Technical Artist Guide](/unreal/technical-artist-guide/).

Now that you know how to modify style parameters, how do we art-direct them? Let's introduce [NoiseFX](/unreal/artist-guide/art-direction/noisefx/).
