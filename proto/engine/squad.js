// The three heroes who go out together. Slot order means nothing: nobody leads.
import { CHARACTERS } from "../data.js";
import { levelAt } from "./levels.js";

export const TEAM=3;
export const teamOf=j=>[j.main,...j.party].filter(k=>CHARACTERS[k]);
// Whoever fell in this stage sits out until it is over or somebody wakes them at a fire.
export const downIn=j=>j.delve?.fallen??[];
export const squad=j=>teamOf(j).filter(k=>!downIn(j).includes(k));
export const topLevel=j=>Math.max(1,...teamOf(j).map(k=>levelAt(j.xp?.[k])));
