---
title: Create a Flair Style Actor
description: Add a Flair Style actor to your Unreal Engine level and choose between a bounded and an unbound stylized look.
sidebar:
  label: Create
  order: 4
---

A **Flair Style** actor is a post-process volume made for stylized rendering. It holds the style's parameters and the effect layers that compose it. Settings that don't matter to a style are hidden, so you can concentrate on the look.

## Placing a Flair Style actor

1. Click the **add** button (cube with a plus) in the toolbar
2. Search for **Flair Style**
3. Drag it into your level

<figure class="aio-ui-highres">
<img src="/media/unreal/artist-guide/create-style-actor/create-flair-style.png" alt="Searching for Flair Style in the Unreal Editor toolbar" />
<figcaption>Searching for <strong>Flair Style</strong>, ready to drag it into the level.</figcaption>
</figure>

:::tip
Clicking the `PARAM` shelf icon in a level without a Flair Style actor creates an unbound one for you.
:::

## Bounded vs. unbound volumes

A Flair Style actor you place yourself is **bounded**: its effects only apply while the camera is inside the volume. To apply the style to the entire scene, make it unbound:

- **Select the Flair Style actor → Details Panel → Post Process Volume Settings → Infinite Extent (Unbound):** _**Enabled**_

| Mode | Behavior |
| --- | --- |
| **Unbound** | Affects the entire scene. The simplest setup, recommended for most cases. |
| **Bounded** | Affects only the area inside the volume. Supports **blend radius** for smooth transitions. |

**Blend Weight** is the style's master switch. At `0`, the style is off.

With bounded volumes:

- The style activates when the camera enters the volume or its **Blend Radius**, which fades it in.
- **Don't repeat an effect layer in overlapping styles.** Where two styles overlap, both apply all of their layers. If both draw outlines, for example, you get outlines drawn twice. This includes an unbound style, which overlaps every other one.

Next, set up your style quickly with [Style Presets](/unreal/artist-guide/flair-style/style-presets/).
