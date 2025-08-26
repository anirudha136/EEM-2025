import React from "react";
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, TextField
} from "@mui/material";

const eventData = [
  { id: 1, constituency: "Patna", candidate: "Candidate A", type: "Rally", date: "2025-08-28", vst: "Team A", status: "Upcoming" },
  { id: 2, constituency: "Nalanda", candidate: "Party X", type: "Meeting", date: "2025-08-29", vst: "Team B", status: "In Progress" },
];

const EventList: React.FC = () => {
  const [filter, setFilter] = React.useState("");

  return (
    <TableContainer component={Paper}>
      <TextField
        fullWidth
        label="Filter by Candidate / Constituency"
        onChange={(e) => setFilter(e.target.value.toLowerCase())}
        style={{ margin: "10px" }}
      />
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Constituency</TableCell>
            <TableCell>Candidate/Party</TableCell>
            <TableCell>Type</TableCell>
            <TableCell>Date</TableCell>
            <TableCell>VST</TableCell>
            <TableCell>Status</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {eventData
            .filter(e =>
              e.candidate.toLowerCase().includes(filter) ||
              e.constituency.toLowerCase().includes(filter)
            )
            .map(e => (
              <TableRow key={e.id}>
                <TableCell>{e.constituency}</TableCell>
                <TableCell>{e.candidate}</TableCell>
                <TableCell>{e.type}</TableCell>
                <TableCell>{e.date}</TableCell>
                <TableCell>{e.vst}</TableCell>
                <TableCell>{e.status}</TableCell>
              </TableRow>
            ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default EventList;
