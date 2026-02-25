import { initState } from './state.js';
import { createREPL } from "./repl.js";

function main() {
  const state=initState();
  createREPL(state);
}

main();
