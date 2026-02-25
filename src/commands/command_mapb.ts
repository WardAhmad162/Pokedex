import {State} from '../state.js';
export async function commandMapb(state:State):Promise<void>{
   const locations=await state.pokeapi.fetchLocations(state.prevLocationsURL);
   locations.results.forEach(loc=>console.log(loc.name));
   state.prevLocationsURL=locations.previous|| undefined;
   state.nextLocationsURL=locations.next|| undefined;

}
