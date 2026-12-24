---
title: Quick start
description: Dota 2 game files, parsed to JSON.
---

## items_game.json {#items-game}

The data of every item in the game, inside the `items_game` key.

> [!TIP]
> It's around 41 MB, so download it once and keep a copy.

```txt URL
https://raw.githubusercontent.com/ByMykel/dota-file-tracker/main/static/items_game.json
```

The main sections:

| Section | What it has | Entries |
| --- | --- | ---: |
| `items` | Every item, by its def index | 26,809 |
| `item_sets` | Sets and their pieces | 1,929 |
| `items_autographs` | Players and casters who sign items | 1,470 |
| `loot_lists` | What comes out of each treasure | 926 |
| `prefabs` | Values shared by the items of a type | 51 |
| `rarities` | Rarities and their color | 9 |

## Item texts {#items-english}

Names and descriptions of the items, in `lang.Tokens`. It has 42,226 texts and it's around 4 MB.

```txt URL
https://raw.githubusercontent.com/ByMykel/dota-file-tracker/main/static/items_english.json
```

The `item_name` of an item is the key of its text, without the `#`. The upper and lower case doesn't always match.

```json items_english.json
{
    "DOTA_Item_Taunt_Beautiful_Snowangel": "Taunt: Beautiful Snowangel"
}
```

## Game texts {#dota-english}

The rest of the texts, like slots and rarities, also in `lang.Tokens`. It has 44,320 texts and it's around 4 MB.

```txt URL
https://raw.githubusercontent.com/ByMykel/dota-file-tracker/main/static/dota_english.json
```

## Working with LLMs {#llms}

Everything in these docs is also in [llms.txt](llms.txt), so you can give it to your agent.
