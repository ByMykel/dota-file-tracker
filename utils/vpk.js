import fs from "node:fs";
import path from "node:path";

const HEADER_SIZE = 28;

const readIndex = index => {
    const files = new Map();
    let position = HEADER_SIZE;

    const readString = () => {
        const end = index.indexOf(0, position);
        const text = index.toString("utf8", position, end);
        position = end + 1;
        return text;
    };

    // The index is a tree: extensions, then folders, then names
    for (let extension = readString(); extension; extension = readString()) {
        for (let folder = readString(); folder; folder = readString()) {
            for (let name = readString(); name; name = readString()) {
                const archive = String(index.readUInt16LE(position + 6)).padStart(3, "0");
                files.set(`${folder}/${name}.${extension}`, {
                    archive: `pak01_${archive}.vpk`,
                    offset: index.readUInt32LE(position + 8),
                    size: index.readUInt32LE(position + 12),
                });
                const preloadSize = index.readUInt16LE(position + 4);
                position += 18 + preloadSize;
            }
        }
    }
    return files;
};

/** Reads pak01_dir.vpk, the index that says in which archive (pak01_000.vpk...) is each file. */
export const openVpk = dirFile => {
    const files = readIndex(fs.readFileSync(dirFile));

    const getFile = name => {
        if (!files.has(name)) throw new Error(`${name} isn't in the game files`);
        return files.get(name);
    };

    const archivesOf = names => [...new Set(names.map(name => getFile(name).archive))];

    const read = name => {
        const { archive, offset, size } = getFile(name);
        const data = Buffer.alloc(size);
        const file = fs.openSync(path.join(path.dirname(dirFile), archive));
        fs.readSync(file, data, 0, size, offset);
        fs.closeSync(file);
        return data.toString("utf8");
    };

    return { archivesOf, read };
};
