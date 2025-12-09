interface FixtureInfo {
  id: number;
  referee: string | null;
  timezone: string;
  date: string;
  timestamp: number;
  periods: {
    first: number | null;
    second: number | null;
  };
  venue: {
    id: number;
    name: string;
    city: string;
  };
  status: {
    long: string;
    short: string;
    elapsed: number | null;
    extra: any | null;
  };
}

interface Teams {
  home: {
    id: number;
    name: string;
    logo: string;
    winner: boolean | null;
  };
  away: {
    id: number;
    name: string;
    logo: string;
    winner: boolean | null;
  };
}

interface HomeAway {
  home: number | null;
  away: number | null;
}

export interface Fixture {
  fixture: FixtureInfo;
  league: {
    id: number;
    name: string;
    country: string;
    logo: string;
    flag: string;
    season: number;
    round: string;
    standings: boolean;
  };
  teams: Teams;
  goals: HomeAway;
  score: {
    halftime: HomeAway;
    fulltime: HomeAway;
    extratime: HomeAway;
    penalty: HomeAway;
  };
}

interface Paging {
  current: number;
  total: number;
}

interface Parameters {
  league: string;
  date: string;
  season: string;
}

export interface FixturesResponse {
  get: string;
  parameters: Parameters;
  errors: string[];
  results: number;
  paging: Paging;
  response: Fixture[];
  info: string;
}
