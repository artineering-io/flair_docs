---
title: Create a Flair PPM
description: Create and configure an Unreal Engine post-process material for Flair, then add it to a Flair Effect Layer.
sidebar:
  label: Create
  order: 1
---

Flair uses normal Unreal Engine materials for post-processing, so your effects run on every platform Unreal supports.

## Creating a PPM

You can create a **Flair Post-Process Material**, which comes preconfigured:

1. Right-click in the Content Browser (or click the **+ Add** button)
2. Find the **Flair** category in the menu
3. Choose **Flair Post-Process Material**

   <figure class="aio-ui-highres"><img src="/media/unreal/technical-artist-guide/ppms/create/create-menu.png" alt="Creating a Flair Post-Process Material" /></figure>

The new material is a copy of `/Flair/Materials/PPM_FlairBase`. The only setting left to configure is **Post-Process Material → User Scene Texture**: name the texture your material writes to, or leave it empty to write to the scene color.

## Configuring a material manually

To set up your own material instead, create a normal Unreal material and change these settings:

- **Material → Material Domain:** Post Process
- **Material → Advanced → Allow Negative Emissive Color:** True
- **Post-Process Material → Blendable Location:** Scene Color Before DoF
- **Post-Process Material → Is Blendable:** False
- **Post-Process Material → Output Alpha:** True
- **Post-Process Material → Disable Pre Exposure Scale:** True

## Adding it to an effect layer

Add your material to the **Post-Process Materials** array of a Flair Effect Layer.

<figure class="aio-ui-highres">
<img src="/media/unreal/technical-artist-guide/ppms/create/add-to-layer.png" alt="Adding a PPM onto a Flair Effect Layer" />
<figcaption>Adding a PPM onto a Flair Effect Layer</figcaption>
</figure>

Next, see [Authoring Flair PPMs](/unreal/technical-artist-guide/ppms/authoring/).
