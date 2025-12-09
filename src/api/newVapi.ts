import { Country, LeaguesListItem, Team } from "./types";

const baseUrl = "https://api-football-v1.p.rapidapi.com/v3";
const token = process.env.REACT_APP_FOOTBALL_API_TOKEN || "";
const host = "api-football-v1.p.rapidapi.com";

const season = "2025";
const date = "2025-12-06";
export interface ApiResponse<T> {
  get: string;
  parameters: any;
  errors: any[];
  results: number;
  paging: {
    current: number;
    total: number;
  };
  response: T;
}

export class FootballApi {
  async getRequestHandler<T>(
    url: string,
    logMessage: string
  ): Promise<ApiResponse<T> | undefined> {
    try {
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "x-rapidapi-key": token,
          "x-rapidapi-host": host,
        },
      });

      return await response.json();
    } catch (e) {
      console.error(`[FootballApi.${logMessage}] - Error: ${e}`);
    }
  }

  async getLeagues(): Promise<ApiResponse<LeaguesListItem[]> | undefined> {
    const url = `${baseUrl}/leagues`;
    return this.getRequestHandler(url, "getLeagues");
  }

  async getTeams(
    leagueId: number = 39
  ): Promise<ApiResponse<Team[]> | undefined> {
    const url = `${baseUrl}/teams?league=${leagueId}&season=${season}`;
    return this.getRequestHandler(url, "getTeams");
  }

  async getCountries(): Promise<ApiResponse<Country[]> | undefined> {
    const url = `${baseUrl}/countries`;
    return this.getRequestHandler(url, "getCountries");
  }

  // ✅ Інформація про гравця
  async getPlayerInfo(id = 276) {
    const url = `${baseUrl}/players?id=${id}&season=${season}`;
    return this.getRequestHandler(url, "getPlayerInfo");
  }
}
