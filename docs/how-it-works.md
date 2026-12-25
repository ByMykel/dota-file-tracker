---
title: How it works
description: How the files get from the game to this repo.
---

## New versions {#new-versions}

A [workflow](https://github.com/ByMykel/dota-file-tracker/blob/main/.github/workflows/update.yml) looks for a new version of the game. If the manifest id is the same as the one in [`manifestId.txt`](https://github.com/ByMykel/dota-file-tracker/blob/main/static/manifestId.txt), it stops there. If it's new, only the files that changed are downloaded.

> [!NOTE]
> It runs once a week, on Sunday morning. That's enough for now, as dota-api is still in development, but it can change later.

## Downloading the files {#downloading}

The game files are split into hundreds of `pak01_XXX.vpk` archives. `pak01_dir.vpk` is the index that says which archive has each file, so [`steam-game-files`](https://github.com/ByMykel/steam-game-files) downloads it first, and then only the parts of the archives with the files that [`download-files.ts`](https://github.com/ByMykel/dota-file-tracker/blob/main/download-files.ts) asks for:

```txt Game files
scripts/items/items_game.txt
resource/localization/items_english.txt
resource/localization/dota_english.txt
```

## Parsing them {#parsing}

They're in Valve's [KeyValues](https://developer.valvesoftware.com/wiki/KeyValues) format, and `steam-game-files` converts them to JSON.

```txt items_game.txt
"4041"
{
    "name"             "Taunt: Beautiful Snowangel"
    "prefab"           "taunt"
    "image_inventory"  "econ/taunts/DOTA_Item_Taunt_Beautiful_Snowangel"
    "item_rarity"      "rare"
}
```

```json items_game.json
{
    "4041": {
        "name": "Taunt: Beautiful Snowangel",
        "prefab": "taunt",
        "image_inventory": "econ/taunts/DOTA_Item_Taunt_Beautiful_Snowangel",
        "item_rarity": "rare"
    }
}
```

Every value is a string, numbers too. If a section is repeated, it's merged into one. The bonus drops of a treasure, like `additional_drop`, are always an array, as a treasure can have several.

After that, the workflow saves the files in [`static`](https://github.com/ByMykel/dota-file-tracker/tree/main/static) and commits them as `chore: update game files (manifest <id>)`.

## Other languages {#languages}

The game has 28 languages, but only English is saved here. In all of them the texts would be around 260 MB. To save more, add their files:

```js download-files.ts
files: [
    "resource/localization/items_spanish.txt",
    "resource/localization/dota_spanish.txt",
],
```

## Other repos {#other-repos}

[dota-api](/dota-api/) has this data already joined and easier to use, and [dota-image-tracker](/dota-image-tracker/) has the icons.
