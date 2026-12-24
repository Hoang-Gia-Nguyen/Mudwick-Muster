// Shared public catalog for the simulation, stage and browser.
import { FOUNDERS, HINTS } from "./content/founders.js";
import { guilds } from "./content/guilds.js";
import { compileCatalog } from "./engine/catalog.js";
export * from "./content/rules.js";
export * from "./content/opposition.js";
export * from "./content/relics.js";
export * from "./content/keywords.js";
export * from "./content/town.js";
export { STARTERS } from "./content/founders.js";

export const { CHARACTERS, UNLOCK_HINT, STORIES } = compileCatalog(FOUNDERS, HINTS, guilds);
