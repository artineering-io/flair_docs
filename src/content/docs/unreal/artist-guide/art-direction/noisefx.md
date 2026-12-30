---
title: NoiseFX
description: Art-direct stylized effects per material in Unreal Engine with procedural noise, using Flair's NoiseFX tool.
sidebar:
  order: 7
---

The _NoiseFX_ tool simplifies the procedural control of effects on the materials of selected objects. It lives in the **Flair FX** window, opened by clicking on the `NFX` shelf icon.

<figure class="aio-ui-highres">
<img src="/media/unreal/artist-guide/noisefx/window.png" alt="The NoiseFX tool in Unreal Engine" />
<figcaption>NoiseFX of the Lines style</figcaption>
</figure>

All **material instances** containing a _Flair Slab_ (see [Material setup](/unreal/artist-guide/basics/prepare-project/#material-setup)) support NoiseFX, but the effects available within the NoiseFX tool depend on the loaded style. Plain materials are skipped, so make an instance first.

To apply NoiseFX, select objects and drag a slider for the effect you want to control. Changes affect all meshes sharing the same material instance, which is the intended behavior (e.g., "all skin materials get pigmentation noise"). They are stored in the material instances, so save those. With nothing selected, NoiseFX keeps using your **last** selection.

From top to bottom, these are the different elements of the NoiseFX tool.

## Header buttons

On top, you will find the _NoiseFX header_ and three buttons:

<div class="icon-row large">
<figure>
<img src="/media/unreal/artist-guide/noisefx/refresh.png" alt="Refresh" />
</figure>

Refresh button to reload the controls and sync the UI.

</div>

<div class="icon-row large">
<figure>
<img src="/media/unreal/artist-guide/noisefx/bake.png" alt="Bake" />
</figure>

Bake button, which turns on the `Animated` parameter in the selected objects' materials, so the noise moves with animated objects instead of "floating" in 3D space. To undo it later, turn `Animated` off in the material instance.

</div>

<div class="icon-row large">
<figure>
<img src="/media/unreal/artist-guide/noisefx/reset-all.png" alt="Reset all" />
</figure>

Reset _ALL_ button, which resets every effect listed in the window, on the selected objects' materials.

</div>

## NoiseFX widgets

Each style has different effects, therefore, the noise widgets (sections) will vary depending on the currently loaded style. Each widget handles a specific effect within the style e.g., _Lighting_, _Pigment turbulence_, _Color bleeding_.

On the left side of each widget, you will always find a generalized term for the behavior of each effect. Right next to it, there will be a sphere icon highlighting that it affects the material.

### Toggle/reset

To the right of the preview icon, you will find two buttons.

<div class="icon-row large">
<figure>
<img src="/media/unreal/artist-guide/noisefx/noisefx-reset.png" alt="Reset" />
</figure>

This button resets the NoiseFX values for that effect, so you can start over or remove its influence completely. This button is smaller than the Reset _ALL_ NoiseFX button at the top-right of the window.

</div>

<div class="icon-row large">
<figure>
<img src="/media/unreal/artist-guide/noisefx/toggle.png" alt="Toggle" />
</figure>

This button toggles the NoiseFX on/off to visualize the noise's influence on the style.

</div>

### NoiseFX type

Directly underneath the material icon, there is a combo box widget that gives the ability to change between different noise types.

- **None** - No NoiseFX is applied
- **Simple** - Default simplex noise
- **Cloud** - Fractalized noise resembling the cloud noise in Photoshop
- **Custom** - Your own noise. Define it in `/Flair/Materials/_Functions/Flair_NoiseFX_Custom`, which ships with an empty Custom expression to fill in. Updating Flair overwrites your edits, so keep a copy.

Click **Refresh** after changing your selection or style. If the selected materials use different noise types, the combo box is highlighted in red.

### Modifying noise

Select the objects you want to modify and drag one of the four sliders. They are relative: each drag adds to the current value. Dragging one switches NoiseFX on for that effect if needed.

- **Noise** - Modifies the noise amplitude for the specified effect (how strong it is). Keep in mind that noise is composed out of positive and negative values and it acts in both directions.
- **Scale** - Modifies the noise frequency for the specified effect (how big or small the noise is).
- **Phase** - Modifies the phase of the noise to get different patterns at the same scale.
- **Shift** - Shifts the noise towards positive or negative values.  
Leave **Noise** at zero to use it on its own, for more or less of an effect everywhere.

## Where settings are stored

The NoiseFX tool abstracts various material parameters and simplifies the toggling and modifying thereof in the Material Details panel.

<figure class="aio-ui-highres"><img src="/media/unreal/artist-guide/noisefx/material-details.png" alt="NoiseFX parameters in the Material Details panel" /></figure>

The parameters are found within each material when opening the `~ Flair FX` group in the Material Details.

Style authors use **Control Definitions** within each Flair Effect Layer to define which NoiseFX widgets will be available for artists to use. You can learn how to create your own definitions in the [Technical Artist Guide](/unreal/technical-artist-guide/).

Next, let's look at [Animating in Sequencer](/unreal/artist-guide/art-direction/sequencer/).
