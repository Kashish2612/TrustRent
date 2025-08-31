import React from "react";
import { useNavigate } from "react-router-dom";
import { Box, Typography } from "@mui/material";

import VCar from '../Category/VCar.png';
import Scooter from '../Category/Scooter.jpg';
import Bike from '../Category/Bike.jpg';
import Bicycle from '../Category/Bicycle.jpg';
import van from '../Category/van.avif';
import Truck from '../Category/Truck.jpg';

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
  cursor: "pointer",
  "&:hover": {
    transform: "scale(1.05)",
    boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
  },
};

function Vehicales() {
  const navigate = useNavigate();

  return (
    <Box>
      <Box sx={{  backgroundColor: "#f9f9f9", padding: "40px 20px" }}>
        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", textAlign: "center" }}>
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
            RENT VEHICALES
          </Typography>
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          {/* First Row */}
          <Box sx={{ display: "flex", justifyContent: "center", flexWrap: "wrap" }}>
            <Box onClick={() => navigate('/vehicales/vcar')} sx={categoryCardStyle}>
              <Box component="img" src={VCar} alt="Car" sx={{ width: "130px", mb: "4px" }} />
              <Typography>Car</Typography>
            </Box>
            <Box onClick={() => navigate('/vehicales/vbike')} sx={categoryCardStyle}>
              <Box component="img" src={Bike} alt="Bike" sx={{ width: "120px", mb: "4px" }} />
              <Typography>Bike</Typography>
            </Box>
            <Box onClick={() => navigate('/vehicales/vbicycle')} sx={categoryCardStyle}>
              <Box component="img" src={Bicycle} alt="Bicycle" sx={{ width: "135px", mb: "4px" }} />
              <Typography>Bicycle</Typography>
            </Box>
            <Box onClick={() => navigate('/vehicales/vscooter')} sx={categoryCardStyle}>
              <Box component="img" src={Scooter} alt="Scooter" sx={{ width: "120px", mb: "4px" }} />
              <Typography>Scooter</Typography>
            </Box>
          </Box>

          {/* Second Row */}
          <Box sx={{ display: "flex", justifyContent: "center", flexWrap: "wrap" }}>
            <Box onClick={() => navigate('/vehicales/Vvan')} sx={categoryCardStyle}>
              <Box component="img" src={van} alt="Van" sx={{ width: "120px", mb: "4px" }} />
              <Typography>Van</Typography>
            </Box>
            <Box onClick={() => navigate('/vehicales/vtruck')} sx={categoryCardStyle}>
              <Box component="img" src={Truck} alt="Truck" sx={{ width: "130px", mb: "4px" }} />
              <Typography>Truck</Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default Vehicales;
