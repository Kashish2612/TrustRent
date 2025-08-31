import React from "react";
import { useNavigate } from "react-router-dom";
import { Box, Typography } from "@mui/material";

import Beltsander from '../Category/Beltsander.png';
import Hammers from '../Category/Hammers.jpg';
import Shovel from '../Category/Shovel.webp';
import Painttool from '../Category/Painttool.jpg';
import SocketOrRatchetSet from '../Category/SocketOrRatchetSet.jpg';
import Pipe from '../Category/Pipe.jpg';
import Vacuumcleaner from '../Category/Vacuumcleaner.webp';

const categoryCardStyle = {
  width: "190px",
  height: "180px",
  backgroundColor: "#fff",
  borderRadius: "16px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
  margin: "12px",
  transition: "transform 0.3s ease, box-shadow 0.3s ease",
  "&:hover": {
    transform: "translateY(-5px)",
    boxShadow: 6,
  },
};

function Tools() {
  const navigate = useNavigate();

  return (
    <Box sx={{ backgroundColor: "#f9f9f9", padding: "40px 20px" }}>
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", textAlign: "center" }}>
        <Typography
          variant="h4"
          sx={{
            fontSize: "2rem",
            fontWeight: 500,
            marginBottom: "10px",
            color: "#1f1f1f",
            textAlign: "left",
            fontFamily: "Times New Roman",
          }}
        >
          RENT TOOLS
        </Typography>
      </Box>

      <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        {/* First Row */}
        <Box sx={{ display: "flex", justifyContent: "center", flexWrap: "wrap" }}>
          <Box onClick={() => navigate('/tools/tbeltsander')} sx={categoryCardStyle}>
            <Box component="img" src={Beltsander} alt="Beltsander" sx={{ width: "130px", height: "130px", mb: "4px" }} />
            <Typography>Beltsander</Typography>
          </Box>

          <Box onClick={() => navigate('/tools/themmers')} sx={categoryCardStyle}>
            <Box component="img" src={Hammers} alt="Hemmers" sx={{ width: "130px", height: "130px", mb: "4px" }} />
            <Typography>Hemmers</Typography>
          </Box>

          <Box onClick={() => navigate('/tools/tgardening')} sx={categoryCardStyle}>
            <Box component="img" src={Shovel} alt="Shovel" sx={{ width: "130px", height: "130px", mb: "4px" }} />
            <Typography>Gardening & Landscaping</Typography>
          </Box>

          
        </Box>

        {/* Second Row */}
        <Box sx={{ display: "flex", justifyContent: "center", flexWrap: "wrap" }}>
          <Box onClick={() => navigate('/tools/tautomotive')} sx={categoryCardStyle}>
            <Box component="img" src={SocketOrRatchetSet} alt="Automotive Tools" sx={{ width: "130px", height: "130px", mb: "4px" }} />
            <Typography>Automotive Tools</Typography>
          </Box>
          {/* <Box onClick={() => navigate('/furniture/fchair')} sx={categoryCardStyle}>
            <Box component="img" src={Painttool} alt="Painting & Finishing Tools" sx={{ width: "130px", height: "130px", mb: "4px" }} />
            <Typography>Painting & Finishing Tools</Typography>
          </Box> */}

          <Box onClick={() => navigate('/tools/tplumbing')} sx={categoryCardStyle}>
            <Box component="img" src={Pipe} alt="Plumbing Tools" sx={{ width: "130px", height: "130px", mb: "4px" }} />
            <Typography>Plumbing Tools</Typography>
          </Box>

          {/* <Box onClick={() => navigate('/furniture/ftable')} sx={categoryCardStyle}>
            <Box component="img" src={Vacuumcleaner} alt="Cleaning Tools Deals" sx={{ width: "130px", height: "130px", mb: "4px" }} />
            <Typography>Cleaning Tools</Typography>
          </Box> */}
        </Box>
      </Box>
    </Box>
  );
}

export default Tools;
