import { DataGrid } from "../../components";
import { Country, LeaguesListItem } from "../../api";
import { Header } from "./header";

import { Box, styled } from "@mui/material";
import React from "react";

interface DataGridViewProps {
  setCurrentLeague: React.Dispatch<React.SetStateAction<number | null>>;
  leagues: LeaguesListItem[] | null | undefined;
  countries: Country[];
}

export function DataGridView({
  setCurrentLeague,
  leagues,
  countries,
}: DataGridViewProps) {
  return (
    <Container>
      <Header
        countries={countries}
        leagues={leagues}
        setCurrentLeague={setCurrentLeague}
      />
      <DataGrid rowData={leagues} />
    </Container>
  );
}

const Container = styled(Box)({
  maxWidth: "80%",
  minWidth: "50%",
  width: "100%",
  backgroundColor: "#eee",
});
