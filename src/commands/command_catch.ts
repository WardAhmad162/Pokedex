import type { State } from '../state';
import { PokeAPI } from '../pokeapi.js';

export async function commandCatch(state: State, pokeName: string): Promise<void> {
  console.log(`Throwing a Pokeball at ${pokeName}...`);
  
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokeName}`);  
  const apiPokemon = await response.json();  
  
  const max_expected_exp = 320;
  const base_experience = apiPokemon.base_experience;
  const catchChance = 1 - (base_experience / max_expected_exp);
  
  if (catchChance > Math.random()) {
    console.log(`${pokeName} was caught!`);
    state.pokedex![pokeName] = { 
      name: pokeName,
      sprite: apiPokemon.sprites.front_default!,
      base_experience: apiPokemon.base_experience,
      types: apiPokemon.types.map((t: any) => t.type.name),
      height: apiPokemon.height / 10,
      weight: apiPokemon.weight / 10
    };
  } else {
    console.log(`${pokeName} escaped!`);
  }
}
