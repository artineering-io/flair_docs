---
title: Render Passes
description: Capture extra scene data in Unreal Engine with Flair render passes, and create custom passes for your own effects.
sidebar:
  label: Render Passes
  order: 5
---

Render passes capture extra scene data beyond the default Unreal render. Each is a Blueprint subclass of `FlairRenderPass`, and the Flair Style actor spawns and manages the ones its effect layers reference.

Flair comes with these passes:

| Index | Pass | Variant with Base Color | Used for |
|---|---|---|---|
| 2 | `Flair_PigmentCtrl_Pass` | | [Art-direction controls](/unreal/technical-artist-guide/effect-layers/control-definitions/) |
| 3 | `Flair_DistortionCtrl_Pass` | `Flair_DistortionCtrl_FeatureNoise_Pass` | Art-direction controls, plus Feature Noise |
| 4 | `Flair_EdgeCtrl_Pass` | `Flair_EdgeCtrl_Thresholds_Pass` | Art-direction controls, plus edge thresholds |
| 5 | `Flair_AbstractionCtrl_Pass` | | Art-direction controls |
| 6 | `Flair_Custom1_Pass` | | [Your own data](#ready-made-custom-passes) |
| 7 | `Flair_Custom2_Pass` | | Your own data |

A [variant](#pass-variants) shares its pass's index and also writes the Base Color texture, so reference it only when an effect reads that data.

## Referencing a pass

To reference a render pass, open the Flair Effect Layer that requires it, go to the **Render Passes** array and add an element to it.

<figure class="aio-ui-highres"><img src="/media/unreal/technical-artist-guide/effect-layers/render-passes/add-element.png" alt="Adding a render pass element to an effect layer" /></figure>

Once you add an element, select your control or custom render pass.

<figure class="aio-ui-highres"><img src="/media/unreal/technical-artist-guide/effect-layers/render-passes/select-pass.png" alt="Selecting a render pass" /></figure>

Once referenced, the Flair Style actor will manage the render passes:

- **Auto-spawned** when the effect layer is enabled → no manual placement needed
  - Spawned passes are **transient** and not saved with the level
  - Spawned passes are **attached** to the Flair Style actor, listed in the Outliner for inspection
- **Merged by Render Pass index** → one capture is spawned per index, whether that is the same pass referenced by two layers or two variants of the same pass
- **Paused when not needed:** passes pause when the Flair Style actor is disabled, hidden in the editor (itself, its layer or its level), set to a **Blend Weight** of 0, or bounded with the camera outside it.

## Ready-made custom passes

Flair includes two custom passes that are already set up: reference `Flair_Custom1_Pass` or `Flair_Custom2_Pass` in your Flair Effect Layer.

The _Flair_CustomRenderPass_ material functions in `/Flair/Materials/_Functions` define what every material with a Flair Slab renders into them. Both render black by default and only take positive values (an Unreal limitation).

<figure class="aio-ui-highres"><img src="/media/unreal/technical-artist-guide/effect-layers/render-passes/custom-pass-functions.png" alt="The Flair_CustomRenderPass material functions" /></figure>

These functions render to User Scene Textures (UST) called _Flair_CustomPass1_ and _Flair_CustomPass2_ respectively. These can in turn be read directly by your own PPMs.

To give a custom pass its own [post-process materials](#pass-post-processing), duplicate `Flair_Custom1_Pass` from `/Flair/RenderPasses` into your project and add the PPMs to this new copy. The copy keeps index 6, so it still renders what `Flair_CustomRenderPass1` defines, and you don't need to modify `Flair_RenderPasses`.

### Defining their output

Use your own copy of these functions instead of editing Flair's, as updating Flair overwrites any changes to its content.

1. Duplicate `Flair_CustomRenderPass1` from `/Flair/Materials/_Functions` into `/Game/FlairStyles/Custom/Materials`, where updates won't overwrite it
2. Close the editor and add these lines to your project's `Config/DefaultEngine.ini`. If the file already has a `[CoreRedirects]` section, add only the second line to it.

   ```ini
   [CoreRedirects]
   +PackageRedirects=(OldName="/Flair/Materials/_Functions/Flair_CustomRenderPass1",NewName="/Game/FlairStyles/Custom/Materials/Flair_CustomRenderPass1")
   ```

3. Open the project and edit your copy. All materials with a Flair Slab now use it, in the editor and in packaged games.

For the second pass, repeat with `Flair_CustomRenderPass2`. To go back to Flair's version, remove the line and restart the editor.

:::caution[Performance]
Materials compute these functions in every pass, including the main render, so [keep them light](#keeping-passes-light).
:::

If something goes wrong:

- **Materials fail to compile with "Missing Material Function":** `NewName` doesn't match the path of your copy. Update it if you move or rename the function.
- **Opening Flair's function shows your copy:** this is expected while the redirect is active.

## Creating a pass

Create your own pass when the two ready-made ones aren't enough.

1. Create a **Blueprint subclass** of `FlairRenderPass`
2. Configure the FlairRenderPass Blueprint with:
   - **Flair → Render Pass:** the index that materials use to tell passes apart. Use **8 to 15**: 1 is reserved, 2–5 are the control passes and 6–7 the custom passes.
   - **Pass Info → UST Base Color / UST Normal / UST Scene Color:** which User Scene Texture each output writes to. Only fill in the ones that will be read and leave the rest empty (UST Normal is currently unused in Flair).
   - Scene Capture → `Primitive Render Mode` → `Render Scene Primitives` or `Use ShowOnly List` depending on your needs
3. Reference the Blueprint class in the effect layer's **Render Passes** array as [explained above](#referencing-a-pass).

:::danger[Destructive]
You will be modifying nodes that are part of the Flair plugin, so updating Flair will overwrite your changes. Keep a note of the inputs you add and what they connect to, and add them again after an update.
:::

Next, tell your surface materials what to render in the new pass. This can be done by modifying the main `Flair_RenderPasses` material function found in `/Flair/Materials/_Functions`.

A Flair pass can write two sets of data at once (MRT, multiple render targets), so `Flair_RenderPasses` has **two** _Flair Switch_ nodes that use the same indices:

| Switch writes to | Bit-depth | Used for | Example |
|---|---|---|---|
| **UST Scene Color** | 16-bit [0...inf] | The pass's main data | Distortion and Edge controls |
| **UST Base Color** | 8-bit [0...1] | Related extra data | Feature Noise (Distortion), Thresholds (Edge) |

Open it, find the _Flair Switch_ node for the texture your pass writes and add an input: its **Index** must match your pass's **Render Pass** number, so pass 8 is `Index [8]`. Every input must be connected.

<div class="d-flex center">
<figure class="aio-ui-highres">
<img src="/media/unreal/technical-artist-guide/effect-layers/render-passes/flair-switch-add.png" alt="Adding a new pass to the Flair_Switch node" />
<figcaption>Adding a new pass to the Flair_Switch node</figcaption>
</figure>
<figure class="aio-ui-highres">
<img src="/media/unreal/technical-artist-guide/effect-layers/render-passes/flair-switch.png" alt="The Flair_Switch node within Flair_RenderPasses" />
<figcaption>The Flair Switch node requires a connection to the new input</figcaption>
</figure>
</div>

Connect what your pass should render to the new input, keeping within the range in the table above.

## Keeping passes light

Every input of both _Flair Switch_ nodes is computed in every view, including the main render: material Switch and If nodes calculate all their inputs and only pick one at the end. This applies to your own inputs and to the ready-made custom passes. If a pass needs expensive work, put it in a _Custom_ node that returns early outside that pass. Use 6 for `Flair_Custom1_Pass`, 7 for `Flair_Custom2_Pass`, or your own pass's index:

```hlsl
// Only compute this in Flair_Custom1_Pass (index 6)
[branch] if ((View.PostVolumeUserFlags % 16) != 6) {
    return 0.0;
}
// expensive work here
```

## Pass post-processing

A render pass can also carry its own post-process materials. Any material listed in the render pass Blueprint's **Post Process Materials** array is automatically inserted at the **front** of the Flair Style actor's post-process stack, before every effect layer material.

This is useful for _composite_ or _decode_ passes: a material that reads the data your pass rendered into its User Scene Texture and resolves it before the effect layers consume it.

To use it:

1. Open your `FlairRenderPass` Blueprint class. Values set on a pass placed in a level are ignored.
2. Find **Flair → Post Process Materials** and add your composite/decode material(s).
3. Reference the pass in an effect layer's **Render Passes** array as usual.

## Pass variants

A render pass can write up to three User Scene Textures, but most effect layers only read one of them. If a texture is written and never read, Unreal shows a yellow _Unused Output_ warning and turns the post-process debug overlay on.

To avoid this, create a **variant** of your pass that only writes the textures that are needed.

1. Right-click your render pass Blueprint → **Duplicate**, so the variant starts with the same **Render Pass** index and settings
2. Open the copy and clear the **Pass Info** UST names that are not needed
3. Remove any **Post Process Materials** that read the textures you cleared
4. Reference the variant in the effect layers that only need those outputs

Passes sharing a Render Pass index are merged into a single capture that writes whichever textures the referenced variants ask for. Referencing only the lean variant renders one texture, referencing both renders both, always from one capture.

:::caution
Variants sharing an index can only differ in their UST names and Post Process Materials. If you need different Scene Capture settings, such as a ShowOnly list or a different `Primitive Render Mode`, use a different Render Pass index instead.
:::

## Debugging passes

Set `r.PostProcessing.UserSceneTextureDebug 1` to always show the overlay, and set it back to `2` once you are done.

- Yellow **Unused Output**: a pass writes a texture that nothing reads. Clear its name in **Pass Info**, or use a [variant](#pass-variants) without it.
- Red **Missing Input**: a material reads a texture that nothing writes. Check that the effect layer references a pass that writes it, and that the texture names match.

Now that you know how to create your own render passes, let's learn how to do [Iterative Effect Layers](/unreal/technical-artist-guide/effect-layers/iterative/)!
