import { createInterface, type Interface } from "readline";
import { getCommands } from './commands.js';
import {PokeAPI} from './pokeapi.js';
import { Cache } from './pokecache.js';
import { Pokemon } from './pokeapi';  
export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args:string[]) =>Promise<void>;
};

export type State = {
  rl: Interface;
  commands: Record<string, CLICommand>;
  pokeapi: PokeAPI;
  nextLocationsURL?: string; 
  prevLocationsURL?: string; 
  pokedex: Pokedex;
};

export function initState(): State {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: 'Pokedex > '
  });

  const commands = getCommands();
  const cache=new Cache();
  const pokeapi = new PokeAPI(cache); 
  return { rl, commands, pokeapi, nextLocationsURL:undefined, prevLocationsURL:undefined,pokedex:{} };
}
export type Pokedex=Record<string,Pokemon>;
