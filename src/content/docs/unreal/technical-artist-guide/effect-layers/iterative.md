---
title: Iterative Effect Layers
description: Loop post-process materials in Unreal Engine with Flair's iterative effect layers and ping-pong rendering.
sidebar:
  label: Iterative Layers
  order: 6
---

Iterative effect layers let you loop Post-Process Materials as many times as an effect needs. Your materials need some extra setup for this to work.

<figure class="aio-ui-highres">
<img src="/media/unreal/technical-artist-guide/effect-layers/iterative/iterative-layer.png" alt="An iterative effect layer" />
<figcaption>A new iterative effect that has been defined.</figcaption>
</figure>

## Making a layer iterative

When you mark a Flair Effect Layer as an **Iterative Effect**, new options appear and its post-process materials gain additional properties for ping-pong rendering.

If a material needs to know which iteration it's on, give it a scalar parameter called `Iteration`, which counts up from `0`. You can change that name in **Iteration Parameter Name**.

## Iterative material settings

Once a Flair Effect Layer has been defined as iterative, the **Iterative Context** option appears under each PPM. When enabled, the PPM participates in the iteration and new options appear underneath.

<figure class="aio-ui-highres"><img src="/media/unreal/technical-artist-guide/effect-layers/iterative/iterative-context.png" alt="Iterative context options of a PPM" /></figure>

- **Iterative Context:** makes this material part of the iterative sequence
- **Final Pass:** marks the material that reads the result of the iterations and ends the sequence. Its iteration parameter holds the number of iterations that ran, which can be `0`, so guard any division by it.
- **Iterations:** number of iterations (ping-pong passes) to perform. With `0`, the material is skipped and the final pass reads your starting data unchanged.
- **Iterations Parameter Link:** sets the number of iterations from a scalar parameter, so you can change it without editing the layer. If that parameter uses a **Variant**, enter its full name (`Name` + `Variant`, e.g. `IterationsEdge`). A linked parameter **can't be keyed in Sequencer**, so it won't appear in the parameter track picker (see [Animating in Sequencer](/unreal/artist-guide/art-direction/sequencer/)).

:::note
Follow each iterative material with its own **Final Pass**, even if it only copies the result.
:::

When **Iterations** is above 1, the material's icon changes. Keep the iterations as low as possible to maximize performance.

<figure>
<img src="/media/unreal/technical-artist-guide/effect-layers/ppm-iterative-icon.png" alt="Iterative PPM icon" width="128" />
<figcaption>An iterative PPM material</figcaption>
</figure>

## Creating ping-pong instances

PPMs can't read and write the same User Scene Texture (UST), so iterations alternate between two, UST_A and UST_B. This is known as ping-pong rendering.

Each iterative material therefore needs two material instances in the **same folder** as the base material, named with these suffixes:

- `IterativeMaterialName_A` → reads from UST_B, writes to UST_A
- `IterativeMaterialName_B` → reads from UST_A, writes to UST_B

You can override which UST is read and written to in the material instance's **User Scene Texture Overrides**.

For this to work, only the material without suffix needs to be referenced, as Flair will automatically alternate between A and B on each iteration to read and write from the correct UST. The first iteration runs `_A`, so the material before the sequence must write your starting data to UST_B.

A final pass material also needs `_A` and `_B` instances, but here `_A` reads from UST_A and `_B` reads from UST_B, so it picks up the latest result. If either instance is missing, Flair skips the material and logs a warning.

For reference, see `Flair_Line_Dilation` and its final pass `Flair_Line_Dilation_End` in `/Flair/Materials/Lines`.

The last part of the Flair Effect Layer to cover is its support for [Seamless Textures](/unreal/technical-artist-guide/effect-layers/seamless-textures/).
