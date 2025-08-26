import React from "react";
import EventForm from "../components/EventForm";
import { Container, Typography } from "@mui/material";

const EventManagement: React.FC = () => {
  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        Add / Manage Events
      </Typography>
      <EventForm />
    </Container>
  );
};

export default EventManagement;
