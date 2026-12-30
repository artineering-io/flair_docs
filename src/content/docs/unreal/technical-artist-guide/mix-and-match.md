---
title: Mix-and-Match Flair Effect Layers
description: Build a stylized line rendering look in Unreal Engine by combining ready-made Flair Effect Layers.
sidebar:
  label: Mix-and-Match Effects
  order: 1
---

A Flair Style actor holds parameters and effect layers (see [Create a Flair Style Actor](/unreal/artist-guide/flair-style/create-style-actor/) and [Breaking down the Flair Style Actor](/unreal/artist-guide/flair-style/style-actor/) in the Artist Guide). Effect layers are the building blocks of any style.

To start, load the `_base` preset, which empties the effect layers so you can add your own.

1. Select your Flair Style actor
2. In the **Details panel**, find **Flair→Effect Layers**
3. Click **+** to add an element
   <figure class="aio-ui-highres"><img src="/media/unreal/technical-artist-guide/add-layer.png" alt="Adding an effect layer to a Flair Style actor" /></figure>
4. Pick these three layers from the dropdown, in this order, adding an element for each:
   1. Flair_Beauty
   2. Flair_Line_Detection
   3. Flair_Line_Dilation

With these three layers running, Flair has added one render pass, `Flair_EdgeCtrl_Thresholds_Pass`, which renders to two User Scene Textures (USTs): `Flair_EdgeBase` and `Flair_EdgeScene`. These two USTs are then processed into `Flair_EdgeCtrl` and `Flair_ThresholdOffset` by PPMs specified in the render pass. Once the render pass operations have concluded, the layers' post-process materials run, as you can see in the _User Scene Texture Debug_ display.

<figure class="aio-ui-highres">
<img src="/media/unreal/technical-artist-guide/mix-and-match/ust-debug.png" alt="The User Scene Texture Debug display" />
<figcaption>
Notice that the PPM column does not leave empty rows for the render passes. Therefore, row 1 from the PPMs corresponds to row 3 in the USTs and so forth. Hopefully this will be fixed in future versions of Unreal Engine.
</figcaption>
</figure>

:::tip
You can toggle the User Scene Texture Debug display with the following CVAR: `r.PostProcessing.UserSceneTextureDebug`. The default value `2` shows the trace when there are errors, such as missing inputs or unused outputs.
:::

In this particular example, we have cached the beauty, computed the line detection and line dilation, but we are still not drawing the line, so the display flags `Flair_Lines` as an unused output. Let's add the last effect layer: `Flair_Line_Drawing`.

Now you should see _lines_ in the viewport and the _User Scene Texture Debug_ display should have disappeared. New parameters have also appeared to control the effects. And just like that, these four layers add lines, their parameters and their controls to any Flair style!

:::tip
You could have added `Flair_Line_Drawing` directly and Flair would have inserted all other effect layers automagically, as they have been defined as prerequisites within the layer.
:::

We could of course combine all effect layer operations into one. However, keeping them separate makes it possible to reuse them within the same style or use `Flair_Line_Dilation` with your own line detection algorithm.

Feel free to add other effect layers like `Flair_AO`, `Flair_Canvas` + `Flair_Canvas_Shading`, etc.

Keep in mind that the order of effect layers matters as effects are computed from top to bottom. You can reorder layers by dragging them on the left side (1), and the arrow on the right (2) can _Insert_, _Delete_, or _Duplicate_ an Effect Layer.

<figure class="aio-ui-highres"><img src="/media/unreal/technical-artist-guide/mix-and-match/reorder.png" alt="Reordering effect layers" /></figure>

You just created your own lines style! You can compose a style from all of the existing Flair Effect Layers, and later create your own. But first, let's see how the pieces fit together in the [Technical Breakdown](/unreal/technical-artist-guide/breakdown/).
