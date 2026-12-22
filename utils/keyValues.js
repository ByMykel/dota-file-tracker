const TOKEN = /"((?:[^"\\]|\\[\s\S])*)"|([{}])|\/\/[^\n]*/g;

const unescape = text => text.replace(/\\([nt"\\])/g, (_, char) => ({ n: "\n", t: "\t" })[char] ?? char);

// Blocks with the same key are merged. The ones in repeatable are kept apart, in an array.
export const parseKeyValues = (text, repeatable = []) => {
    const root = {};
    const stack = [root];
    let key = null;

    const openBlock = parent => {
        if (repeatable.includes(key)) {
            const block = {};
            (parent[key] ??= []).push(block);
            return block;
        }
        if (typeof parent[key] !== "object") parent[key] = {};
        return parent[key];
    };

    for (const [, string, brace] of text.matchAll(TOKEN)) {
        const parent = stack.at(-1);
        if (brace === "{") {
            stack.push(openBlock(parent));
            key = null;
        } else if (brace === "}") {
            stack.pop();
        } else if (string !== undefined) {
            if (key === null) {
                key = unescape(string);
            } else {
                parent[key] = unescape(string);
                key = null;
            }
        }
    }
    if (stack.length !== 1) throw new Error("Unbalanced braces in KeyValues file");
    return root;
};
