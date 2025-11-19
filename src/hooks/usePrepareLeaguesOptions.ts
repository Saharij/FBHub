import { useMemo } from "react";
import { prepareOptions } from "../utils";
import { Country, LeaguesListItem } from "../api";

interface UsePrepareLeaguesOptionsProps {
  leagues: LeaguesListItem[] | null | undefined;
  countries: Country[] | undefined;
}

export const usePrepareLeaguesOptions = ({
  leagues,
  countries,
}: UsePrepareLeaguesOptionsProps) => {
  return useMemo(() => {
    if (!leagues) {
      return [];
    }

    if (countries && countries.length > 0) {
      const countriesMap = new Map<string, Country>(
        countries.map((country) => [country.name, country])
      );

      const filteredLeagues = leagues.filter((item) =>
        countriesMap.has(item.country.name)
      );

      const leagueNames = filteredLeagues.map((item) => ({
        id: item.league.id,
        name: `${item.league.name} ${item.country.name}`,
      }));

      return prepareOptions(leagueNames);
    }

    const leagueNames = leagues.map((item) => ({
      id: item.league.id,
      name: `${item.league.name} ${item.country.name}`,
    }));

    return prepareOptions(leagueNames);
  }, [leagues, countries]);
};
