import React from "react";
import CueSheetList from "../components/CueSheetList";
import { Container, Typography } from "@mui/material";

const CueSheets: React.FC = () => {
  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        Cue Sheets & Video Management
      </Typography>
      <CueSheetList />
    </Container>
  );
};

export default CueSheets;
