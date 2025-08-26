import React from "react";
import EventCalendar from "../components/EventCalender";
import EventList from "../components/EventList";
import RealTimeFeed from "../components/RealTimeFeed";
import { Typography, Paper, Box, Container } from "@mui/material";

const Dashboard: React.FC = () => {
  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" component="h1" sx={{ 
          fontWeight: 'bold', 
          color: '#1877f2',
          textAlign: 'center',
          mb: 2
        }}>
          Event Management Dashboard
        </Typography>
        <Typography variant="h6" sx={{ 
          textAlign: 'center', 
          color: '#65676b',
          fontWeight: 'normal'
        }}>
          Monitor and manage all election events in real-time
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3 }}>
        {/* Left Column - Main Content */}
        <Box sx={{ flex: '1 1 0%', minWidth: 0 }}>
          <Paper elevation={2} sx={{ p: 3, mb: 3, borderRadius: 2 }}>
            <Typography variant="h5" sx={{ mb: 2, fontWeight: 'bold', color: '#1c1e21' }}>
              📅 Event Calendar
            </Typography>
            <EventCalendar />
          </Paper>

          <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h5" sx={{ mb: 2, fontWeight: 'bold', color: '#1c1e21' }}>
              📋 Recent Events
            </Typography>
            <EventList />
          </Paper>
        </Box>

        {/* Right Column - Sidebar */}
        <Box sx={{ 
          flex: { xs: '1 1 100%', md: '0 0 400px' }, 
          minWidth: 0 
        }}>
          <Paper elevation={2} sx={{ 
            p: 3, 
            borderRadius: 2, 
            position: 'sticky', 
            top: 20 
          }}>
            <Typography variant="h5" sx={{ mb: 2, fontWeight: 'bold', color: '#1c1e21' }}>
              🔴 Live Feed
            </Typography>
            <RealTimeFeed />
          </Paper>
        </Box>
      </Box>
    </Container>
  );
};

export default Dashboard;
