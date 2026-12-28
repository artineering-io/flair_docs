---
title: Technical Artist Guide
description: The technical artist guide to authoring Flair styles with effect layers in Unreal Engine.
sidebar:
  label: Overview
---

This technical artist guide covers authoring Flair styles and is a *recommended read for anyone building their own looks* in Flair for Unreal Engine.

It builds upon the [Artist Guide](/unreal/artist-guide/), so make sure to read that first. If you're just using Flair to stylize scenes by loading presets, adjusting parameters and using the art-direction tools, the Artist Guide is all you need.

## Customize Flair for Unreal Engine

Flair styles are built from effect layers, which are fully customizable building blocks. You can mix and match them, adapt them or create your own, each with its own Post-Process Materials and the controls that artists have available during production.

**Key features:**

- Define a Flair style with Flair Effect Layers
- Create custom Flair Effect Layers
  - Render Passes
  - Post-Process Materials (PPMs)
  - Material Parameter Collections (MPCs)
  - Exposed and unexposed parameters
  - Control Definitions
- Create Flair PPMs

Artists interact with your curated style using presets, parameters and art-direction tools such as [NoiseFX](/unreal/artist-guide/art-direction/noisefx/). You decide what they can use and how it's presented to them.

## Learning Journey

### The Basics

Build a style, then see how it fits together.

1. [Mix-and-Match Effects](/unreal/technical-artist-guide/mix-and-match/) - Build a style from existing effect layers
2. [Technical Breakdown](/unreal/technical-artist-guide/breakdown/) - A technical artist's overview of Flair components

### Flair Effect Layers

For creating your own effects.

3. [Create a Flair Effect Layer](/unreal/technical-artist-guide/effect-layers/create/) - Start a new effect
4. [Flair Effect Layer Breakdown](/unreal/technical-artist-guide/effect-layers/breakdown/) - Learn all its features
5. [Effect Layer Parameters](/unreal/technical-artist-guide/effect-layers/parameters/) - Decide what artists can adjust globally
6. [Control Definitions](/unreal/technical-artist-guide/effect-layers/control-definitions/) - Set up the art-direction tools
7. [Custom Render Passes](/unreal/technical-artist-guide/effect-layers/render-passes/) - Gather extra scene data
8. [Iterative Effect Layers](/unreal/technical-artist-guide/effect-layers/iterative/) - Loop PPMs as needed
9. [Seamless Textures](/unreal/technical-artist-guide/effect-layers/seamless-textures/) - Tile textures without visible repetition

### Post-Process Materials (PPMs)

For creating your own PPMs.

10. [Create a Flair PPM](/unreal/technical-artist-guide/ppms/create/) - Set up materials for post-processing
11. [Authoring Flair PPMs](/unreal/technical-artist-guide/ppms/authoring/) - Tips and tricks to avoid common pitfalls

Once you're through the Technical Artist Guide, browse the [Effects](/unreal/effects/) that ship with Flair.
