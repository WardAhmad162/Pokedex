import {State} from '../state.js';
export async function commandMap(state:State):Promise<void>{
   const locations=await state.pokeapi.fetchLocations(state.nextLocationsURL);
   locations.results.forEach(loc=>console.log(loc.name));
   state.nextLocationsURL= locations.next||undefined;
   state.prevLocationsURL=locations.previous||undefined;
}
