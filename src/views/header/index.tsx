import React, { useState } from "react";
import { Typography, styled, Button, Box } from "@mui/material";

import logo from "../../assets/images/fbhublogo.png";
import { COLORS } from "../../constants";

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
      <LogoContainer>
        <img src={logo} alt="Football Hub Logo" width="40" height="40" />
        <Typography component="h1" color="white">
          Football Hub
        </Typography>
      </LogoContainer>
      <TabsContainer>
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
      </TabsContainer>
    </HeaderContainer>
  );
}

const HeaderContainer = styled("header")({
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: "15px 60px 10px",
  boxSizing: "border-box",
  backgroundColor: COLORS.darkBlue1,
  zIndex: 100,
});

const LogoContainer = styled(Box)({
  display: "flex",
  alignItems: "center",
  gap: "8px",
  marginRight: "auto",
});

const TabsContainer = styled(Box)({
  display: "flex",
  gap: "16px",
});
