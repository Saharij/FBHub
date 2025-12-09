import { Box, Typography, Divider, styled } from "@mui/material";
import { COLORS } from "../../constants";
import { Fixture } from "../../api/fixture";

export function MatchRow({
  match,
}: {
  match:
    | Fixture
    | {
        id: number;
        homeTeam: string;
        awayTeam: string;
        date: string;
        time: string;
      };
}) {
  const time =
    match instanceof Object && "fixture" in match
      ? new Date(match.fixture.date).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })
      : match.time;

  const homeTeam =
    match instanceof Object && "teams" in match
      ? match.teams.home.name
      : match.homeTeam;

  const awayTeam =
    match instanceof Object && "teams" in match
      ? match.teams.away.name
      : match.awayTeam;

  return (
    <MatchRowContainer>
      <TimeContainer>
        <Column>{time}</Column>
      </TimeContainer>

      <Divider
        sx={{ borderColor: COLORS.borderColor }}
        orientation="vertical"
        flexItem
        variant="middle"
      />

      <TeamsContainer>
        <Column>
          <span>{homeTeam}</span>
          <span>{awayTeam}</span>
        </Column>
        <Column sx={{ minWidth: "42px" }}>
          <Typography fontWeight="bold">1</Typography>
          <Typography fontWeight="bold">1</Typography>
        </Column>
      </TeamsContainer>

      <Divider
        sx={{ borderColor: COLORS.borderColor }}
        orientation="vertical"
        flexItem
        variant="middle"
      />

      <Odds>
        <Column>
          <Typography fontSize="12px">1.65</Typography>
          <Typography fontSize="12px">4.55</Typography>
        </Column>
      </Odds>
    </MatchRowContainer>
  );
}

const MatchRowContainer = styled(Box)({
  display: "flex",
  justifyContent: "space-between",
  gap: "16px",
  padding: "0 16px",
  border: `1px solid ${COLORS.borderColor}`,
  borderRadius: "4px",
  minWidth: "400px",
  fontSize: "14px",
});

const Column = styled(Box)({
  display: "flex",
  justifyContent: "center",
  flexDirection: "column",
  gap: "4px",
});

const TimeContainer = styled(Box)({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  minWidth: "100px",
});

const TeamsContainer = styled(Box)({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  minWidth: "250px",
  width: "100%",
});

const Odds = styled(Box)({
  display: "flex",
  justifyContent: "end",
  minWidth: "100px",
});
