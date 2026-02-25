import {Cache} from './pokecache';
export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private readonly cache:Cache;
  constructor(cache:Cache) {this.cache=cache}

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url=pageURL || `${PokeAPI.baseURL}/location-area`;
    const cached=this.cache.get<ShallowLocations>(url);
    if(cached) return cached;
    
    const response= await fetch(url);
    const data=await response.json();
    this.cache.add(url,data);
    return data;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url=`${PokeAPI.baseURL}/location-area/${locationName}`;
    const cached = this.cache.get<Location>(url);
    if (cached) {
      return cached;
    }
    
    const response = await fetch(url);
    const data = await response.json();
    this.cache.add(url, data);
    return data;    
  }
}

export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: Array<{
    name: string;
    url: string;
  }>;
};

export type Pokemon = {
  name: string;
  sprite: string;
  base_experience: number;
  types: string[];
  height: number;
  weight: number;
};


export type Location = {
  id: number;
  name: string;
  game_index: number;
  encounter_method_rates: Array<{
    encounter_method: {
      name: string;
      url: string;
    };
    version_details: Array<{
      rate: number;
      version: {
        name: string;
        url: string;
      };
    }>;
  }>;
  location: {
    name: string;
    url: string;
  };
  names: Array<{
    name: string;
    language: {
      name: string;
      url: string;
    };
  }>;
  pokemon_encounters: Array<{
    pokemon: {
      name: string;
      url: string;
    };
    version_details: Array<{
      version: {
        name: string;
        url: string;
      };
      max_chance: number;
      encounter_details: Array<{
        min_level: number;
        max_level: number;
        condition_values: any[];
        chance: number;
        method: {
          name: string;
          url: string;
        };
      }>;
    }>;
  }>;
};

