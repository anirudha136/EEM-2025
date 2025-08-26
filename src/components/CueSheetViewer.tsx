import React from "react";
import { Dialog, DialogTitle, DialogContent, Typography } from "@mui/material";

interface Props {
  open: boolean;
  onClose: () => void;
  sheet: any;
}

const CueSheetViewer: React.FC<Props> = ({ open, onClose, sheet }) => {
  if (!sheet) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Cue Sheet Details</DialogTitle>
      <DialogContent>
        <Typography><b>Event ID:</b> {sheet.id}</Typography>
        <Typography><b>Constituency:</b> {sheet.constituency}</Typography>
        <Typography><b>CD No:</b> {sheet.cd}</Typography>
        <Typography><b>Description:</b> {sheet.description}</Typography>
        <Typography><b>Status:</b> {sheet.status}</Typography>
      </DialogContent>
    </Dialog>
  );
};

export default CueSheetViewer;
