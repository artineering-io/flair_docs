---
title: Seamless Textures
description: Make height textures such as canvas and paper tile without visible repetition in Flair for Unreal Engine.
sidebar:
  order: 7
---

Texture parameters in a Flair Effect Layer can be made seamless, so they cover the screen without visible tiling. Flair uses this for its canvases. The texture is read as a **height map** from its red channel, so it isn't meant for color textures.

Both the Flair Effect Layer and the PPMs that read the texture need some setup.

## Making a texture seamless

Fetch or create a texture parameter and enable `Seamless`.

<figure class="aio-ui-highres"><img src="/media/unreal/technical-artist-guide/effect-layers/seamless-textures/seamless-parameter.png" alt="A seamless texture parameter" /></figure>

Set the parameter's **Texture Picker Path** to the folder with your source textures, so artists don't see the processed ones.

Flair then preprocesses the texture into a gaussianized version (its values reshaped into a bell curve, so patches blend without losing contrast) and a look-up table (LUT) that reverses it. Both are stored in `/Flair/Cache/Canvases`:

- `<SourceName>_Processed` — gaussianized slopes (red, green) and height (blue)
- `<SourceName>_InvLUT` — inverse LUT

Flair only creates these when they don't exist yet. If you change the source texture, delete both so they're created again. Give each source texture a unique name, as textures with the same name share these files.

## Reading it in your material

Your material needs to read the processed textures instead of the original. Add texture parameters named `_<Name>_Processed` and `_<Name>_InvLUT`, where `<Name>` is your texture parameter's name, and Flair fills them in.

For an example, see these two materials in `/Flair/Materials/Canvas`:

- `Flair_Canvas_Synthesis` makes the seamless texture from `_CanvasTexture_Processed`. Its unconnected **Canvas Texture** node is only there so the parameter can be fetched into the layer.
- `Flair_Canvas_Restore` uses `_CanvasTexture_InvLUT` to turn the result back into the original range of values.

Next, [create a Flair PPM](/unreal/technical-artist-guide/ppms/create/). This guide doesn't teach the Unreal material editor, only what you need to work with Flair.
