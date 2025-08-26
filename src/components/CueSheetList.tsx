import React, { useState } from "react";
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, Button
} from "@mui/material";
import CueSheetViewer from "./CueSheetViewer";

const cueData = [
  { id: "E001", constituency: "Patna", cd: "CD12", description: "Rally Footage", status: "Uploaded" },
  { id: "E002", constituency: "Nalanda", cd: "CD07", description: "Meeting Recording", status: "Missing" },
];

const CueSheetList: React.FC = () => {
  const [selected, setSelected] = useState<any>(null);

  return (
    <>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Event ID</TableCell>
              <TableCell>Constituency</TableCell>
              <TableCell>CD Number</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>View</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {cueData.map(sheet => (
              <TableRow key={sheet.id}>
                <TableCell>{sheet.id}</TableCell>
                <TableCell>{sheet.constituency}</TableCell>
                <TableCell>{sheet.cd}</TableCell>
                <TableCell>{sheet.status}</TableCell>
                <TableCell>
                  <Button variant="outlined" onClick={() => setSelected(sheet)}>View</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <CueSheetViewer open={!!selected} onClose={() => setSelected(null)} sheet={selected} />
    </>
  );
};

export default CueSheetList;
