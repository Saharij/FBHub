import React, { useEffect, useMemo, useRef, useState } from "react";
import "./App.css";

import { DataGridView, AppBackground } from "./views";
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
import { FootballFixturesApi } from "./api/newVapi";

function App() {
  const isFirstRender = useRef(true);
  const [selectedTab, setSelectedTab] = useState<number>(1);
  const [leagues, setLeagues] = useState<LeaguesListItem[] | null | undefined>(
    null
  );
  const [currentLeague, setCurrentLeague] = useState<number | null>(null);
  const [countries, setCountries] = useState<Country[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [fixtures, setFixtures] = useState<any[]>([]);

  const api = useMemo(() => new footballApi(), []);
  const FixturesAPI = new FootballFixturesApi();

  const loadFixtures = async () => {
    console.log("currentLeague", currentLeague);
    if (currentLeague === null) {
      return;
    }
    console.log("loading");

    const fixturesRes: ApiResponse<any[]> | undefined =
      await FixturesAPI.getFixturesByLeague(currentLeague);
    setFixtures(fixturesRes?.response || []);
  };

  console.log("fixtures", fixtures);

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
    <AppBackground>
      <AppContainer>
        <Header setSelectedTab={setSelectedTab} />
        <Button variant="outlined" onClick={loadFixtures}>
          Load Fixtures
        </Button>
        <Box
          sx={{
            width: "100%",
            height: "100%",
            backgroundColor: COLORS.darkBlue2,
          }}
        >
          <DataGridView
            setCurrentLeague={setCurrentLeague}
            leagues={leagues}
            countries={countries}
          />
        </Box>
      </AppContainer>
    </AppBackground>
  );
}

const AppContainer = styled(Box)({
  position: "relative",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  width: "100%",
  height: "100%",
  padding: "40px 60px",
  backgroundColor: "rgba(16, 26, 49, 0.5)",
  boxSizing: "border-box",
  zIndex: 1,
});

export default App;
