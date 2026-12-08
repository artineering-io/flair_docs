---
title: Prepare Your Project for Flair
sidebar:
  label: Prepare Your Project
  order: 1
---

This guide assumes you have properly [installed Flair for Unreal Engine](/unreal/setup/installation/).

## First-time setup

When you first use Flair (e.g., editing a FlairStyle actor), you might be asked to [activate your license](/unreal/setup/activation/) and accept the **End User License Agreement (EULA)**. This is a one-time step and your acceptance is remembered.

## Material setup

Each **Master Material** needs a **Flair Slab**: a material function in front of the material's outputs that renders the data Flair requires.

### Insert Flair Slabs automatically

The first time you place a Flair Style in a project, Flair offers to insert the slabs for you. Click **Yes** and pick the folder with your master materials. Flair only asks once per project, and you can do it any time from the right-click menus:

- **Content Browser → right-click a folder → Flair → Insert Flair Slabs** for every master material in the folder and its subfolders, after you confirm.
- **Content Browser → right-click a master material → Flair → Insert Flair Slabs**
- **Viewport or Outliner → right-click actors → Flair → Insert Flair Slabs** for the master materials of the selected actors.

Flair tries to pick the right slab for each material and wires it in. It skips materials that already have one, Flair's own materials, and materials that can't take one, such as post-process materials. The Output Log lists what was inserted and skipped.

Fab materials (under `/Fab/`) are skipped too: Fab content can't reference Flair, so the slab couldn't be saved. To stylize them, duplicate the Fab master material into your project and point its material instances to the copy.

You might need to add the slab by hand if:

- The Output Log says _Front Material isn't driven directly by a Substrate Slab_, for example because it goes through a reroute or a blend.
- An actor's right-click menu has no **Flair** entry.

:::caution
The materials are left modified but unsaved, and the insertion can't be undone with Ctrl+Z. Save them once you're happy with the result.
:::

#### Remove Flair Slabs

You can also remove Flair slabs in the same menus where you insert them. This takes them out again and restores your original connections. Slabs don't change the look without a Flair Style, but they cost some performance, so remove them if you stop using Flair in a project.

### Add a Flair Slab by hand

Open your Master Material and add the corresponding **Flair Slab** material function in front of the _Substrate Slab_ or _Material Output_. Not all inputs need to be connected to the slab, but **all outputs of the slab need to be connected** onto the material for Flair to work properly.

<figure>
<img src="/media/unreal/artist-guide/prepare-project/flair-slab.png" alt="Flair Slab in front of the Substrate Slab" />
<figcaption>The Flair Slab will automatically know what to render depending on the current Flair render pass.</figcaption>
</figure>

There are nine Flair slabs to choose from: three kinds, separated by how Unreal Engine renders them, each with a Substrate, a `(Legacy)` and a `(Legacy MatAttr)` variant.

- **Opaque** - For opaque master materials without blending (Opaque, Masked)
- **Translucent** - For translucent master materials (TranslucentGreyTransmittance, Additive, etc), and for opaque ones that use **Opacity** with a lit shading model other than Default Lit, such as Single Layer Water.
- **Decals** - For decal materials (see [Decal materials](#decal-materials) below)

<figure class="aio-ui-highres">
<img src="/media/unreal/artist-guide/prepare-project/slab-options.png" alt="Flair Slab options in the Material Editor" />
<figcaption>Flair Slab options in the Material Editor.</figcaption>
</figure>

If you are not using Substrate Slabs, use the respective `(Legacy)` variants (or `(Legacy MatAttr)` to connect through a single MaterialAttributes pin), otherwise use the non-legacy Flair slab variants.

<figure>
<img src="/media/unreal/artist-guide/prepare-project/slab-translucent-legacy.png" alt="Translucent Flair slab on a legacy material" />
<figcaption>Connecting a translucent Flair slab onto a legacy material.<br />Note that some inputs are left unconnected, but all outputs are still connected.</figcaption>
</figure>

<figure>
<img src="/media/unreal/artist-guide/prepare-project/slab-opaque-legacy.png" alt="Opaque Flair slab on a legacy material" />
<figcaption>Connecting an opaque Flair slab onto a legacy material using the MaterialAttributes pin.</figcaption>
</figure>

:::tip
Please refer to `MM_Flair`, `MM_Flair_Card`, `MM_Flair_Translucent` and their respective _Legacy_ variants to see how the Flair Slab material functions are connected.
:::

### Translucent materials

For Flair to stylize translucent materials, they need to render before depth of field:

- **Material → Translucency Pass:** _**Before DOF**_

If you leave it on the default _After DOF_, translucent objects draw on top of the Flair effects, for example over the canvas.

If your translucent material uses refraction (e.g. glass), also add these lines to your project's `Config/DefaultEngine.ini`, under `[/Script/Engine.RendererSettings]`:

```ini
r.Translucency.StandardSeparated=1
r.Mobile.Distortion.BeforeTranslucency=1
```

The first line fixes refraction on desktop, the second on mobile. Without them, you might see:

- A smaller, darker core inside the glass that changes with the glass color.
- The glass tint looking distorted along with the background behind it.

:::tip
The desktop setting has no effect when MSAA is enabled.
:::

### Decal materials

Decals use the **`Flair Slab Decals`** node, or **`Flair Slab Decals (Legacy)`** for the Legacy material system. The quickest start is `MM_Flair_Decal` or `MM_Flair_Decal_Legacy` in `/Flair/Materials/MasterMaterials`. To set up your own decal material:

- **Material → Material Domain:** _**Deferred Decal**_
- **Material → Blend Mode:** _**TranslucentGray**_

With Substrate, connect the slab's outputs to a _Substrate Slab_, then to **Substrate Convert To Decal**. Connect your opacity to the slab's **Coverage** input and to the **Coverage** of _Substrate Convert To Decal_. With the Legacy material system, connect the slab's outputs to the material and your opacity to both the slab's **Opacity** input and the material's **Opacity**.

The slab's **Normal** pin is optional. Only connect it if your decal has a normal map.

What to expect from decals:

- Decals affect Flair effects in **Unreal Engine 5.8** and later. In 5.7 they only show in the final image.
- Decals can only **increase** art direction. Pushing an effect up under a decal works; pushing it down has no effect.
- Under a decal, effect settings that come from the material, such as edge thresholds, use the decal's values instead of the surface's.

If a thick line appears where a decal ends on a character, the decal box is projecting onto the character's body:

- **Rendering → Receives Decals:** _**off**_ on the character, or
- **Decal → Decal Size:** reduce _X_ (the projection depth) so the box stays below the body.

:::tip
The `NFX` tool works on decals too: select the Decal Actor to art-direct its material.
:::

With your project prepared, it's time to get to know the [Flair Shelf](/unreal/artist-guide/flair-shelf/).
