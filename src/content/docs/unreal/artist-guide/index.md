---
title: Artist Guide
description: "Learn to stylize Unreal Engine scenes with Flair: style presets, parameters, NoiseFX and animation in Sequencer."
sidebar:
  label: Overview
  order: 0
---

This artist guide covers all the basics and is a *recommended read for everyone* using Flair for Unreal Engine.

Technical artists who want to customize Flair by authoring effect layers, writing Post-Process Materials, setting up custom render passes or defining custom controls can dig deeper in the [Technical Artist Guide](/unreal/technical-artist-guide/).

## What is Flair for Unreal Engine?

Flair is a post-processing framework for Unreal Engine that lets you create **stylized rendering effects** directly inside the editor. It works as a layer-based system on top of UE's post-process pipeline, giving artists control over the look of their scenes without writing shaders, though you still can if needed :)

**Key features:**

- Layer-based style composition
- Art-direction
  - Style presets
  - Style parameters
  - Per-material control with NoiseFX
  - Style parameter animation in Sequencer
- Canvas texture support for paper/surface effects
- No shader authoring required for day-to-day use

Flair for Unreal Engine is in active development, but you can already use it in your projects. Its modular effect layer framework is in place, so updates will refine the look or bring new styles, new tools, a better user experience and optimizations under the hood.

## Learning journey

### The Basics

From scratch.

1. [Flair Shelf](/unreal/artist-guide/basics/flair-shelf/) - The entry point for working with Flair
2. [Prepare Your Project](/unreal/artist-guide/basics/prepare-project/) - Add support for Flair
3. [Artist Breakdown](/unreal/artist-guide/basics/breakdown/) - An artist's overview of Flair components

### Flair Style

For setting up the style and its effects.

4. [Create a Flair Style Actor](/unreal/artist-guide/flair-style/create-style-actor/) - Add some Flair
5. [Style Presets](/unreal/artist-guide/flair-style/style-presets/) - Save and load styles quickly
6. [Flair Style Actor Breakdown](/unreal/artist-guide/flair-style/style-actor/) - Learn all its features

### Art-direction Tools

For fine-grained control of effects.

7. [NoiseFX](/unreal/artist-guide/art-direction/noisefx/) - Control styles per material
8. [Animating in Sequencer](/unreal/artist-guide/art-direction/sequencer/) - Animate styles

### Best practices

To nail things down.

9. [Tips and Best Practices](/unreal/artist-guide/tips/) - Go beyond!

Once you're through the Artist Guide, it's time to go deeper and author your own effects and Flair styles with the [Technical Artist Guide](/unreal/technical-artist-guide/).
