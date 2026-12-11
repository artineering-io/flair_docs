---
title: Technical Artist Guide
description: The technical artist guide to authoring Flair styles with effect layers in Unreal Engine.
sidebar:
  label: Overview
---

This technical artist guide covers authoring Flair styles and is a *recommended read for anyone* building their own looks in Flair for Unreal Engine.

It builds upon the [Artist Guide](/unreal/artist-guide/), so review that first. If you're just using Flair to stylize scenes (loading presets, adjusting parameters, NoiseFX), the Artist Guide is all you need.

## What can you author with Flair?

Flair styles are built from effect layers. You can mix and match them, write your own Post-Process Materials and define the controls that artists have available during production.

**Key features:**

- Define a Flair style with Flair Effect Layers
- Create Flair Effect Layers
  - Render passes
  - Post-Process Materials (PPMs)
  - Material Parameter Collections (MPCs)
  - Exposed and unexposed parameters
  - Control definitions
- Create Flair PPMs

Artists interact with your curated result using style presets, style parameters and art-direction tools such as NoiseFX. You decide what they can touch and how it's presented to them!

## Learning Journey

### The Basics

How a style fits together.

1. [Breakdown](/unreal/technical-artist-guide/breakdown/) - A technical artist's overview of Flair components
2. [Mix-and-Match](/unreal/technical-artist-guide/mix-and-match/) - Build a style from existing effect layers

### Flair Effect Layers

For creating your own effects.

3. [Create a Flair Effect Layer](/unreal/technical-artist-guide/effect-layers/create/) - Start a new effect
4. [Flair Effect Layer Breakdown](/unreal/technical-artist-guide/effect-layers/breakdown/) - Learn all its features
5. [Effect Layer Parameters](/unreal/technical-artist-guide/effect-layers/parameters/) - Decide what artists can adjust
6. [Control Definitions](/unreal/technical-artist-guide/effect-layers/control-definitions/) - Set up the NoiseFX controls
7. [Custom Render Passes](/unreal/technical-artist-guide/effect-layers/render-passes/) - Gather extra scene data
8. [Iterative Effect Layers](/unreal/technical-artist-guide/effect-layers/iterative/) - Loop materials as needed
9. [Seamless Textures](/unreal/technical-artist-guide/effect-layers/seamless-textures/) - Tile textures without visible repetition

### Post-Process Materials

For writing the effects themselves.

10. [Create a Flair PPM](/unreal/technical-artist-guide/ppms/create/) - Set up a material for post-processing
11. [Authoring Flair PPMs](/unreal/technical-artist-guide/ppms/authoring/) - Avoid common pitfalls

Now that you've reached the end of the Technical Artist Guide, browse the [Effects](/unreal/effects/) that ship with Flair.
