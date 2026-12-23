---
title: How it works
description: How the files get from the game to this repo.
---

## Game files {#game-files}

They're inside a VPK archive of the game, `pak01_dir.vpk`:

```txt Game files
scripts/items/items_game.txt
resource/localization/items_english.txt
resource/localization/dota_english.txt
```

The index says in which numbered archive each file is (`pak01_000.vpk`, `pak01_001.vpk`...).

## Updates {#updates}

A workflow looks for a new version of the game once a week, on Sunday morning. That's enough for now, as dota-api is still in development, but it can change later. If there is a new version, it downloads the index and only the archives it needs from Steam with [steam-user](https://github.com/DoctorMcKay/node-steam-user). The version is saved in `manifestId.txt`.

## Parsing them {#parsing}

They're in Valve's [KeyValues](https://developer.valvesoftware.com/wiki/KeyValues) format, and the script converts them to JSON.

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

## Other languages {#languages}

The game has 28 languages, but only English is saved here. In all of them the texts would be around 260 MB. To save more, set `LANGUAGES` with the names the game uses:

```sh Terminal
LANGUAGES=english,spanish,russian node index.js <username> <password>
```

## Other repos {#other-repos}

[dota-api](/dota-api/) has this data already joined and easier to use, and [dota-image-tracker](/dota-image-tracker/) has the icons.
