import { Country, LeaguesListItem, Team } from "./types";

const baseUrl = "https://api-football-v1.p.rapidapi.com/v3";
const token = "6437554d41msh4327637bb2afe19p138f34jsn78e38c02c31f";
const host = "api-football-v1.p.rapidapi.com";

const season = "2025";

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

export class footballApi {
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
      console.error(`[FootballAP.logMessage] - ${logMessage} - Error: ${e}`);
    }
  }

  async getLeagues(): Promise<ApiResponse<LeaguesListItem[]> | undefined> {
    const url = `${baseUrl}/leagues`;

    return this.getRequestHandler(url, "loadLeagues");
  }

  async getTeams(
    leagueId: number = 39
  ): Promise<ApiResponse<Team[]> | undefined> {
    const url = `${baseUrl}/teams?league=${leagueId}&season=${season}`;

    return this.getRequestHandler(url, "loadTeams");
  }

  async getCountries(): Promise<ApiResponse<Country[]> | undefined> {
    const url = `${baseUrl}/countries`;

    return this.getRequestHandler(url, "getCountries");
  }

  async getPlayerInfo(id = 276) {
    const url = `${baseUrl}/players?id=${id}`;

    return this.getRequestHandler(url, "getPlayerInfo");
  }
}
