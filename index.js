/**
 * Downloads the Dota 2 items and texts from Steam and saves them as JSON in static/.
 * It does nothing if the game version is the same as the last time.
 *
 * Usage: node index.js <username> <password>
 *
 * Only English is saved. LANGUAGES=english,spanish saves more, with the names the game uses.
 */
import fs from "node:fs";
import path from "node:path";
import { parseKeyValues } from "./utils/keyValues.js";
import { connect } from "./utils/steam.js";
import { openVpk } from "./utils/vpk.js";

const STATIC_DIR = "static";
const TEMP_DIR = "temp";
const MANIFEST_ID_FILE = path.join(STATIC_DIR, "manifestId.txt");

// A loot list can have several of these, so they are saved as arrays
const REPEATED_BLOCKS = ["additional_drop", "escalating_chance_drop", "escalating_chance_drop_by_rarity"];

const languages = (process.env.LANGUAGES ?? "english").split(",").map(language => language.trim());

const gameFiles = [
    "scripts/items/items_game.txt",
    ...languages.flatMap(language => [
        `resource/localization/items_${language}.txt`,
        `resource/localization/dota_${language}.txt`,
    ]),
];

const readSavedManifestId = () =>
    fs.existsSync(MANIFEST_ID_FILE) ? fs.readFileSync(MANIFEST_ID_FILE, "utf8").trim() : null;

const saveAsJson = (vpk, gameFile) => {
    const name = path.basename(gameFile, ".txt");
    const json = JSON.stringify(parseKeyValues(vpk.read(gameFile), REPEATED_BLOCKS));
    fs.writeFileSync(path.join(STATIC_DIR, `${name}.json`), json);
    console.log(`Saved ${name}.json`);
};

const update = async (username, password) => {
    const steam = await connect(username, password);
    console.log(`Latest manifest: ${steam.manifestId}`);
    if (steam.manifestId === readSavedManifestId()) {
        console.log("Already downloaded");
        return;
    }

    fs.mkdirSync(STATIC_DIR, { recursive: true });
    fs.mkdirSync(TEMP_DIR, { recursive: true });

    const vpk = openVpk(await steam.download("pak01_dir.vpk", TEMP_DIR));
    for (const archive of vpk.archivesOf(gameFiles)) await steam.download(archive, TEMP_DIR);
    for (const gameFile of gameFiles) saveAsJson(vpk, gameFile);

    fs.writeFileSync(MANIFEST_ID_FILE, steam.manifestId);
    console.log("Done");
};

const [username, password] = process.argv.slice(2);
if (!username || !password) {
    console.error("Usage: node index.js <username> <password>");
    process.exit(1);
}

try {
    await update(username, password);
    process.exit(0);
} catch (error) {
    console.error(error);
    process.exit(1);
}
