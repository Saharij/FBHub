import { Country, LeaguesListItem, Team } from "./types";

const baseUrl = "https://api-football-v1.p.rapidapi.com/v3";
const token = "6437554d41msh4327637bb2afe19p138f34jsn78e38c02c31f"; // ⚠️ винеси у .env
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

  // ✅ Список ліг
  async getLeagues(): Promise<ApiResponse<LeaguesListItem[]> | undefined> {
    const url = `${baseUrl}/leagues`;
    return this.getRequestHandler(url, "getLeagues");
  }

  // ✅ Команди певної ліги
  async getTeams(
    leagueId: number = 39
  ): Promise<ApiResponse<Team[]> | undefined> {
    const url = `${baseUrl}/teams?league=${leagueId}&season=${season}`;
    return this.getRequestHandler(url, "getTeams");
  }

  // ✅ Країни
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

// -------------------------------------------------------
// 📊 Другий клас: Fixtures / Standings / Live
// -------------------------------------------------------
export class FootballFixturesApi extends FootballApi {
  // ✅ Матчі певної ліги і сезону
  async getFixturesByLeague(
    leagueId: number,
    round?: string
  ): Promise<ApiResponse<any> | undefined> {
    let url = `${baseUrl}/fixtures?league=${leagueId}&season=${season}`;
    if (round) url += `&round=${round}`;
    return this.getRequestHandler(url, "getFixturesByLeague");
  }

  // ✅ Live-матчі
  async getLiveFixtures(): Promise<ApiResponse<any> | undefined> {
    const url = `${baseUrl}/fixtures?live=all`;
    return this.getRequestHandler(url, "getLiveFixtures");
  }

  // ✅ Матч по id
  async getFixtureById(id: number): Promise<ApiResponse<any> | undefined> {
    const url = `${baseUrl}/fixtures?id=${id}`;
    return this.getRequestHandler(url, "getFixtureById");
  }

  // ✅ Standings (турнірні таблиці)
  async getStandings(leagueId: number): Promise<ApiResponse<any> | undefined> {
    const url = `${baseUrl}/standings?league=${leagueId}&season=${season}`;
    return this.getRequestHandler(url, "getStandings");
  }

  // ✅ Статистика по матчу
  async getFixtureStats(
    fixtureId: number
  ): Promise<ApiResponse<any> | undefined> {
    const url = `${baseUrl}/fixtures/statistics?fixture=${fixtureId}`;
    return this.getRequestHandler(url, "getFixtureStats");
  }

  // ✅ Події матчу (гол, картки, заміни...)
  async getFixtureEvents(
    fixtureId: number
  ): Promise<ApiResponse<any> | undefined> {
    const url = `${baseUrl}/fixtures/events?fixture=${fixtureId}`;
    return this.getRequestHandler(url, "getFixtureEvents");
  }

  // ✅ Склади команд у матчі
  async getFixtureLineups(
    fixtureId: number
  ): Promise<ApiResponse<any> | undefined> {
    const url = `${baseUrl}/fixtures/lineups?fixture=${fixtureId}`;
    return this.getRequestHandler(url, "getFixtureLineups");
  }

  // ✅ Прогнози (якщо підтримується)
  async getPredictions(
    fixtureId: number
  ): Promise<ApiResponse<any> | undefined> {
    const url = `${baseUrl}/predictions?fixture=${fixtureId}`;
    return this.getRequestHandler(url, "getPredictions");
  }
}
