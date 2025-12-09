import { Box } from "@mui/material";
import { styled } from "@mui/system";

import { TableBody } from "./tableBody";
import { COLORS } from "../../constants";

import { ParcedFixturesType } from "../../App";

interface MatchesTableProps {
  data: ParcedFixturesType | null;
}

export function MatchesTable({ data }: MatchesTableProps) {
  return (
    <TableContainer>
      <TableHeader>
        <TableTitle>Matches</TableTitle>
        <Tab>All</Tab>
        <Tab>Live</Tab>
        <Tab>Selected</Tab>
      </TableHeader>
      <TableBody data={data} />
    </TableContainer>
  );
}

const Tab = styled(Box)({
  padding: "8px 16px",
  cursor: "pointer",
  border: `1px solid ${COLORS.borderColor}`,
  borderRadius: "4px",
});

const TableContainer = styled(Box)({
  width: "100%",
  maxWidth: "700px",
  height: "100%",
  minHeight: "20vh",
  padding: "16px",
  backgroundColor: COLORS.darkBlue3,
  color: COLORS.contentColor,
});

const TableHeader = styled(Box)({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "16px",
});

const TableTitle = styled("h2")({
  margin: 0,
  fontSize: "1.5rem",
});

const mockData = [
  {
    id: 1,
    leagueName: "Premier League",
    country: "England",
    matches: [
      {
        id: 1,
        homeTeam: "Crystall Pellas",
        awayTeam: "Manchester United",
        date: "2025-30-11",
        time: "15:00",
      },
      {
        id: 2,
        homeTeam: "Aston Villa",
        awayTeam: "Voolverhamton",
        date: "2025-30-11",
        time: "15:00",
      },
      {
        id: 3,
        homeTeam: "West Ham",
        awayTeam: "Liverpool",
        date: "2025-30-11",
        time: "15:00",
      },
    ],
  },
  {
    id: 2,
    leagueName: "La League",
    country: "Spain",
    matches: [
      {
        id: 1,
        homeTeam: "Sevilla",
        awayTeam: "Betis",
        date: "2025-30-11",
        time: "15:00",
      },
      {
        id: 2,
        homeTeam: "Girona",
        awayTeam: "Real Madrid",
        date: "2025-30-11",
        time: "15:00",
      },
      {
        id: 3,
        homeTeam: "Real Sociedad",
        awayTeam: "Villarreal",
        date: "2025-30-11",
        time: "15:00",
      },
    ],
  },
  {
    id: 3,
    leagueName: "Serie A",
    country: "Italy",
    matches: [
      {
        id: 1,
        homeTeam: "Roma",
        awayTeam: "Napoli",
        date: "2025-30-11",
        time: "15:00",
      },
      {
        id: 2,
        homeTeam: "Atalanta",
        awayTeam: "Fiorentina",
        date: "2025-30-11",
        time: "15:00",
      },
      {
        id: 3,
        homeTeam: "Piza",
        awayTeam: "Inter Milan",
        date: "2025-30-11",
        time: "15:00",
      },
    ],
  },
  {
    id: 1,
    leagueName: "Premier League",
    country: "England",
    matches: [
      {
        id: 1,
        homeTeam: "Crystall Pellas",
        awayTeam: "Manchester United",
        date: "2025-30-11",
        time: "15:00",
      },
      {
        id: 2,
        homeTeam: "Aston Villa",
        awayTeam: "Voolverhamton",
        date: "2025-30-11",
        time: "15:00",
      },
      {
        id: 3,
        homeTeam: "West Ham",
        awayTeam: "Liverpool",
        date: "2025-30-11",
        time: "15:00",
      },
    ],
  },
  {
    id: 2,
    leagueName: "La League",
    country: "Spain",
    matches: [
      {
        id: 1,
        homeTeam: "Sevilla",
        awayTeam: "Betis",
        date: "2025-30-11",
        time: "15:00",
      },
      {
        id: 2,
        homeTeam: "Girona",
        awayTeam: "Real Madrid",
        date: "2025-30-11",
        time: "15:00",
      },
      {
        id: 3,
        homeTeam: "Real Sociedad",
        awayTeam: "Villarreal",
        date: "2025-30-11",
        time: "15:00",
      },
    ],
  },
  {
    id: 3,
    leagueName: "Serie A",
    country: "Italy",
    matches: [
      {
        id: 1,
        homeTeam: "Roma",
        awayTeam: "Napoli",
        date: "2025-30-11",
        time: "15:00",
      },
      {
        id: 2,
        homeTeam: "Atalanta",
        awayTeam: "Fiorentina",
        date: "2025-30-11",
        time: "15:00",
      },
      {
        id: 3,
        homeTeam: "Piza",
        awayTeam: "Inter Milan",
        date: "2025-30-11",
        time: "15:00",
      },
    ],
  },
];
