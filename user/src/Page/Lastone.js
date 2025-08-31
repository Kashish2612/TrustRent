import React from 'react';
import {
  Handshake as HandshakeIcon,
  CalendarToday as CalendarTodayIcon,
  VerifiedUser as VerifiedUserIcon,
  SupportAgent as SupportAgentIcon,
} from "@mui/icons-material";
import {
  Box,
  Grid,
  Paper,
  Typography,
} from "@mui/material";

function Mainscreen() {
  const features = [
    {
      icon: <HandshakeIcon sx={{ fontSize: 40, color: "#1976d2" }} />,
      title: "Peer-to-Peer Rentals",
      description: "Rent anything directly from local owners.",
    },
    {
      icon: <CalendarTodayIcon sx={{ fontSize: 40, color: "#f57c00" }} />,
      title: "Flexible Booking",
      description: "Choose dates and durations that work for you.",
    },
    {
      icon: <VerifiedUserIcon sx={{ fontSize: 40, color: "#388e3c" }} />,
      title: "Verified Users",
      description: "All users and items are identity and quality checked.",
    },
    {
      icon: <SupportAgentIcon sx={{ fontSize: 40, color: "#d32f2f" }} />,
      title: "24/7 Support",
      description: "We’re here to help any time during your rental.",
    },
  ];

  return (
    <Box>
      {/* Features Section */}
      <Box sx={{ py: 6, px: { xs: 2, md: 6 }, mb: 1, backgroundColor: "#f9f9f9" }}>
        <Grid container spacing={4} justifyContent="center">
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Paper
                elevation={3}
                sx={{
                    width:"300px",
                  p: 3,
                  textAlign: "center",
                  borderRadius: 4,
                  backgroundColor: "#ffffff",
                  transition: "transform 0.3s",
                  ":hover": { transform: "translateY(-5px)", boxShadow: 6 },
                }}
              >
                <Box mb={2}>{feature.icon}</Box>
                <Typography variant="h6" sx={{ fontWeight: "bold", color: "#333" }}>
                  {feature.title}
                </Typography>
                <Typography variant="body2" sx={{ mt: 1, color: "#666" }}>
                  {feature.description}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}

export default Mainscreen;