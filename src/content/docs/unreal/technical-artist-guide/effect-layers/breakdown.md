---
title: Breaking down the Flair Effect Layer
description: Every property of a Flair Effect Layer, from render passes and post-process materials to parameters and controls.
sidebar:
  label: Breakdown
  order: 2
---

Flair Effect Layers are quite powerful: they contain much more than a collection of Post-Process Materials (PPMs), namely everything to make and control an effect. Make sure to [create a Flair Effect Layer](/unreal/technical-artist-guide/effect-layers/create/) to follow along.

<figure class="aio-ui-highres">
<img src="/media/unreal/technical-artist-guide/effect-layers/breakdown/empty-layer.png" alt="An empty Flair Effect Layer" />
<figcaption>An empty Flair Effect Layer with all its properties.</figcaption>
</figure>

When opening a Flair Effect Layer asset, the details panel will show up with all relevant effect data.

## Effect name

The descriptive name of the effect layer, as shown in the UI.

## Iterative effect

Enables the iterative options, including the **Iteration Parameter Name** that passes the iteration index to your materials. Iterative effect layers contain PPMs that run in a loop, each pass reading the previous one's result (ping-pong rendering). This is an advanced concept documented in [Iterative Effect Layers](/unreal/technical-artist-guide/effect-layers/iterative/).

## Prerequisites

Everything that must be computed _before_ this effect layer runs, i.e., the render passes it needs and any other effect layers it depends on.

### Render passes

References the Blueprint subclasses of `FlairRenderPass` that should be rendered to produce or control the effect. You can define your own [Render Passes](/unreal/technical-artist-guide/effect-layers/render-passes/) to be rendered with Flair. Flair will automatically de-duplicate render passes referenced by multiple effect layers within the Flair Style.

<figure class="aio-ui-highres">
<img src="/media/unreal/technical-artist-guide/effect-layers/breakdown/render-passes.png" alt="Render pass prerequisites of an effect layer" />
<figcaption>This example effect layer needs the <code>Flair_EdgeCtrl_Thresholds_Pass</code> to art-direct the edge.</figcaption>
</figure>

### Effect Layers

References other effect layers that must be computed before this one. Use this when an effect only makes sense once another has already run e.g., a layer that reads data an earlier layer produces.

<figure class="aio-ui-highres">
<img src="/media/unreal/technical-artist-guide/effect-layers/breakdown/prerequisites.png" alt="Effect layer prerequisites" />
<figcaption>This example effect layer needs the Flair_Beauty effect layer to run as a prerequisite.</figcaption>
</figure>

When you add a layer to a Flair Style actor, Flair automatically inserts any listed prerequisite layers that aren't already above it. This works transitively: if a prerequisite has its own prerequisites, those get inserted too, all the way down.

A few things to keep in mind:

- **Only inserts, never reorders.** Flair adds missing prerequisites directly above the layer you just added; it never moves or removes layers you've already placed, so you stay in control of the final stack order.
- **Position matters.** A prerequisite already sitting _above_ the added layer counts as satisfied. If it only exists _below_ (or not at all), a fresh copy is inserted above as a later layer may need its own copy computed first.
- **Cycles are handled safely.** If two layers depend on each other (directly or through a chain), Flair skips the looping insertion and shows a warning in the viewport naming the layer involved.
- **Editor-only convenience.** Prerequisites resolve as you build styles in the editor. At runtime (PIE, packaged games) the already-resolved layer stack is used as-is.

## Post-Process Materials (PPMs)

References the PPMs that are used to generate the effect. You can add as many as needed, but pay close attention to the order of operations.

<figure class="aio-ui-highres">
<img src="/media/unreal/technical-artist-guide/effect-layers/breakdown/ppms.png" alt="Post-process materials of an effect layer" />
<figcaption>All the PPMs for the line dilation effect layer. The arrows around <code>Flair_Line_Dilation</code> mark an iterative material.</figcaption>
</figure>

PPMs are represented with different icons depending on what type of PPM materials they are.

<div class="d-flex">
<figure>
<img src="/media/unreal/technical-artist-guide/effect-layers/breakdown/ppm-icon.png" alt="PPM icon" width="128" />
<figcaption>A normal PPM material</figcaption>
</figure>
<figure>
<img src="/media/unreal/technical-artist-guide/effect-layers/ppm-iterative-icon.png" alt="Iterative PPM icon" width="128" />
<figcaption>An iterative PPM material</figcaption>
</figure>
</div>

## Material Parameter Collections (MPCs)

References the MPCs that are needed for the effect. Layer parameters that match an MPC's scalar or vector parameter names are written into that collection, which surface materials read. This links the style's parameters to surface materials, e.g., 3D noise frequency/phase for NoiseFX. A collection is shared by everything in the level, so it holds one value for all styles.

<figure class="aio-ui-highres">
<img src="/media/unreal/technical-artist-guide/effect-layers/breakdown/mpcs.png" alt="Material parameter collections of an effect layer" />
<figcaption>The <code>Flair_Line_Sketch</code> effect within the Flair add-ons uses the <code>Flair_MPC</code> collection to control the dynamic fractalized noise within surface materials that is needed to offset the sketch lines.</figcaption>
</figure>

## Fetch parameters

The `Fetch Parameters` button auto-discovers all available parameters within referenced PPMs and MPCs so that they can be defined and exposed within the Flair Style actor.

<figure class="aio-ui-highres"><img src="/media/unreal/technical-artist-guide/effect-layers/breakdown/fetch-parameters.png" alt="The Fetch Parameters button" /></figure>

This button does a lot and comes quite in handy to avoid defining each effect parameter individually. Fetching also runs automatically when you change the layer's materials or MPCs.

1. Scans all materials for scalar, vector, texture, and static switch parameters
2. Scans all MPCs for scalar and vector parameters
3. Adds new parameters as **unexposed** with defaults pulled from the source
4. **Skips** the iteration parameter and private parameters (parameter names starting with `_`)
5. **Auto-detects Enum type** when a scalar parameter has an enum control type set on the material
6. **Auto-detects Color type** for vector parameters with color/tint/hue-related names
7. Updates `SourceName` on all parameters (visible as tooltip on hover in the collapsed row)
8. Marks parameters that no material or MPC has anymore as **[orphaned]**

## Parameters

The list of managed parameters within this layer with defaults, types, metadata and exposure settings. We cover all options in [Effect Layer Parameters](/unreal/technical-artist-guide/effect-layers/parameters/).

<figure class="aio-ui-highres">
<img src="/media/unreal/technical-artist-guide/effect-layers/breakdown/parameters.png" alt="Parameters of an effect layer" />
<figcaption>The parameters managed by the <code>Flair_Line_Dilation</code> effect layer.</figcaption>
</figure>

## Control definitions

The list of definitions within this layer with its control name, target, channel and metadata to populate art-direction tools such as NoiseFX. We cover all options in [Control Definitions](/unreal/technical-artist-guide/effect-layers/control-definitions/).

<figure class="aio-ui-highres">
<img src="/media/unreal/technical-artist-guide/effect-layers/breakdown/control-definitions.png" alt="Control definitions of an effect layer" />
<figcaption>The control definitions from the <code>Flair_Line_Dilation</code> effect layer.</figcaption>
</figure>

All these properties can be defined within an effect layer to generate and fully control an effect. With this foundation, let's dive deeper into the most used property: [Effect Layer Parameters](/unreal/technical-artist-guide/effect-layers/parameters/).
