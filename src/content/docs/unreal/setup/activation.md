---
title: Activation
description: Activate and manage your Flair license in Unreal Engine, including studio seats, offline use and render farms.
sidebar:
  order: 2
---

## License selection

The first time Flair renders without a license, you may be prompted with the activation picker.

<figure class="aio-ui-highres aio-window">
<img src="/media/unreal/setup/activation/activation_key.png" alt="Activation picker" />
<figcaption>Choose how you wish to activate your license.</figcaption>
</figure>

- **With a license key** - Lets you enter the [activation key](#with-a-license-key) of your license.
- **Through a license server** - Lets you connect to a [floating license server](#through-a-license-server) within your local network (coming soon to Unreal Engine).
- **Free version** - Activates the [free version](#free-version) of Flair, which is watermarked.

You can open the picker again at any time from the [License Manager](#license-manager), by clicking on `Activate a license...`.


### With a license key
You activate your Flair license key by choosing `With a license key`, entering the **activation key** and clicking on `Activate`.

The activation key is sent to you via email shortly after [making your purchase](https://artineering.io/software/flair#pricing), unless you purchased via Fab which comes pre-activated. Activating a key needs an internet connection, as the key is checked with our license server before it is saved.

If the key is valid, you will be prompted with the [**End-User-License Agreement (EULA)**](#end-user-license-agreements-eulas), which must be accepted to use Flair. This happens only when you enter a key.

Where the key is saved depends on the license:

- **Studio** and **Community** - Saved in the user folder and work in every project and Unreal Engine version:
  - Windows: `%LOCALAPPDATA%\Artineering\Flair\flair.lic`
  - macOS: `~/Library/Application Support/Artineering/Flair/flair.lic`
  - Linux: `~/.config/Artineering/Flair/flair.lic`

  :::tip
  You can also set the `FLAIR_LICENSE_KEY` environment variable instead (e.g., in a rez package or a launcher script). It overrides a key entered in Flair, and nothing is saved on disk. See also [Render farms and build machines](#render-farms-and-build-machines).
  :::

- **Game Project** - Keys belong to the project and are saved in the project's `Config/DefaultGame.ini`.

  :::caution
  If `DefaultGame.ini` is read-only (e.g., not checked out in Perforce), the activation will fail. Check the file out and activate the key again.
  :::

#### Studio seats
A **Studio** license has a number of **seats**, and each computer running Flair uses one. A seat is only taken the first time Flair is in use, not when the editor starts, so having the plugin enabled in a project doesn't use a seat.

Seats move between artists on their own: a seat is freed **as soon as Flair closes** on a computer, or right away by [releasing the computer](#license-manager). If a computer crashes or loses its connection, its seat also frees itself after 30 minutes.

A seat belongs to the computer, so several Unreal Engine instances on one computer share a single seat. Closing one frees it, and the others take it back within 15 minutes if a seat is still available.

If every seat is in use, the list of computers on the license opens, so you can release one that is no longer needed. Once you release one, this computer takes the freed seat right away.

#### Game project licenses
A **Game Project** license is bound to the project it was bought for. It keeps working if you rename or move the project, but a key copied into another project won't be valid there.

Cooked games are stamped with the license when they are cooked, so a game you already shipped never checks for a license. If your license includes the _Made with Flair_ splash, the cook reminds you to show the Flair logo at startup (e.g., in `Project Settings > Movies > Startup Movies`).

### Through a license server
Floating licenses served from a **license server within your local network** (Relay) are coming soon to Unreal Engine. They will let studios without internet access use Flair, as they already can in [Flair for Maya](/maya/setup/activation/#floating-licenses).

Until then, the option is shown but disabled in the activation picker. [**Get in touch**](https://artineering.io/contact) if your studio needs it ASAP.

### Free version
You activate the free version of Flair by choosing `Free version` and clicking on `Activate`.

This shows the [**End-User License Agreement (EULA)**](#end-user-license-agreements-eulas), which must be accepted to use Flair. The free version has every feature of Flair, but the viewport, renders and cooked games are watermarked.

Once you've accepted it, Flair won't ask you again. To activate a license later, open the [License Manager](#license-manager).

## License Manager
The **License Manager** lists the Flair licenses on your computer and their status. Open it from the level editor menu `Tools > Flair > Flair License Manager`.

<figure class="aio-ui-highres aio-window">
<img src="/media/unreal/setup/activation/license_manager_full.png" alt="The Flair License Manager containing all installed licenses" />
<figcaption>The Flair licenses installed on the computer.</figcaption>
</figure>

Depending on what licenses have been installed, you can do different things with them.

- `Computers...` - Opens the [License Computers](#license-computers) window.
- `Remove` - Completely removes the license from this computer.
- `Activate a license...` - Opens the [activation picker](#license-selection).

### License Computers
The **License Computers** window lists how many seats are in use and every computer using the license.

<figure class="aio-ui-highres aio-window">
<img src="/media/unreal/setup/activation/license_computers.png" alt="The License Computers window" />
<figcaption>List of computers currently using the license.</figcaption>
</figure>

- `Release` - Releases the specified license, freeing a slot for a new computer (does not remove the license). A computer waiting for a seat takes it right away.
- `Release all` - Releases the license from all computers. Computers using Flair will automatically claim their license back, provided seats are available.
- `Refresh` - Refreshes the list of computers using a license seat.

### Moving Community licenses
A **Community** license is active on **only one computer at a time**. To move it to another computer, **remove it first** and then enter the key on the new computer:

1. Open the [License Manager](#license-manager) on the old computer.
2. Click `Remove` next to the license.
3. Activate the key on the new computer.

If you no longer have access to the old computer, enter the key on the new one. When the list of computers opens because there are no more available seats, `Release` the old one so the new computer takes the seat right away.

**Studio** licenses don't need to be moved as seats move between computers on their own. To stop a computer from using a Studio license, click `Remove` in its License Manager, which also frees its seat.

## Working offline
Flair never stops working without internet. At worst, it shows the watermark until you are back online:

- **Individual** and **Free** - Never need the internet.
- **Community** and **Game Project** licenses - Keep working offline for **up to 7 days** after they last checked online. Using Flair while online renews the 7 days.
- **Studio** licenses - Only work online, since a computer working offline would keep a seat that may already be in use by someone else. If the connection drops, Flair keeps working for **at least 30 minutes** and then shows the watermark. If you start Unreal Engine offline, the watermark shows right away.

Whenever the license server can't be reached, Flair tries again every 15 minutes, and the watermark disappears on its own once you are back online.

:::note
A license key always needs an internet connection the first time it is activated on a computer.
:::

## Render farms and build machines
Render nodes and build machines often run without anyone logged in to activate a key, so Flair can take its license from the environment instead:

- **Cooks** - Use the project's **Game Project** key from `DefaultGame.ini`, so build machines need nothing else.
- **Remote and farm renders** (Movie Render Queue) - Need a **Studio** license. Set the `FLAIR_LICENSE_KEY` environment variable to the Studio key on each render node. Nothing is saved on disk, and each render node uses a seat while it renders and frees it when Unreal Engine closes.

Cooks and remote renders check their license online before they start, so a license is never missed halfway through. A build machine that has no internet access, and hasn't checked its Game Project license online within the last 7 days, cooks with the watermark. Render nodes always need internet access for a Studio license.

Unattended runs (e.g., CI and automated tests) never open the activation picker or any other dialog.

## Behind a proxy
Flair checks licenses with our license server at **api.keygen.sh on port 443**. If your network is behind a firewall, add a whitelist rule for it.

- **Windows** and **macOS** - Use the system's network settings, so proxies and certificates set up by your IT department work as they do in your browser.
- **Linux** - Uses **libcurl** for license checks, so behind a proxy, set the usual `https_proxy` environment variable before starting Unreal Engine.

## End-user license agreements (EULAs)
The End-User-License-Agreements are the terms by which you can use Flair. These are normal in any type of software and serve as a legal contract to protect the developers of an application.

The EULA is shown whenever you enter a license key in Flair, because entering a key means choosing that license. Read it and click **I Agree** to continue.

Setting a key yourself outside of Flair counts as the same choice, so the EULA isn't shown again. This applies when you:
- Add the key to a project's `Config/DefaultGame.ini` (**Game Project**), which every team member and build machine on that project then uses.
- Set the `FLAIR_LICENSE_KEY` environment variable (e.g., on render nodes).

By doing so, you agree to the EULA of that license. Make sure whoever is accountable for the license in your team or studio has read it.

The EULAs for each license can be found below:
- [Flair Studio EULA](https://artineering.io/legal/flair-studio-eula)
- Flair Individual EULA (coming soon)
- Flair Game EULA (coming soon)
- [Flair Community EULA](https://artineering.io/legal/flair-community-eula)
- [Flair Free EULA](https://artineering.io/legal/flair-free-eula)

If you click on **Cancel** instead, the license is released from your computer and the activation picker opens again.

---

## FAQ
<details>

<summary>I have not received my activation key</summary>

The email is most likely in your spam folder. Please double-check the spam folder of the email you entered at checkout.  
If the license still has not arrived within an hour, [contact us](https://artineering.io/contact) to help you get started.

</details>

<details>

<summary>The watermark is still there after activating my license</summary>

Check that your license covers what you are doing ([see our licenses](https://artineering.io/software/flair#pricing)): an **Individual** license doesn't cover remote renders, and only a **Game Project** license covers cooked games. Open the [License Manager](#license-manager) to see whether your license is valid; hovering over its status shows why it isn't.

</details>

<details>

<summary>Every seat of my license is in use</summary>

A computer may have crashed or lost its connection less than 30 minutes ago, or a computer kept its seat. Click `Computers...` in the [License Manager](#license-manager) and release a computer that is no longer using Flair.

</details>
