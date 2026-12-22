<div align="center">

# Dota 2 File Tracker

Dota 2 game files, parsed to JSON.

[Docs](https://bymykel.github.io/dota-file-tracker/) · [Report an issue](https://github.com/ByMykel/dota-file-tracker/issues)

</div>

## items_game.json

The data of every item in the game. It's around 41 MB.

```
https://raw.githubusercontent.com/ByMykel/dota-file-tracker/main/static/items_game.json
```

## Texts

Only English is saved for now. `items_english.json` has the names and descriptions of the items, and `dota_english.json` has the rest of the texts of the game.

```
https://raw.githubusercontent.com/ByMykel/dota-file-tracker/main/static/items_english.json
https://raw.githubusercontent.com/ByMykel/dota-file-tracker/main/static/dota_english.json
```

## How it works

A workflow checks once a week if there is a new version of the game. That's enough for now, as [dota-api](https://github.com/ByMykel/dota-api) is still in development. When there is one, it downloads the files from Steam with [`steam-user`](https://github.com/DoctorMcKay/node-steam-user) and converts them from Valve's [KeyValues](https://developer.valvesoftware.com/wiki/KeyValues) format to JSON.

[How it works](https://bymykel.github.io/dota-file-tracker/how-it-works.html) explains the whole process.

## License

[MIT](LICENSE). Not affiliated with Valve. Dota 2 is a trademark of Valve Corporation. All game content, including names, images and data, belongs to Valve or its respective owners.
