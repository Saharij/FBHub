// PredictionApiClient.ts
// import { ApiResponse } from "./football";

const today = new Date().toISOString().split("T")[0];

const token = "6437554d41msh4327637bb2afe19p138f34jsn78e38c02c31f";
const host = "football-prediction-api.p.rapidapi.com";
const predictionBaseUrl =
  "https://football-prediction-api.p.rapidapi.com/api/v2";

export interface PredictionItem {
  id: number;
  start_date: string;
  home_team: string;
  away_team: string;
  prediction: string;
  probabilities: Record<string, number>;
  odds?: Record<string, number>;
  federation?: string;
  competition_name?: string;
  is_expired?: boolean;
}

export interface PredictionDetail {
  competition_name: string;
  start_date: string;
  available_markets: string[];
  prediction_per_market: Record<
    string,
    {
      prediction: string;
      status: string;
      odds: Record<string, number | null>;
      probabilities: Record<string, number>;
    }
  >;
  is_expired: boolean;
  federation?: string;
  away_team?: string;
  home_team?: string;
}

export class PredictionApiClient {
  private async getRequestHandler<T>(
    url: string,
    logMsg: string
  ): Promise<T | undefined> {
    try {
      const res = await fetch(url, {
        headers: { "X-RapidAPI-Key": token, "X-RapidAPI-Host": host },
      });
      return await res.json();
    } catch (e) {
      console.error(`[PredictionApiClient.${logMsg}] Error:`, e);
      return undefined;
    }
  }

  // 1) Список прогнозів на найближчі матчі (±48h)
  async getPredictionsList(
    iso_date: string = today,
    market?: string,
    federation: string = "UEFA"
  ): Promise<{ data: PredictionItem[] } | undefined> {
    const params = new URLSearchParams();

    if (market) params.set("market", market);

    params.set("iso_date", iso_date);
    params.set("federation", federation);

    const url = `${predictionBaseUrl}/predictions${
      params.toString() ? `?${params}` : ""
    }`;
    return this.getRequestHandler(url, "getPredictionsList");
  }

  // 2) Деталі конкретного прогнозу (усі market'и)
  async getPredictionDetail(
    id: number
  ): Promise<{ data: PredictionDetail[] } | undefined> {
    const url = `${predictionBaseUrl}/predictions/${id}`;
    return this.getRequestHandler(url, "getPredictionDetail");
  }

  // 3) Performance stats: точність прогнозів
  async getPerformanceStats(
    market?: string,
    federation?: string
  ): Promise<{ data: any } | undefined> {
    const params = new URLSearchParams();
    if (market) params.set("market", market);
    if (federation) params.set("federation", federation);

    const url = `${predictionBaseUrl}/performance-stats${
      params.toString() ? `?${params}` : ""
    }`;
    return this.getRequestHandler(url, "getPerformanceStats");
  }

  // 4) Список федерацій
  async listFederations(): Promise<{ data: string[] } | undefined> {
    const url = `${predictionBaseUrl}/list-federations`;
    return this.getRequestHandler(url, "listFederations");
  }

  // 5) Список market’ів
  async listMarkets(): Promise<
    | { data: { all: string[]; allowed_for_your_subscription: string[] } }
    | undefined
  > {
    const url = `${predictionBaseUrl}/list-markets`;
    return this.getRequestHandler(url, "listMarkets");
  }

  // 6) Head-to-head статистика
  async getHeadToHead(id: number): Promise<{ data: any } | undefined> {
    const url = `${predictionBaseUrl}/head-to-head/${id}`;
    return this.getRequestHandler(url, "getHeadToHead");
  }

  // 7) Статистика home / away team leagues
  async getHomeLeagueStats(id: number): Promise<{ data: any } | undefined> {
    const url = `${predictionBaseUrl}/home-league-stats/${id}`;
    return this.getRequestHandler(url, "getHomeLeagueStats");
  }

  async getAwayLeagueStats(id: number): Promise<{ data: any } | undefined> {
    const url = `${predictionBaseUrl}/away-league-stats/${id}`;
    return this.getRequestHandler(url, "getAwayLeagueStats");
  }
}
