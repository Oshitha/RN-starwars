import { ApiResponse } from '@models/api-response';
import { Film } from '@models/film';
import { Starship } from '@models/startship';
import { ENDPOINTS } from '../endpoints';
import { fetchInstance } from '../fetch-instance';

class StarshipService {

    async fetchStarships(page: number = 1): Promise<ApiResponse<Starship>> {
        try {
            return await fetchInstance.get<ApiResponse<Starship>>(ENDPOINTS.API_STARSHIPS_LIST(page));
        } catch (error) {
            throw new Error(`Error fetching starships`);
        }
    }

    async fetchStarship(id: string): Promise<Starship> {
        try {
            return await fetchInstance.get<Starship>(ENDPOINTS.API_STARSHIPS_DETAIL(id));
        } catch (error) {
            throw new Error(`Error fetching starship:`);
        }
    }

    async fetchFilm(url: string): Promise<Film> {
        try {
            return await fetchInstance.get<Film>(url, { baseUrl: '' });
        } catch (error) {
            throw new Error(`Error fetching films:`);
        }
    }

    private buildStarshipObject(starshipData: Starship): Starship {
        return {
            ...starshipData,
            name: starshipData.name || 'Unknown',
            model: starshipData.model || 'unknown',
            manufacturer: starshipData.manufacturer || 'unknown',
            cost_in_credits: starshipData.cost_in_credits || 'unknown',
            length: starshipData.length || 'unknown',
            max_atmosphering_speed: starshipData.max_atmosphering_speed || 'unknown',
            crew: starshipData.crew || 'unknown',
            passengers: starshipData.passengers || 'unknown',
            cargo_capacity: starshipData.cargo_capacity || 'unknown',
            consumables: starshipData.consumables || 'unknown',
            hyperdrive_rating: starshipData.hyperdrive_rating || 'unknown',
            MGLT: starshipData.MGLT || 'unknown',
            starship_class: starshipData.starship_class || 'unknown',
            pilots: starshipData.pilots || [],
            films: starshipData.films || [],
            created: new Date().toISOString(),
            edited: new Date().toISOString(),
            url: `https://swapi.dev/api/starships/${Date.now()}/`,
        } as Starship;
    }

    async createStarship(starshipData: Partial<Starship>): Promise<Starship> {
        try {
            await fetchInstance.post(ENDPOINTS.API_DUMMY, starshipData, { baseUrl: '', ignoreError: true });
            return this.buildStarshipObject(starshipData as Starship);
        } catch (error) {
            return this.buildStarshipObject(starshipData as Starship);
        }
    }
}

export const apiService = new StarshipService();
