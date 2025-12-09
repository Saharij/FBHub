import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import "./App.css";

import { DataGridView, AppBackground, MatchesTable } from "./views";
import {
  ApiResponse,
  Country,
  footballApi,
  LeaguesListItem,
  Team,
} from "./api";
import { Box, Button, styled } from "@mui/material";
import { COLORS } from "./constants";

import { Header } from "./views";
import { Fixture, FixturesApi, FixturesResponse } from "./api/fixture";

const leagueToLoadFixtures = 39; // England Premier League
const interestedCountries = [
  "England",
  "Spain",
  "Germany",
  "Italy",
  "France",
  "Netherlands",
  "Portugal",
  "Ukraine",
  "Turkey",
  "Belgium",
  "Denmark",
  "Scotland",
  "Cyprus",
  "Greece",
  "Ireland",
  "Norway",
  "Sweden",
  "Switzerland",
  "Poland",
  "Czech Republic",
  "Austria",
  "Azerbaijan",
  "Hungary",
] as const;

type InterestedCountry = (typeof interestedCountries)[number];
export type ParcedFixturesType = [
  InterestedCountry,
  Record<string, Fixture[]>
][];

function App() {
  const isFirstRender = useRef(true);
  const [selectedTab, setSelectedTab] = useState<number>(1);
  const [leagues, setLeagues] = useState<LeaguesListItem[] | null | undefined>(
    null
  );
  const [currentLeague, setCurrentLeague] = useState<number | null>(null);
  const [countries, setCountries] = useState<Country[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [fixtures, setFixtures] = useState<Fixture[] | null>(null);
  const [allFixtures, setAllFixtures] = useState<FixturesResponse | null>(null);

  const countryesWishListMap = useMemo(
    () => new Map(interestedCountries.map((c) => [c, true])),
    []
  );

  const api = useMemo(() => new footballApi(), []);
  const fixturesAPI = useMemo(() => new FixturesApi(), []);

  const loadFixtures = useCallback(async () => {
    const fixturesRes: Fixture[] | undefined =
      await fixturesAPI.getFixturesByLeague(leagueToLoadFixtures);

    setFixtures(fixturesRes || []);
  }, [fixturesAPI]);

  const loadAllFixtures = useCallback(async () => {
    const result: FixturesResponse | undefined =
      await fixturesAPI.getFixturesByDate();

    setAllFixtures(result || null);
  }, [fixturesAPI]);

  useEffect(() => {
    if (selectedTab === 2) {
      if (fixtures === null) {
        console.log("Loading live fixtures...");
        // loadFixtures();
        loadAllFixtures();
      }
    }
  }, [selectedTab, fixtures, loadFixtures, loadAllFixtures]);

  if (!!fixtures && !!allFixtures) {
    console.log("fixtures", fixtures);
    console.log("allFixtures", allFixtures);
  }

  const parsedFixtures: ParcedFixturesType | null = useMemo(() => {
    if (!allFixtures || !allFixtures.response) {
      return null;
    }

    const result: Partial<
      Record<InterestedCountry, Record<string, Fixture[]>>
    > = {};

    allFixtures.response.forEach((fixture) => {
      const country = fixture.league.country as InterestedCountry;
      const leagueName = fixture.league.name;

      if (countryesWishListMap.has(country)) {
        if (result[country]) {
          if (result[country]![leagueName]) {
            result[country]![leagueName].push(fixture);
          } else {
            result[country]![leagueName] = [fixture];
          }
        } else {
          result[country] = { [leagueName]: [fixture] };
        }
      }
    });

    return Object.entries(result) as ParcedFixturesType;
  }, [allFixtures, countryesWishListMap]);

  useEffect(() => {
    if (!isFirstRender) {
      return;
    }

    const leaguesLoading = async () => {
      const countriesRes: ApiResponse<Country[]> | undefined =
        await api.getCountries();
      setCountries(countriesRes?.response || []);

      const leaguesRes: ApiResponse<LeaguesListItem[]> | undefined =
        await api.getLeagues();
      setLeagues(leaguesRes?.response);
    };

    leaguesLoading();

    isFirstRender.current = false;
  }, [api]);

  console.log("selectedTab", selectedTab);

  return (
    <AppContainer>
      <Header setSelectedTab={setSelectedTab} />
      <ContentContainer>
        {selectedTab === 1 ? (
          <DataGridView
            setCurrentLeague={setCurrentLeague}
            leagues={leagues}
            countries={countries}
          />
        ) : (
          <MatchesTable data={parsedFixtures} />
        )}
      </ContentContainer>
    </AppContainer>
  );
}

const AppContainer = styled("div")({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  width: "100%",
  height: "100%",
  padding: "0 60px",
  backgroundColor: "rgba(16, 26, 49, 0.5)",
  boxSizing: "border-box",
  zIndex: 1,
});

const ContentContainer = styled(Box)({
  display: "flex",
  justifyContent: "center",
  width: "100%",
  height: "85%",
  overflowY: "auto",
  backgroundColor: COLORS.darkBlue2,
});

export default App;
