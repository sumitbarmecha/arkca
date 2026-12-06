/**
 * Colour palettes. The values live in styles/tokens.css as
 * :root[data-palette="<name>"] blocks.
 *
 * - Change DEFAULT_PALETTE to switch the whole site.
 * - Or append ?palette=<name> to any URL to preview a revision (remembered in the
 *   browser; ?palette=reset clears it).
 * - To add a revision: copy a block in tokens.css, rename it, then add the name here.
 */
export const PALETTES = ["mono", "navy"] as const;
export type PaletteName = (typeof PALETTES)[number];

export const DEFAULT_PALETTE: PaletteName = "navy";

/** Runs before first paint so a previewed palette never flashes the default. */
export const paletteBootScript = `(function(){try{var q=new URLSearchParams(location.search).get('palette');var k='ark-palette';if(q==='reset'){localStorage.removeItem(k)}else if(q&&${JSON.stringify(PALETTES)}.indexOf(q)>-1){localStorage.setItem(k,q)}var s=localStorage.getItem(k);if(s)document.documentElement.setAttribute('data-palette',s)}catch(e){}})();`;
