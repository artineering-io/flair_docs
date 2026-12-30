---
title: "About Styles"
description: How Flair styles stylize your renders in Maya through shader pipelines and adjustable parameters.
sidebar:
  order: 0
---
<figure>
<img src="/media/maya/styles/library/header.png" alt="Styles header image" />
</figure>

Styles within Flair are created through shader pipelines that are defined either internally or using the [Flair Graph](/maya/styles/library/graph/).
These pipelines are controlled via parameters that are normally exposed as attributes in the [globals node](/maya/getting-started/globals/) of the style.

Flair comes with various shader styles out-of-the-box, conforming a style library.
Here we document and demonstrate each attribute of every Flair shader style to help you better control your stylized render.

---

## Table of contents
* Control Flair shader styles with global attributes and learn what each control does within each of the **shader styles** in this library:
  * [Graph](./graph) (styles built with the Flair Graph)
  * [Watercolor](./watercolor)
  * [Cutout](./cutout)
  * [Warp](./warp)
  * [Hatching and Stippling](./hatching)
  * [Fray](./fray)
  * [Lines](./lines)
* Load and save [**shader styles presets**](../presets).
* Transfer the styles and their stylization (art-direction), across scenes using the [**Import/Export tool**](../import-export).
