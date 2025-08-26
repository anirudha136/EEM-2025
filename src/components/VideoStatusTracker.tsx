import React from "react";
import { Chip, Stack } from "@mui/material";

const statuses = [
  { id: 1, file: "Rally_2025.mp4", status: "Uploaded" },
  { id: 2, file: "Meeting_2025.mp4", status: "In Progress" },
  { id: 3, file: "Nomination.mp4", status: "Missing" },
];

const getColor = (status: string) => {
  switch (status) {
    case "Uploaded": return "success";
    case "In Progress": return "warning";
    case "Missing": return "error";
    default: return "default";
  }
};

const VideoStatusTracker: React.FC = () => {
  return (
    <Stack spacing={2}>
      {statuses.map(s => (
        <Chip
          key={s.id}
          label={`${s.file} - ${s.status}`}
          color={getColor(s.status) as any}
        />
      ))}
    </Stack>
  );
};

export default VideoStatusTracker;
