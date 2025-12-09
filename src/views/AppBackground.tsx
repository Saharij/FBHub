import { Box, styled } from "@mui/material";
import banner from "../assets/images/banner.jpg";

export function AppBackground({ children }: { children?: React.ReactNode }) {
  return (
    <AppWrapper>
      <BannerImage src={banner} alt="Background" />
      {children}
    </AppWrapper>
  );
}

const AppWrapper = styled("div")({
  position: "relative",
  minHeight: "100vh",
  width: "100%",
  overflow: "hidden",
});

const BannerImage = styled("img")({
  position: "absolute",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  objectFit: "cover",
  zIndex: -1,
});
