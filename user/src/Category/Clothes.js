import React from "react";
import { useNavigate } from "react-router-dom";
import { Box, Typography } from "@mui/material";

import Jodhpurimen from '../Category/Jodhpurimen.webp';
import Womenwear from '../Category/Womenwear.jpg';
import Kideswear from '../Category/Kideswear.avif';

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

function Clothes() {
  const navigate = useNavigate();

  return (
    <Box>
      <Box
        sx={{
         
          backgroundColor: "#f9f9f9",
          padding: "40px 20px",
        }}
      >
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
              fontWeight: 500,
              marginBottom: "10px",
              color: "#1f1f1f",
              textAlign: "left",
              fontFamily: "Times New Roman",
            }}
          >
            RENT CLOTHES
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* First Row */}
          <Box sx={{ display: "flex", justifyContent: "center", flexWrap: "wrap" }}>
            <Box onClick={() => navigate('/clothes/cwomen' )} sx={categoryCardStyle}>
              <Box component="img" src={Womenwear} alt="Women's Dresses" sx={{ width: "130px", height: "140px", mb: "4px" }} />
              <Typography>Women's Dresses</Typography>
            </Box>

            <Box onClick={() => navigate( '/clothes/cmenwear')} sx={categoryCardStyle}>
              <Box component="img" src={Jodhpurimen} alt="Men's Wear" sx={{ width: "130px", height: "140px", mb: "4px" }} />
              <Typography>Men's Wear</Typography>
            </Box>

            <Box onClick={() => navigate('/clothes/ckideswear')} sx={categoryCardStyle}>
              <Box component="img" src={Kideswear} alt="Kid's Wear" sx={{ width: "130px", height: "130px", mb: "4px" }} />
              <Typography>Kid's Wear</Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default Clothes;
