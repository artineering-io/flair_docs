---
title: Prepare Your Project for Flair
description: Set up your Unreal Engine project for Flair by adding Flair Slabs to opaque, translucent and decal materials.
sidebar:
  label: Prepare Your Project
  order: 2
---

This guide assumes you have [installed Flair for Unreal Engine](/unreal/setup/installation/) and goes through all the steps to set up your project.

## First-time setup

When using Flair for the first time (e.g., editing a Flair Style actor), you might be asked to [activate your license](/unreal/setup/activation/) and accept the **End User License Agreement (EULA)**. Once accepted, you can begin using Flair!

## Material setup

Each **Master Material** needs a **Flair Slab**: a material function that renders the data Flair requires to stylize.

### The Flair Slab

A **Flair Slab** sits in front of the _Substrate Slab_ or _Material Output_ and is in charge of rendering the right data on each pass. There are three kinds, each also available in `(Legacy)` variants for materials without Substrate:

- **Opaque** - For Opaque and Masked materials
- **Translucent** - For translucent materials
- **Decal** - For decal materials

<figure class="aio-ui-highres">
<img src="/media/unreal/artist-guide/prepare-project/flair-slab.png" alt="Flair Slab in front of the Substrate Slab" />
<figcaption>The Flair Slab will automatically know what to render depending on the current Flair render pass.</figcaption>
</figure>

### Insert Flair Slabs automatically

The first time you place a Flair Style actor in a project (e.g., by clicking the `PARAM` icon in the shelf), Flair offers to insert the Flair slabs for you. Click **Yes** and pick the folder that contains your master materials. Flair only asks once per project, but you can also do it from the right-click menus:

- **Content Browser → right-click a folder → Flair → Insert Flair Slabs** for all master materials within a folder, upon confirmation.
- **Content Browser → right-click a master material → Flair → Insert Flair Slabs**
- **Viewport or Outliner → right-click actors → Flair → Insert Flair Slabs** for the master materials of the selected actors.

Flair tries to pick the right Flair slab for each material and wires it in. It skips materials that already have one, Flair's own materials, read-only materials (e.g., `/Fab`) and materials that can't take one (e.g., post-process materials).

:::note
After the automatic insertion, the materials are left modified but unsaved. Make sure to save them to keep their edits.
:::

If a slab doesn't get inserted, see [Troubleshooting](#troubleshooting).

### Remove Flair Slabs automatically

You can remove Flair slabs automatically too by choosing `Remove Flair Slabs` through the same right-click menus that insert them. This restores your original connections. Slabs don't change the look when not using Flair, but they cost some performance, so remove them if you stop using Flair in a project.

:::tip
That's it! [Translucent](#translucent-materials) and [decal](#decal-materials) materials need a few settings of their own, and if a slab wasn't inserted, see [Troubleshooting](#troubleshooting). Otherwise, skip ahead to the [Artist Breakdown](/unreal/artist-guide/basics/breakdown/) of Flair.
:::

### Translucent materials

For Flair to stylize translucent materials, they need to render before depth of field:

- **Material → Translucency Pass:** _**Before DOF**_

If you leave it on the default _After DOF_, translucent objects draw on top of the Flair effects, for example over the canvas.

If your translucent material uses refraction (e.g. glass), also set these console variables (cvars) in your project's `Config/DefaultEngine.ini`, under `[/Script/Engine.RendererSettings]`:

```ini
r.Translucency.StandardSeparated=1
r.Mobile.Distortion.BeforeTranslucency=1
```

The first line fixes refraction on desktop, the second on mobile. Without them, you might see:

- A smaller, darker core inside the glass that changes with the glass color.
- The glass tint looking distorted along with the background behind it.

<figure class="aio-ui-highres">
<img src="/media/unreal/artist-guide/prepare-project/slab-translucent-legacy.png" alt="Translucent Flair slab on a legacy material" />
<figcaption>How a translucent Flair slab is connected in a legacy material.<br />Note that some inputs are left unconnected, but all outputs are still connected.</figcaption>
</figure>

### Decal materials

Decals can also art-direct Flair effects in Unreal Engine 5.8 and later. However, they can only **increase** art direction. Pushing an effect up under a decal works, but pushing it down has no effect.

For the **Decal** slab to work, the material needs to be configured as a decal:

- **Material → Material Domain:** _**Deferred Decal**_
- **Material → Blend Mode:** _**TranslucentGray**_

Connect your opacity to the Flair slab's **Coverage** input (**Opacity** in Legacy). With Substrate, also pass the _Substrate Slab_ output through a **Substrate Convert To Decal**.

<figure class="aio-ui-highres">
<img src="/media/unreal/artist-guide/prepare-project/slab-decal.png" alt="Decal Flair slab on a substrate decal material" />
<figcaption>How a decal Flair slab is connected in a Substrate material.</figcaption>
</figure>

<figure class="aio-ui-highres">
<img src="/media/unreal/artist-guide/prepare-project/slab-decal-legacy.png" alt="Decal Flair slab on a legacy decal material" />
<figcaption>How a decal Flair slab is connected in a legacy material.</figcaption>
</figure>

Only connect the slab's **Normal**, input and output, if your decal has a normal map. Keep in mind that a connected Normal replaces the normals of every surface the decal covers.

Remember that you can define which mesh receives decals for further control, with **Rendering → Receives Decals** in the Mesh component's Details panel.

:::tip
The `NFX` tool works on decals too: select the Decal Actor to art-direct its material.
:::

## Troubleshooting

Depending on how your master materials are set up, you might need to adjust them or [insert the slab by hand](#insert-a-flair-slab-by-hand), as the automatic insertion can fail under certain conditions. You'll need to do that if:

- The Output Log states that it failed while inserting it.
- An actor's right-click menu has no **Flair** entry.

### Insert a Flair Slab by hand

Open your Master Material and add the [Flair Slab](#the-flair-slab) that matches it in front of the _Substrate Slab_ or _Material Output_. Not all inputs need to be connected to the slab, but **all outputs of the slab need to be connected** onto the material for Flair to work properly. The only exception is the **Normal** output of decal slabs (see [Decal materials](#decal-materials)).

There are nine Flair slabs to choose from: the three kinds, separated by how Unreal Engine renders them, each with a Substrate, a `(Legacy)` and a `MatAttr (Legacy)` variant.

<figure class="aio-ui-highres">
<img src="/media/unreal/artist-guide/prepare-project/slab-options.png" alt="Flair Slab options in the Material Editor" />
<figcaption>Flair Slab options in the Material Editor.</figcaption>
</figure>

If you are not using Substrate Slabs, use the respective `(Legacy)` variants (or `MatAttr (Legacy)` to connect through a single MaterialAttributes pin), otherwise use the normal Flair slab variants.

Use the **Translucent** slab for TranslucentGreyTransmittance, Additive and other translucent materials, and also for opaque ones that use **Opacity** with a lit shading model other than Default Lit, such as Single Layer Water.

<figure class="aio-ui-highres">
<img src="/media/unreal/artist-guide/prepare-project/slab-opaque-legacy.png" alt="Opaque Flair slab on a legacy material" />
<figcaption>How an opaque Flair slab is connected in a legacy material, using the MaterialAttributes pin.</figcaption>
</figure>

:::tip
Refer to the Master Materials in `/Flair/Materials/MasterMaterials` to inspect how Flair slabs are connected.
:::

With your project prepared, it's time for the [Artist Breakdown](/unreal/artist-guide/basics/breakdown/) of Flair.
