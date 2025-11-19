import { useState, useMemo } from "react";
import { Box } from "@mui/material";
import { Dropdown } from "../../components";
import { prepareOptions } from "../../utils";
import { COLORS } from "../../constants";
import { Country, League, LeaguesListItem } from "../../api";
import { Option } from "../../components";
import { usePrepareLeaguesOptions } from "../../hooks/usePrepareLeaguesOptions";

interface HeaderProps {
  setCurrentLeague: React.Dispatch<React.SetStateAction<number | null>>;
  leagues: LeaguesListItem[] | null | undefined;
  countries: Country[];
}

export function Header({ setCurrentLeague, countries, leagues }: HeaderProps) {
  const countriesMap = new Map<string, Country>(
    countries.map((country) => [country.name, country])
  );
  const leaguesMap = new Map<string, League>(
    leagues?.map(({ league }) => [league.name, league]) || []
  );

  const [selectedLeague, setSelectedLeague] = useState<League[]>([]);
  const [selectedCountry, setSelectedCountry] = useState<Country[]>([]);

  const handleCountryChange = (value: Option[]) => {
    const newValue: Country[] = [];

    value.forEach((option) => {
      if (countriesMap.has(option.name)) {
        newValue.push(countriesMap.get(option.name)!);
      }
    });

    setSelectedCountry(newValue);
  };

  const handleLeagueChange = (value: Option[]) => {
    const newValue: League[] = [];
    console.log("value", value);
    value.forEach((option) => {
      if (leaguesMap.has(option.name)) {
        newValue.push(leaguesMap.get(option.name)!);
      }
    });

    const currL = Number(value[0]?.id);
    console.log("currL", currL);
    setSelectedLeague(newValue);
    setCurrentLeague(currL || null);
  };

  const countryOptions = useMemo(() => {
    const countryNames = countries.map(({ name, code }) => ({
      id: code,
      name,
    }));

    return prepareOptions(countryNames);
  }, [countries]);

  const leagueOptions = usePrepareLeaguesOptions({
    leagues,
    countries: selectedCountry,
  });

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "120px",

        backgroundColor: COLORS.mediumDarkBlue,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 20px",
        boxSizing: "border-box",
      }}
    >
      <Dropdown
        label="Country"
        options={countryOptions}
        onChange={handleCountryChange}
      />
      <Dropdown
        label="League"
        options={leagueOptions}
        onChange={handleLeagueChange}
      />
    </Box>
  );
}
