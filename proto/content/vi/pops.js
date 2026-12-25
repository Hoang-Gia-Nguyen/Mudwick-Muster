// The short texts that jump off a figure in battle, in Vietnamese.
import { WORDS } from "./words.js";
export function popVi(text) {
  const two=/^(\w+) cancels (\w+)$/.exec(text);
  return two ? `${WORDS[two[1]]??two[1]} làm mất ${WORDS[two[2]]??two[2]}` : WORDS[text]??text;
}
