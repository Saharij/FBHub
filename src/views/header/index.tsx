import React, { useState } from "react";
import { Typography, styled, Button } from "@mui/material";

const Tabs = {
  GENERAL_INFO: {
    id: 1,
    name: "General Info",
  },
  FIXTURES: { id: 2, name: "Fixtures" },
};

interface HeaderProps {
  setSelectedTab: React.Dispatch<React.SetStateAction<number>>;
}

export function Header({ setSelectedTab }: HeaderProps) {
  const [tab, setTab] = useState<number>(1);

  const handleSelectTab = (tab: number) => {
    setTab(tab);
    setSelectedTab(tab);
  };
  return (
    <HeaderContainer>
      <Typography component="h1" color="white">
        Footballers
      </Typography>
      <Button
        variant={tab === Tabs.GENERAL_INFO.id ? "outlined" : "contained"}
        onClick={() => handleSelectTab(Tabs.GENERAL_INFO.id)}
      >
        {Tabs.GENERAL_INFO.name}
      </Button>
      <Button
        variant={tab === Tabs.FIXTURES.id ? "outlined" : "contained"}
        onClick={() => handleSelectTab(Tabs.FIXTURES.id)}
      >
        {Tabs.FIXTURES.name}
      </Button>
    </HeaderContainer>
  );
}

const HeaderContainer = styled("header")({
  width: "100%",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  marginBottom: "40px",
  boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
});
