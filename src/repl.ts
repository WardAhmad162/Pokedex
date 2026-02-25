import * as readline from 'readline';
import type { State } from './state.js';
import { getCommands } from './commands.js';

export function cleanInput(input: string): string[] {
  return input.trim().toLowerCase().split(/\s+/);
}

export async function createREPL(state: State) {
  state.rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: 'Pokedex > '
  });

  state.rl.prompt();

  state.rl.on('line',async input => {
    const words = cleanInput(input);

    if (words.length === 0) {
      state.rl.prompt();
      return;
    }

    const commandName = words[0];
    const command = state.commands[commandName];

    if (command) {
      try {
        const args = words.slice(1);
        await command.callback(state,...args);
      } catch (error) {
        console.error('Error executing command:', error);
      }
    } else {
      console.log('Unknown command.');
    }

    state.rl.prompt();
  });
}
