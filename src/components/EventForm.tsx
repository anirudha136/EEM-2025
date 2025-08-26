import React, { useState } from "react";
import {
  TextField, Button, MenuItem, Autocomplete, Paper, Typography, Box
} from "@mui/material";

const eventTypes = ["Public Meeting", "Rally", "Procession", "Nomination Filing"];
const constituencies = ["Patna", "Gaya", "Nalanda"];
const vstTeams = ["Team A", "Team B", "Team C"];

const EventForm: React.FC = () => {
  const [formData, setFormData] = useState({
    constituency: "",
    candidate: "",
    eventType: "",
    location: "",
    date: "",
    time: "",
    vstTeam: [] as string[],
  });

  const handleSubmit = () => {
    console.log("New Event:", formData);
    alert("Event Created & VST Notified!");
  };

  return (
    <Paper elevation={2} sx={{ p: 4, borderRadius: 2 }}>
      <Box sx={{ mb: 3, textAlign: 'center' }}>
        <Typography variant="h4" sx={{ 
          fontWeight: 'bold', 
          color: '#1877f2',
          mb: 1
        }}>
          Create New Event
        </Typography>
        <Typography variant="body1" sx={{ color: '#65676b' }}>
          Schedule and manage election events
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
          <Box sx={{ flex: '1 1 300px', minWidth: 0 }}>
            <TextField
              select fullWidth label="Constituency"
              value={formData.constituency}
              onChange={(e) => setFormData({ ...formData, constituency: e.target.value })}
            >
              {constituencies.map(c => <MenuItem key={c} value={c}>{c}</MenuItem>)}
            </TextField>
          </Box>
          
          <Box sx={{ flex: '1 1 300px', minWidth: 0 }}>
            <Autocomplete
              freeSolo options={["Candidate A", "Candidate B", "Party X", "Party Y"]}
              renderInput={(params) => <TextField {...params} label="Candidate/Party" />}
              onInputChange={(_, value) => setFormData({ ...formData, candidate: value })}
            />
          </Box>
        </Box>
        
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
          <Box sx={{ flex: '1 1 300px', minWidth: 0 }}>
            <TextField
              select fullWidth label="Event Type"
              value={formData.eventType}
              onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
            >
              {eventTypes.map(et => <MenuItem key={et} value={et}>{et}</MenuItem>)}
            </TextField>
          </Box>
          
          <Box sx={{ flex: '1 1 300px', minWidth: 0 }}>
            <TextField 
              fullWidth label="Location"
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            />
          </Box>
        </Box>
        
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
          <Box sx={{ flex: '1 1 300px', minWidth: 0 }}>
            <TextField
              type="date" fullWidth label="Date"
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            />
          </Box>
          
          <Box sx={{ flex: '1 1 300px', minWidth: 0 }}>
            <TextField
              type="time" fullWidth label="Time"
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
            />
          </Box>
        </Box>
        
        <Box sx={{ flex: '1 1 100%' }}>
          <Autocomplete
            multiple options={vstTeams}
            renderInput={(params) => <TextField {...params} label="Assign VST Team" />}
            onChange={(_, value) => setFormData({ ...formData, vstTeam: value })}
          />
        </Box>
        
        <Box sx={{ textAlign: 'center', pt: 2 }}>
          <Button 
            variant="contained" 
            onClick={handleSubmit}
            sx={{ 
              px: 4, 
              py: 1.5, 
              fontSize: '1.1rem',
              fontWeight: 'bold',
              borderRadius: 2,
              backgroundColor: '#1877f2',
              '&:hover': {
                backgroundColor: '#166fe5'
              }
            }}
          >
            Create Event
          </Button>
        </Box>
      </Box>
    </Paper>
  );
};

export default EventForm;
