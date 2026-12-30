---
title: Installation
description: Install Flair for Unreal Engine on Windows, macOS or Linux, with system requirements and optional plugins.
sidebar:
  order: 1
---

## Prerequisites

| Operating system | Version | VRAM | RAM |
| --- | --- | --- | --- |
| Windows | 11 | 8 GB | 16 GB |
| Linux | Rocky 9+ (RHEL 9), Unreal Engine 5.8+ | 8 GB | 16 GB |
| macOS | macOS 15+ | n/a | 24 GB |

Packaging for mobile requires **Unreal Engine 5.8 or newer**.

## Installation

1. Download Flair for Unreal Engine and any style add-ons.
2. Close your UE project.
3. Extract the Flair plugin into the project's `Plugins/` folder.
4. If you downloaded add-ons, extract them from the `FlairStyles (YYYY-MM-DD).zip` bundle into the project's `Content/` folder, so you end up with `Content/FlairStyles/<AddOn>/`.
5. Install any [optional](#optional) plugins.
6. Open your UE project to load the plugin.
7. On first launch, Flair installs **PySide6**. This happens only once and may freeze the splash screen for a moment.

### Linux

Linux support applies only to **Unreal Engine 5.8 and newer**.

The easiest way to use Unreal Engine on Linux is directly within an X11 desktop session. However, you can still run UE on a Wayland desktop session (the default on Rocky 9, Fedora and most current distributions) by starting it through X11:

```bash
SDL_VIDEODRIVER=x11 QT_QPA_PLATFORM=xcb <UE folder>/Engine/Binaries/Linux/UnrealEditor <your project>.uproject
```

- **SDL_VIDEODRIVER=x11** - Runs the editor on X11. Without it, the editor can look less sharp on scaled displays, menus can open away from the mouse, and the viewport may not respond to WASD.
- **QT_QPA_PLATFORM=xcb** - Runs Flair's windows on X11 too. Without it, Flair's windows don't stay on top of the editor.

To avoid typing this each time, add a shortcut to your `~/.bashrc`, for example:

```bash
alias ue='SDL_VIDEODRIVER=x11 QT_QPA_PLATFORM=xcb "<UE folder>/Engine/Binaries/Linux/UnrealEditor"'
```

### Optional

1. [NVIDIA DLSS](https://developer.nvidia.com/rtx/dlss#getstarted-2): improves the temporal coherence (flickering) of effects.
   1. Download the DLSS plugins.
   2. Extract and copy the following plugins into your project's `Plugins/` directory:
      1. DLSS
      2. DLSSMoviePipelineSupport
      3. StreamlineNGXCommon
2. [Odyssey](https://www.fab.com/listings/c2a71aa9-998c-4286-9d5b-df91d9cc4034?lang=en): a 2D toolset for Unreal Engine, to paint and draw on textures that complement Flair.
