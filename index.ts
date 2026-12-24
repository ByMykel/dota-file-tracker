import { downloadFiles } from "steam-game-files";

await downloadFiles({
    game: "dota",
    files: [
        "scripts/items/items_game.txt",
        "resource/localization/items_english.txt",
        "resource/localization/dota_english.txt",
    ],
    output: "static",
    versionFile: "manifestId.txt",
});
process.exit();
