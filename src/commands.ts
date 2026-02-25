import type { CLICommand, State } from './state.js';
import { commandExit } from './commands/command_exit.js';
import { commandHelp } from './commands/command_help.js';
import { commandMap } from './commands/command_map.js';
import {commandMapb} from './commands/command_mapb.js';
import {commandExplore} from './commands/command_explore.js';
import {commandCatch} from './commands/command_catch.js';
export function getCommands():Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exits the pokedex",
      callback: commandExit as (state: State,...args:string[]) => Promise<void>,
    },
    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp as (state: State,...args:string[]) => Promise<void>,
    },
    map: {
      name: "map",
      description: "Display 20 location areas",
      callback: commandMap as (state: State,...args:string[]) => Promise<void>,
    },
    mapb: {
      name: "mapb",
      description: "Display previous 20 location areas",
      callback: commandMapb as (state: State,...args:string[]) => Promise<void>,
    },
    explore: {
      name: "explore",
      description: "Explores a  list of all the Pokémon in a given area",
      callback: commandExplore as (state: State,locationName:string,...args:string[]) => Promise<void>,
    },
    catch: {
      name: "catch",
      description: "Catch a Pokemon",
      callback: commandCatch as (state: State,pokeName:string,...args:string[]) => Promise<void>,
    },
  };
}
