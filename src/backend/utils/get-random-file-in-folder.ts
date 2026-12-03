import fsp from "fs/promises";
import path from "path";

import { getRandomItem } from "./arrays";

/**
 * Picks a random file from a folder whose extension is in the given list.
 * @param folder Path to the folder to pick from
 * @param extensions Allowed file extensions, with or without the leading dot (case-insensitive)
 * @param includeSubfolders Whether to also search all subfolders of `folder`
 * @returns Full path to the chosen file, or `null` if no matching file was found
 * @throws If the folder cannot be read
 */
export const getRandomFileInFolder = async (
    folder: string,
    extensions: string[],
    includeSubfolders = false
): Promise<string | null> => {
    const allowedExtensions = extensions.map(ext => (ext.startsWith(".") ? ext : `.${ext}`).toLowerCase());

    const entries = await fsp.readdir(folder, { withFileTypes: true, recursive: includeSubfolders === true });

    const matchingFiles = entries.filter(entry =>
        (entry.isFile() || entry.isSymbolicLink())
        && allowedExtensions.includes(path.extname(entry.name).toLowerCase())
    );

    const chosenFile = getRandomItem(matchingFiles);
    if (chosenFile == null) {
        return null;
    }

    return path.join(chosenFile.parentPath, chosenFile.name);
};
