---
title: Style Presets
description: Load, save and share Flair style presets in Unreal Engine to switch the stylized look of your scene in one click.
sidebar:
  order: 5
---

Style presets are predefined Flair Style parameters and effect layers that you can load or save at any time. Loading and saving act on the same Flair Style actor that the `PARAM` [shelf button](/unreal/artist-guide/basics/flair-shelf/) selects, and one is created if your level has none.

<figure class="video-embed">
<iframe src="https://www.youtube.com/embed/SKA45fPAtug" title="Style presets in Flair for Unreal Engine" allowfullscreen loading="lazy"></iframe>
<figcaption>The Style presets work similarly to how they work within Flair for Maya.</figcaption>
</figure>

## Opening the Preset Browser

<div class="icon-row large">
<figure>
<img src="/media/unreal/artist-guide/flair-shelf/style.png" alt="STYLE" />
</figure>

Click the `STYLE` button in the Flair shelf, or in the Flair section of the Flair Style details panel.

</div>

This opens a similar window to the one you find in Flair for Maya, though the presets available and loading options do differ.

<figure class="aio-ui-highres"><img src="/media/unreal/artist-guide/style-presets/window.png" alt="The style presets window" />
<figcaption>The style presets tool</figcaption></figure>

## Loading a preset

1. Browse or filter the preset list
2. Choose your **load options**:
   - **Load layers:** replace all effect layers
   - **Load parameters:** load the exposed scalar, vector, and color parameters
   - **Load textures:** load the exposed texture parameters
   - **Pick parameters:** load only selected parameters (coming soon)
3. Select your desired preset
4. Click **Load**, or double-click the preset

Unexposed parameters keep the value set by their effect layer. Flair names any it skipped in the Output Log.

## Saving a preset

1. Set up your desired look
2. Within the Preset Browser, type a name in the **Save** field
3. Press **Enter** or click **Save**

This saves all effect layers and style parameters, and renders a thumbnail, so you can load them later.

## Preset locations

Presets are read from these folders. If two presets share a name, the one higher in this table wins.

| Location | Path | Purpose |
| --- | --- | --- |
| **Shared** | `$FLAIR_PRESETS_PATH/Styles/` | Optional. Set the `FLAIR_PRESETS_PATH` environment variable to a folder, such as a studio network share |
| **Project** | `<Project>/Content/FlairStyles/Custom/Presets/Styles/` | Your presets, kept with the project in version control |
| **Add-ons** | `<Project>/Content/FlairStyles/<AddOn>/Presets/Styles/` | Presets that come with add-ons |
| **Flair** | `<Plugin>/Presets/Styles/` | Presets shipped with Flair |

New presets are saved to the **Shared** folder if you set one, otherwise to **Project**.

## Modifying presets

Saving under an existing name replaces that preset without asking. Flair and add-on presets stay untouched: your copy is listed instead.

When you right-click a preset, a context menu appears with these options:

- Edit preset - Opens the default text editor to edit the preset `.json` content.
- Rename preset - Opens a rename dialog to rename the preset.
- Open folder - Opens the folder containing the preset.

<figure class="aio-ui-highres"><img src="/media/unreal/artist-guide/style-presets/context-menu.png" alt="The preset context menu" /></figure>

At the bottom-right of the preset window you will find two additional buttons:

- `Refresh` - Refreshes the presets, reflecting any new changes.
- `Delete` - Deletes the selected preset's files after you confirm, wherever they are stored. This can't be undone.

Now that we know how to quickly load styles, it's time to start [Breaking down the Flair Style Actor](/unreal/artist-guide/flair-style/style-actor/).
