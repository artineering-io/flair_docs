---
title: Create a Flair Effect Layer
description: Create your own Flair Effect Layer, the reusable data asset behind every stylized effect in Flair for Unreal Engine.
sidebar:
  label: Create
  order: 1
---

Flair Effect Layers are the building blocks of a Flair style, and are stored as data assets. As such, they are reusable assets that only contain the data defining the effect layer, which is interpreted by every Flair Style actor referencing it.

Flair contains its base effect layers in `/Flair/Effects` and add-ons bring their own in `/Game/FlairStyles/<AddOn>/Effects`.

You can create effect layers anywhere in your project. However, we generally recommend keeping them in `/Game/FlairStyles/Custom/Effects`, where they are clearly organized and updates won't overwrite them.

The Flair Effect Layer is created directly from the **Content Browser** via the dedicated **Flair** submenu:

1. Right-click in the Content Browser (or click the **+ Add** button)
2. Find the **Flair** category in the menu
3. Choose **Flair Effect Layer** and name the asset
   <figure class="aio-ui-highres"><img src="/media/unreal/technical-artist-guide/effect-layers/create/create-menu.png" alt="The Flair submenu of the Content Browser" /></figure>

This creates a new Flair Effect Layer asset in the folder, ready to hold everything a post-processing effect needs.

Once saved, the Flair Effect Layer can be added to any Flair Style actor.

<figure class="aio-ui-highres">
<img src="/media/unreal/technical-artist-guide/add-layer.png" alt="Adding an effect layer to an empty Flair Style" />
<figcaption>Adding an effect layer to an empty Flair Style.</figcaption>
</figure>

To configure the newly created data asset, let's begin [Breaking down the Flair Effect Layer](/unreal/technical-artist-guide/effect-layers/breakdown/).
