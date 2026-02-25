import {State} from '../state.js';
import { PokeAPI } from "../pokeapi.js"; 

export async function commandExplore(state:State,locationName:string):Promise<void>{
   console.log(`Exploring ${locationName}...`);
   const location = await state.pokeapi.fetchLocation(locationName);
   const pokeNames=location.pokemon_encounters.map(poke=>poke.pokemon.name);
   console.log("Found Pokemon:");
   pokeNames.forEach(poke=>console.log(`-${poke}`));    
}
