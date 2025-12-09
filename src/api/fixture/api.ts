import { Fixture, FixturesResponse } from "./types";

const baseUrl = "https://api-football-v1.p.rapidapi.com/v3";
const token = process.env.REACT_APP_FOOTBALL_API_TOKEN || "";
const host = "api-football-v1.p.rapidapi.com";

const season = "2025";
const date = "2025-12-06";

export class FixturesApi {
  async getRequestHandler(
    url: string,
    logMessage: string
  ): Promise<FixturesResponse | undefined> {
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

  async getFixturesByLeague(
    leagueId: number,
    round?: string
  ): Promise<Fixture[] | undefined> {
    let url = `${baseUrl}/fixtures?league=${leagueId}&season=${season}&date=${date}`;

    if (round) url += `&round=${round}`;

    const data = await this.getRequestHandler(url, "getFixturesByLeague");

    return data?.response;
  }

  async getFixturesByDate(): Promise<FixturesResponse | undefined> {
    let url = `${baseUrl}/fixtures?date=${date}`;

    return await this.getRequestHandler(url, "getFixturesByDate");
  }

  // async getFixturesByDate(
  //   dateStr: string = date
  // ): Promise<ApiResponse<any> | undefined> {
  //   const url = `${baseUrl}/fixtures?date=${dateStr}`;
  //   return this.getRequestHandler(url, "getFixturesByDate");
  // }

  // // ✅ Live-матчі
  // async getLiveFixtures(): Promise<ApiResponse<any> | undefined> {
  //   const url = `${baseUrl}/fixtures?live=all`;
  //   return this.getRequestHandler(url, "getLiveFixtures");
  // }

  // // ✅ Матч по id
  // async getFixtureById(id: number): Promise<ApiResponse<any> | undefined> {
  //   const url = `${baseUrl}/fixtures?id=${id}`;
  //   return this.getRequestHandler(url, "getFixtureById");
  // }

  // // ✅ Standings (турнірні таблиці)
  // async getStandings(leagueId: number): Promise<ApiResponse<any> | undefined> {
  //   const url = `${baseUrl}/standings?league=${leagueId}&season=${season}`;
  //   return this.getRequestHandler(url, "getStandings");
  // }

  // // ✅ Статистика по матчу
  // async getFixtureStats(
  //   fixtureId: number
  // ): Promise<ApiResponse<any> | undefined> {
  //   const url = `${baseUrl}/fixtures/statistics?fixture=${fixtureId}`;
  //   return this.getRequestHandler(url, "getFixtureStats");
  // }

  // // ✅ Події матчу (гол, картки, заміни...)
  // async getFixtureEvents(
  //   fixtureId: number
  // ): Promise<ApiResponse<any> | undefined> {
  //   const url = `${baseUrl}/fixtures/events?fixture=${fixtureId}`;
  //   return this.getRequestHandler(url, "getFixtureEvents");
  // }

  // // ✅ Склади команд у матчі
  // async getFixtureLineups(
  //   fixtureId: number
  // ): Promise<ApiResponse<any> | undefined> {
  //   const url = `${baseUrl}/fixtures/lineups?fixture=${fixtureId}`;
  //   return this.getRequestHandler(url, "getFixtureLineups");
  // }
}
