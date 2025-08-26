import React, { useState, useEffect } from "react";
import { 
  Box, 
  Typography, 
  Avatar, 
  Chip, 
  Paper,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Divider
} from "@mui/material";
import { styled } from "@mui/material/styles";

const MarqueeContainer = styled(Box)({
  overflow: 'hidden',
  position: 'relative',
  height: '400px',
});

const MarqueeContent = styled(Box)({
  animation: 'marquee 20s linear infinite',
  '@keyframes marquee': {
    '0%': {
      transform: 'translateY(0)',
    },
    '100%': {
      transform: 'translateY(-50%)',
    },
  },
});

const LiveIndicator = styled(Box)({
  width: '8px',
  height: '8px',
  borderRadius: '50%',
  backgroundColor: '#ff4444',
  animation: 'pulse 2s infinite',
  '@keyframes pulse': {
    '0%': {
      boxShadow: '0 0 0 0 rgba(255, 68, 68, 0.7)',
    },
    '70%': {
      boxShadow: '0 0 0 10px rgba(255, 68, 68, 0)',
    },
    '100%': {
      boxShadow: '0 0 0 0 rgba(255, 68, 68, 0)',
    },
  },
});

const feedData = [
  {
    id: 1,
    type: "Event Update",
    message: "Rally in Patna started successfully",
    time: "2 min ago",
    status: "Live",
    avatar: "🎯",
    color: "#4caf50"
  },
  {
    id: 2,
    type: "VST Alert",
    message: "Team A deployed to Gaya constituency",
    time: "5 min ago",
    status: "Deployed",
    avatar: "🚁",
    color: "#2196f3"
  },
  {
    id: 3,
    type: "Media Upload",
    message: "CD12 footage uploaded successfully",
    time: "8 min ago",
    status: "Complete",
    avatar: "📹",
    color: "#ff9800"
  },
  {
    id: 4,
    type: "Security Alert",
    message: "Crowd control needed at Nalanda rally",
    time: "12 min ago",
    status: "Urgent",
    avatar: "🚨",
    color: "#f44336"
  },
  {
    id: 5,
    type: "Event Update",
    message: "Public meeting in Patna concluded",
    time: "15 min ago",
    status: "Complete",
    avatar: "✅",
    color: "#4caf50"
  },
  {
    id: 6,
    type: "VST Alert",
    message: "Team B returning from Gaya",
    time: "18 min ago",
    status: "Returning",
    avatar: "🔄",
    color: "#9c27b0"
  }
];

const RealTimeFeed: React.FC = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <Box>
      {/* Header with live indicator */}
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <LiveIndicator sx={{ mr: 1 }} />
        <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#1c1e21' }}>
          Live Updates
        </Typography>
        <Chip 
          label="LIVE" 
          size="small" 
          sx={{ 
            ml: 'auto', 
            backgroundColor: '#ff4444', 
            color: 'white',
            fontWeight: 'bold',
            fontSize: '0.7rem'
          }} 
        />
      </Box>

      {/* Current time display */}
      <Paper elevation={1} sx={{ p: 2, mb: 2, backgroundColor: '#f8f9fa' }}>
        <Typography variant="body2" sx={{ textAlign: 'center', color: '#65676b' }}>
          {currentTime.toLocaleTimeString()}
        </Typography>
      </Paper>

      {/* Marquee feed */}
      <MarqueeContainer>
        <MarqueeContent>
          <List sx={{ p: 0 }}>
            {[...feedData, ...feedData].map((item, index) => (
              <React.Fragment key={`${item.id}-${index}`}>
                <ListItem sx={{ 
                  p: 1.5, 
                  borderRadius: 1, 
                  mb: 1,
                  backgroundColor: '#ffffff',
                  border: '1px solid #e4e6ea',
                  '&:hover': {
                    backgroundColor: '#f8f9fa',
                    borderColor: '#1877f2'
                  }
                }}>
                  <ListItemAvatar>
                    <Avatar sx={{ 
                      backgroundColor: item.color, 
                      width: 32, 
                      height: 32,
                      fontSize: '0.9rem'
                    }}>
                      {item.avatar}
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={
                      <Typography variant="body2" sx={{ fontWeight: 'bold', color: '#1c1e21' }}>
                        {item.type}
                      </Typography>
                    }
                    secondary={
                      <Box>
                        <Typography variant="body2" sx={{ color: '#65676b', mb: 0.5 }}>
                          {item.message}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <Typography variant="caption" sx={{ color: '#8e8e93' }}>
                            {item.time}
                          </Typography>
                          <Chip 
                            label={item.status} 
                            size="small" 
                            sx={{ 
                              backgroundColor: item.color, 
                              color: 'white',
                              fontSize: '0.6rem',
                              height: '20px'
                            }} 
                          />
                        </Box>
                      </Box>
                    }
                  />
                </ListItem>
                {index < feedData.length * 2 - 1 && <Divider sx={{ my: 1 }} />}
              </React.Fragment>
            ))}
          </List>
        </MarqueeContent>
      </MarqueeContainer>
    </Box>
  );
};

export default RealTimeFeed;
