import { Box } from "@mui/material";
import { styled } from "@mui/system";

import { MatchRow } from "./matchRow";
import { COLORS } from "../../constants";
import { Fixture } from "../../api/fixture";

import { ParcedFixturesType } from "../../App";

interface TableBodyProps {
  data: ParcedFixturesType | null;
}

export function TableBody({ data }: TableBodyProps) {
  const preparedData = data ?? [];

  return (
    <Container>
      {preparedData!.map(([countryName, leaguesMap]) => {
        const leagues: [string, Fixture[]][] = Object.entries(leaguesMap);

        return (
          <Box key={countryName} mb={2}>
            <Header>{countryName}</Header>
            {leagues.map(([leagueName, matches]) => (
              <Box
                key={`${leagueName}_${countryName}`}
                gap="8px"
                display="flex"
                flexDirection="column"
              >
                <Header>{leagueName}</Header>

                {matches.map((item: Fixture) => (
                  <MatchRow key={item.fixture.id} match={item} />
                ))}
              </Box>
            ))}
          </Box>
        );
      })}
    </Container>
  );
}

const Container = styled(Box)({
  minHeight: "400px",
  overflowY: "auto",
});

const Header = styled(Box)({
  fontSize: "18px",
  padding: "4px 8px",
  borderRadius: "4px",
  marginBottom: "2px",
  backgroundColor: COLORS.mediumDarkBlue,
});
