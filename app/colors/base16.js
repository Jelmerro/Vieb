import fs from "node:fs/promises"
import path from "node:path"
import {parse} from "yaml"

/**
 * @typedef {`base0${
 *     "0"|"1"|"2"|"3"|"4"|"5"|"6"|"7"|"8"|"9"|"A"|"B"|"C"|"D"|"E"|"F"
 * }`} base16Key
 * @typedef {Record<base16Key, string>|string[]} Palette
 */

/**
 * Turns a scheme in any supported format into a record palette.
 * @param {Palette} palette
 * @returns {Record<base16Key, string>}
 * @throws {Error} If array palette is not base16.
 */
const objectifyPalette = palette => {
    if (!Array.isArray(palette)) {
        return palette
    }
    if (palette.length !== 16) {
        throw new Error("scheme is not base16")
    }
    /** @type {Record<string, string>} */
    const result = {}
    for (const [i, color] of palette.entries()) {
        result[`base${i.toString(16).padStart(2, "0").toUpperCase()}`]
            = color
    }
    return result
}

/**
 * Returns css based on a base16 color scheme (must have #s included).
 * @param {Palette} pal
 * @param {{name: string, author: string}?} meta
 * @param {string[]?} imports
 */
export const scheme
    = (
        pal,
        meta,
        imports
    ) => {
        const palette = objectifyPalette(pal)
        return `Automatically generated, not for manual editing
/*
* Vieb - Vim Inspired Electron Browser
* Copyright (C) 2019-2026 Jelmer van Arnhem
*
* This program is free software: you can redistribute it and/or modify
* it under the terms of the GNU General Public License as published by
* the Free Software Foundation, either version 3 of the License, or
* (at your option) any later version.
*
* This program is distributed in the hope that it will be useful,
* but WITHOUT ANY WARRANTY; without even the implied warranty of
* MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
* GNU General Public License for more details.
*
* You should have received a copy of the GNU General Public License
* along with this program.  If not, see <https://www.gnu.org/licenses/>.
*/
${meta && `/*
* ${meta.name}
* By ${meta.author}
*/` || ""}
${imports && `
${imports.map(v => `@import "${v}"`)}

` || ""}
#app #pointer {
    animation: none;
    background: ${palette.base05}33;
    border: 2px solid ${palette.base05};
}

:root {
    --bg: ${palette.base00};
    --button-disabled: ${palette.base02};
    --code-bg: ${palette.base01};
    --code-command: ${palette.base0D};
    --code-fg: ${palette.base05};
    --container-background: none;
    --download-progress-bg: ${palette.base01};
    --download-progress-fg: ${palette.base0D};
    --failedload-main-bg: var(--tab-background);
    --fg: ${palette.base05};
    --filebrowser-breadcrumb: var(--suggestions-url);
    --filebrowser-dir: var(--suggestions-file);
    --filebrowser-error: var(--notification-error);
    --filebrowser-file: var(--suggestions-url);
    --filebrowser-main-bg: var(--failedload-main-bg);
    --follow-click-bg: ${palette.base0F};
    --follow-click-border:
        color-mix(in srgb, ${palette.base0F} 75%, ${palette.base03});
    --follow-click-hover: ${palette.base0C}77;
    --follow-image-bg: ${palette.base08};
    --follow-image-border:
        color-mix(in srgb, ${palette.base08} 75%, ${palette.base03});
    --follow-image-hover: ${palette.base08}77;
    --follow-insert-bg: ${palette.base0B};
    --follow-insert-border:
        color-mix(in srgb, ${palette.base0B} 75%, ${palette.base03});
    --follow-insert-hover: ${palette.base0B}77;
    --follow-media-bg: ${palette.base08};
    --follow-media-border:
        color-mix(in srgb, ${palette.base08} 75%, ${palette.base03});
    --follow-media-hover: ${palette.base08}77;
    --follow-onclick-bg: ${palette.base0A};
    --follow-onclick-border:
        color-mix(in srgb, ${palette.base0A} 75%, ${palette.base03});
    --follow-onclick-hover: ${palette.base0A}77;
    --follow-other-bg: ${palette.base04};
    --follow-other-border:
        color-mix(in srgb, ${palette.base04} 75%, ${palette.base03});
    --follow-other-hover: ${palette.base01}77;
    --follow-text: ${palette.base00};
    --follow-url-bg: ${palette.base0D};
    --follow-url-border:
        color-mix(in srgb, ${palette.base0D} 75%, ${palette.base03});
    --follow-url-hover: ${palette.base0D}77;
    --helppage-countable: ${palette.base09};
    --helppage-h1: ${palette.base0D};
    --helppage-h2: ${palette.base0E};
    --helppage-h3: ${palette.base0F};
    --helppage-nativetheme-bg-dark: ${palette.base00};
    --helppage-nativetheme-bg-light: ${palette.base05};
    --helppage-nativetheme-fg-dark: ${palette.base05};
    --helppage-nativetheme-fg-light: ${palette.base00};
    --helppage-range-compat: ${palette.base09};
    --history-current-page-highlight: var(--helppage-h1);
    --input-focussed: ${palette.base02};
    --input-unfocussed: ${palette.base01};
    --link-color: ${palette.base0D};
    --link-underline: ${palette.base0E};
    --mode-command-bg: none;
    --mode-command-fg: ${palette.base09};
    --mode-explore-bg: none;
    --mode-explore-fg: ${palette.base0D};
    --mode-follow-bg: none;
    --mode-follow-fg: ${palette.base08};
    --mode-insert-bg: none;
    --mode-insert-fg: ${palette.base0B};
    --mode-normal-bg: none;
    --mode-normal-fg: ${palette.base05};
    --mode-pointer-bg: ${palette.base05};
    --mode-pointer-fg: ${palette.base00};
    --mode-search-bg: none;
    --mode-search-fg: ${palette.base0C};
    --mode-visual-bg: ${palette.base02};
    --mode-visual-fg: ${palette.base05};
    --notification-border: ${palette.base03};
    --notification-date: ${palette.base04};
    --notification-dialog: var(--notification-permission);
    --notification-error: ${palette.base08};
    --notification-info: ${palette.base0D};
    --notification-permission: ${palette.base04};
    --notification-success: ${palette.base0B};
    --notification-warning: ${palette.base0A};
    --placeholder-text: ${palette.base03};
    --screenshot-highlight: ${palette.base0C};
    --screenshot-highlight-background: ${palette.base00};
    --scrollbar-bg: ${palette.base01};
    --scrollbar-thumb: ${palette.base02};
    --special-page-element-bg: ${palette.base01};
    --special-page-element-border: ${palette.base03};
    --suggestions-bg: ${palette.base01};
    --suggestions-border: ${palette.base03};
    --suggestions-file: ${palette.base09};
    --suggestions-searchwords: ${palette.base0A};
    --suggestions-selected: ${palette.base02};
    --suggestions-url: ${palette.base0D};
    --syntax-bg: var(--bg);
    --syntax-comment: ${palette.base03};
    --syntax-constant: ${palette.base09};
    --syntax-entity: ${palette.base0F};
    --syntax-entity-tag: ${palette.base0E};
    --syntax-fg: var(--fg);
    --syntax-keyword: ${palette.base0E};
    --syntax-markup-addition-bg: ${palette.base0B};
    --syntax-markup-addition-fg: ${palette.base05};
    --syntax-markup-deletion-bg: ${palette.base08};
    --syntax-markup-deletion-fg: ${palette.base05};
    --syntax-markup-emphasis: ${palette.base0A};
    --syntax-markup-heading: ${palette.base0D};
    --syntax-markup-list: ${palette.base08};
    --syntax-string: ${palette.base0B};
    --syntax-variable: ${palette.base08};
    --tab-audio: ${palette.base09}; --tab-background: ${palette.base01};
    --tab-crashed: ${palette.base08};
    --tab-muted: ${palette.base03};
    --tab-muted-playing: ${palette.base03};
    --tab-scrollbar: ${palette.base02};
    --tab-split: ${palette.base0D};
    --tab-suspended: ${palette.base00};
    --tab-unresponsive: var(--tab-crashed);
    --url-default: ${palette.base01};
    --url-file: ${palette.base09};
    --url-hover-bg: ${palette.base05};
    --url-hover-fg: ${palette.base00};
    --url-invalid: ${palette.base08};
    --url-search: ${palette.base0C};
    --url-searchwords: ${palette.base0A};
    --url-suggest: ${palette.base0F};
    --url-url: ${palette.base0D};
    --visible-tab: ${palette.base02};
}`
    }

if (typeof process !== "undefined" && process.versions.electron === undefined) {
    /**
     * @type {{
     *   "name": string,
     *   "path": string,
     *   "sha": string,
     *   "size": number,
     *   "url": string,
     *   "html_url": string,
     *   "git_url": string,
     *   "download_url": string,
     *   "type": "file",
     *   "_links": {
     *       "self": string,
     *       "git": string,
     *       "html": string
     *   }
     * }[]}
     */
    const schemes = await fetch("https://api.github.com/repos/tinted-theming/schemes/contents/base16").then(v => v.json())
    await fs.writeFile(
        path.join(import.meta.dirname, "tinted.json"),
        JSON.stringify(
            Object.fromEntries(await Promise.all(schemes.map(async schem => {
                const styleName = schem.name.replace(/\.ya?ml/g, "")
                const {author, name, palette} = await fetch(schem.download_url)
                    .then(v => v.text()).then(parse)
                return [styleName, [palette, {author, name}]]
            })))
        )
    )
}
