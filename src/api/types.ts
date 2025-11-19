export interface Country {
  code: string;
  flag: string;
  name: string;
}

export interface League {
  id: number;
  type: string;
  name: string;
  logo: string;
}

export interface Season {
  year: number;
  start: string;
  end: string;
  current: boolean;
}

export interface LeaguesListItem {
  league: League;
  seasons: Season[];
  country: Country;
}

export interface Team {
  team: {
    id: number;
    name: string;
    code: string | null;
    country: string;
    founded: number | null;
    national: boolean;
    logo: string;
  };
  venue: {
    id: number | null;
    name: string;
    address: string;
    city: string;
    capacity: number | null;
    surface: string;
    image: string;
  };
}
