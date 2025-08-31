import React from "react";
import { Box } from "@mui/material";

function Dashboard({ drawerOpen }) {
  const drawerWidth = 250;

  return (
    <Box
      sx={{
        transition: "margin 0.3s ease",
        marginLeft: drawerOpen ? `${drawerWidth}px` : '0px',
        padding: 3,
      }}
    >
      <h1>Dashboard Content</h1>
    </Box>
  );
}

export default Dashboard;
