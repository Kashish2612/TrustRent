import React from "react";
import { useNavigate } from "react-router-dom";
import { Box, Typography } from "@mui/material";

import Livingroom from '../Category/Livingroom.avif';
import Bedroom from '../Category/Bedroom.avif';
import chair from '../Category/chair.avif';
import Dining from '../Category/Dining.avif';
import Storeg from '../Category/Storeg.avif';
import Study from '../Category/Study.avif';
import Table from '../Category/Table.avif';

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

export default function Furniture() {
  const navigate = useNavigate();

  return (
    <Box>
      <Box sx={{ backgroundColor: "#f9f9f9", padding: "40px 20px" }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <Typography
            variant="h4"
            sx={{
              fontSize: "2rem",
              fontWeight: "500",
              marginBottom: "10px",
              color: "#1f1f1f",
              textAlign: "left",
              fontFamily: "Times New Roman",
            }}
          >
            RENT FURNITURE
          </Typography>
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          {/* First Row */}
          <Box sx={{ display: "flex", justifyContent: "center", flexWrap: "wrap" }}>
            <Box onClick={() => navigate('/furniture/flivingroom')} sx={categoryCardStyle}>
              <Box component="img" src={Livingroom} alt="Living Room" sx={{ width: "80px", mb: "4px" }} />
              <Typography>Living Room</Typography>
            </Box>
            <Box onClick={() => navigate('/furniture/fbedroom')} sx={categoryCardStyle}>
              <Box component="img" src={Bedroom} alt="Bedroom" sx={{ width: "80px", mb: "4px" }} />
              <Typography>Bedroom</Typography>
            </Box>
            <Box onClick={() => navigate('/furniture/fstoreg')} sx={categoryCardStyle}>
              <Box component="img" src={Storeg} alt="Storage" sx={{ width: "80px", mb: "4px" }} />
              <Typography>Storage</Typography>
            </Box>
            <Box onClick={() => navigate('/furniture/fstudy')} sx={categoryCardStyle}>
              <Box component="img" src={Study} alt="Study" sx={{ width: "80px", mb: "4px" }} />
              <Typography>Study</Typography>
            </Box>
          </Box>

          {/* Second Row */}
          <Box sx={{ display: "flex", justifyContent: "center", flexWrap: "wrap" }}>
            <Box onClick={() => navigate('/furniture/fchair')} sx={categoryCardStyle}>
              <Box component="img" src={chair} alt="Chairs" sx={{ width: "80px", mb: "4px" }} />
              <Typography>Chairs</Typography>
            </Box>
            <Box onClick={() => navigate('/furniture/fdining')} sx={categoryCardStyle}>
              <Box component="img" src={Dining} alt="Dining" sx={{ width: "80px", mb: "4px" }} />
              <Typography>Dining</Typography>
            </Box>
            <Box onClick={() => navigate('/furniture/ftable')} sx={categoryCardStyle}>
              <Box component="img" src={Table} alt="Best Deals" sx={{ width: "80px", mb: "4px" }} />
              <Typography>Table</Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
