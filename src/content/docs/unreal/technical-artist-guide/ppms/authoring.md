---
title: Authoring Flair PPMs
description: "Avoid common pitfalls in Unreal Engine post-process materials: outputs, naming, Custom nodes and debugging USTs."
sidebar:
  label: Authoring
  order: 2
---

A few Unreal Engine behaviors are worth knowing before you write a PPM, as they are hard to track down when something looks wrong.

## PPM outputs

By default, PPMs render into the scene color, but you can specify your own User Scene Texture (UST) by setting it within the details panel of the material:

- **Post-Process Material → User Scene Texture:** _YourUserSceneTextureName_

To render at a lower resolution, set **Post-Process Material → User Texture Divisor** and **Post-Process Material → Resolution Relative to Input**. A value of `2` is half the resolution of that input.

### Output format

A properly configured Flair PPM renders to four channels (RGBA). However, the alpha channel is clamped to 0…1 by UE (even in PPMs).

- RGB [-inf...inf]
- A [0...1]

USTs use the same format as the scene color, which is 16-bit per channel by default on desktop. `r.SceneColorFormat 5` forces 32-bit, but is only meant for testing.

On mobile the default is 11/11/10-bit, with no negative values and no alpha, unless the style uses a control pass, which switches to 16-bit RGBA. Set `r.Mobile.SceneColorFormat 1` to get 16-bit RGBA in every style.

## Is Blendable

Turn **Post-Process Material → Is Blendable** off for materials that write to the scene color. Otherwise, an effect used by two overlapping Flair Styles only runs once. A **Flair Post-Process Material** already has it off.

## Naming conventions

- Use **PascalCase** for all parameter names (e.g., `BleedIntensity`, `EdgeWidth`, `CanvasColor`).
- Prefix private parameters with `_` to exclude them from Flair parameter management, e.g., `_InternalThreshold`.
- Parameters with the same name share one control, even across materials. To set them separately, give them distinct names (e.g., `EdgeBlurIntensity` and `FillBlurIntensity`).
- Iterative PPM instances use `_A` and `_B` suffixes, placed in the same folder as the base material. See [Iterative Effect Layers](/unreal/technical-artist-guide/effect-layers/iterative/) to learn more.

## Tips and tricks

### Node-based vs custom node

Epic Games recommends using the node graph whenever possible, as it stays compatible with all platforms and future engine versions, and lets Unreal optimize your shader. Some things need a Custom node:

- **loops:** when iterating over neighboring pixels
- **matrices:** when doing matrix operations
- **precision:** when precision matters (noise), the material node-graph optimizations can sometimes cause precision artifacts that can be avoided using custom nodes.

### UVs in Custom nodes

`SceneTextureLookup` expects scene texture UVs, not the viewport UVs that `ScreenPosition` and `TextureCoordinate` give you. Convert them first with `ViewportUVToSceneTextureUV(uv, id)`.

### _ScreenResolution_ (Visible Resolution)

The resolution you see can differ from that of Unreal's internal buffers, so use the right one.

The **ScreenResolution** node's **Visible Resolution** output even respects a camera's **Constrain Aspect Ratio**. Its HLSL equivalent is: `View.ViewSizeAndInvSize.xy`

### Visualize User Scene Textures (USTs)

You can use the `Flair_Inspector` effect layer and its material to troubleshoot USTs.

However, Unreal Engine also offers the handy but undocumented `vis` command to do so directly.

```txt
vis UST.YourUST  // Where "YourUST" is the name of your User Scene Texture.
```

By default, `vis` shows the texture as PiP (Picture in Picture). Other modes are:

- `uv0` - anchored top-left
- `uv1` - full texture stretched across the screen
- `uv2` - 1:1 with no scaling centered on screen

You can also isolate channels by using the respective channel names `r`, `g`, `b`, `a` and even use multipliers `*8` or `/2`. By default the visualizer also runs `frac()` on values so they wrap anything above 1.0. To `saturate()` instead, you can append `sat` to the command.

A proper command would then be

```txt
vis UST.Flair_ThresholdOffset uv2 sat
```

To disable the visualization, just type `vis 0`.

The only official documentation for the command is `vis help`.

### Best practices for working with custom nodes

- Use `SceneTextureFetch` instead of `SceneTextureLookup` to read a pixel, so your effect also works on mobile.

  ```hlsl
  float4 SceneTextureFetch(int SceneTextureIndex, float2 PixelOffset)
  ```

- On mobile, `SceneTextureFetch` doesn't blend between pixels at fractional offsets. For cross-platform bilinear filtering of your material's inputs, use `fl_sceneTextureFetchBilinear(SceneTextureIndex, PixelOffset)` from `/flair/include/common.ush`.
