# DCC Achievement AI Favor Auto-Award (`dcc-ai-favor-hook`)

A Foundry VTT v14 module for the **Dungeon Crawler Carl** (`dungeon-crawler-carl` v2.0.0+) system that automatically awards **AI Favor** to Crawlers when an Achievement granting AI Favor is added to their sheet.

## Features

* Automatic `system.aiFavor` updates when an `achievement` item is added to a `pc` (Crawler) actor
* Chat log announcement showing the previous and updated AI Favor totals
* Multiple ways to specify the bonus

## Requirements

* Foundry VTT v14+
* `dungeon-crawler-carl` system v2.0.0+

## Installation

### Manifest URL (Recommended)
1. In Foundry VTT, open **Add-on Modules** → **Install Module**.
2. Paste:
   ```text
   [https://github.com/schlosrat/DCC-AI-Favor-Hook/releases/latest/download/module.json](https://github.com/schlosrat/DCC-AI-Favor-Hook/releases/latest/download/module.json)
3. Click Install, then enable DCC Achievement AI Favor Auto-Award in your world's Manage Modules settings.

### Manual Installation
Extract dcc-ai-favor-hook.zip from the latest release into <FoundryData>/Data/modules/dcc-ai-favor-hook/ so module.json sits directly inside that folder, then restart/reload Foundry and enable the module.

## Use

To use this module, enable it for your **Dungeon Crawler Carl** world, then create Achievement-type items with text in the Rewards section stating that some number of AI Favor points are gained. For example, "Gain 1 AI Favor", or "Gain 2 AI Favor", etc., like this:

<img width="605" height="772" alt="image" src="https://github.com/user-attachments/assets/215c3f5d-b0c6-4574-8084-fc7417938056" />

If enabled, this module will notice when an achievement is added to a crawler character sheet (e.g., by dragging and dropping the Achievement-typed item onto the character sheet). If that achievement item has text declaring that some number of AI Favor points are to be gained, it will automatically add those points to the selected character and announce this in the chat like this:

<img width="338" height="115" alt="image" src="https://github.com/user-attachments/assets/0f669441-fccd-4323-93e5-33ece6fb3250" />

## License
MIT — see LICENSE.
