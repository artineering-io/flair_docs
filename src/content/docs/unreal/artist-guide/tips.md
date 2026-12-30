---
title: Tips and Best Practices
description: "Tips for working with Flair in Unreal Engine: finding a starting preset, versioning presets and saving materials."
sidebar:
  order: 9
---

A few habits we recommend:

- Use [style presets](/unreal/artist-guide/flair-style/style-presets/) to quickly switch between looks and find a good starting point
- Experiment with the Flair Style parameters and save presets of interesting results
- Presets you save are `.json` files with a thumbnail, kept in your project's `Content` folder, so commit them to version control. If you set `FLAIR_PRESETS_PATH`, they're saved to that folder instead (see [Preset Locations](/unreal/artist-guide/flair-style/style-presets/#preset-locations))
- Save your material instances after using NoiseFX, since that's where its settings are stored
- If a style does not have the effect you want, then it's time to learn the [Technical Artist Guide](/unreal/technical-artist-guide/) so that you can fully customize Flair for Unreal Engine!
