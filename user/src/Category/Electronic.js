import React from "react";
import { useNavigate } from "react-router-dom";
import { Box, Typography } from "@mui/material";

import Phone from '../Category/Phone.jpg';
import Laptop from '../Category/Laptop.jpg';
import Smarttv from '../Category/Smarttv.jpeg'
import Camera from '../Category/Camera.jpg'
import Console from '../Category/Console.jpg';
import Drone from '../Category/Drone.jpg';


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

function Electronic() {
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
            RENT ELECTRONIC ITEM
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
            <Box onClick={() => navigate('/electronic/ephone')} sx={categoryCardStyle}>
              <Box component="img" src={Phone} alt="Phone" sx={{ width: "130px", height: "130px", mb: "4px" }} />
              <Typography>Phone</Typography>
            </Box>
            <Box onClick={() => navigate('/electronic/elaptop')} sx={categoryCardStyle}>
              <Box component="img" src={Laptop} alt="Laptop" sx={{ width: "130px", height: "130px", mb: "4px" }} />
              <Typography>Laptop</Typography>
            </Box>
            <Box onClick={() => navigate('/electronic/esmarttv')} sx={categoryCardStyle}>
              <Box component="img" src={Smarttv} alt="Smart Tv" sx={{ width: "130px", height: "130px", mb: "4px" }} />
              <Typography>Smart Tv</Typography>
            </Box>
          </Box>

          {/* Second Row */}
          <Box sx={{ display: "flex", justifyContent: "center", flexWrap: "wrap" }}>
            <Box onClick={() => navigate('/electronic/egamingconsole')} sx={categoryCardStyle}>
              <Box component="img" src={Console} alt="Gaming Console" sx={{ width: "130px", height: "130px", mb: "4px" }} />
              <Typography>Gaming Console</Typography>
            </Box>
            
            <Box onClick={() => navigate('/electronic/ecamera')} sx={categoryCardStyle}>
              <Box component="img" src={Camera} alt="Console" sx={{ width: "130px", height: "130px", mb: "4px" }} />
              <Typography>Camera</Typography>
            </Box>



            <Box onClick={() => navigate('/electronic/edrone')} sx={categoryCardStyle}>
              <Box component="img" src={Drone} alt="Drone" sx={{ width: "140px", height: "130px", mb: "4px" }} />
              <Typography>Drone</Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default Electronic;

// import React, { useEffect, useState } from "react";
// import { db } from "../Config/Firebase-config";
// import { collection, getDocs } from "firebase/firestore";
// import {
//   Grid,
//   Card,
//   CardContent,
//   CardMedia,
//   Typography,
//   Box,
//   Paper,
//   Chip
// } from "@mui/material";

// const ElectronicList = () => {
//   const [items, setItems] = useState([]);

//   useEffect(() => {
//     const fetchElectronicItems = async () => {
//       try {
//         const snapshot = await getDocs(collection(db, "electronic"));
//         const list = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
//         setItems(list);
//       } catch (error) {
//         console.error("Error fetching electronic items:", error);
//       }
//     };

//     fetchElectronicItems();
//   }, []);

//   return (
//     <Box sx={{ mt: 10, px: 4 }}>
//       <Typography variant="h4" gutterBottom>
//         Electronic Items for Sale
//       </Typography>
//       <Grid container spacing={3}>
//         {items.map((item) => (
//           <Grid item xs={12} sm={6} md={4} key={item.id}>
//             <Card elevation={4}>
//               {item.image && (
//                 <CardMedia
//                   component="img"
//                   height="200"
//                   image={item.image}
//                   alt={item.brandModel || "Electronic Item"}
//                 />
//               )}
//               <CardContent>
//                 <Typography variant="h6" fontWeight="bold">
//                   {item.brandModel || "Unnamed Device"}
//                 </Typography>
//                 <Typography variant="body2" gutterBottom>
//                   {item.description || "No description provided."}
//                 </Typography>
//                 <Typography variant="body2">
//                   <strong>Type:</strong> {item.deviceType || "N/A"}
//                 </Typography>
//                 <Typography variant="body2">
//                   <strong>OS:</strong> {item.os || "N/A"}
//                 </Typography>
//                 <Typography variant="body2">
//                   <strong>Battery Health:</strong> {item.batteryHealth || "N/A"}
//                 </Typography>
//                 <Typography variant="body2">
//                   <strong>Accessories:</strong> {item.accessories || "N/A"}
//                 </Typography>
//                 <Typography variant="body2" mt={1}>
//                   <strong>Location:</strong> {item.location || "N/A"}
//                 </Typography>

//                 <Box mt={1}>
//                   <Typography variant="subtitle2" color="text.secondary">
//                     Owner: {item.name || "N/A"}
//                   </Typography>
//                   <Typography variant="subtitle2" color="text.secondary">
//                     Phone: {item.number || "N/A"}
//                   </Typography>
//                   <Typography variant="subtitle2" color="text.secondary">
//                     Email: {item.email || "N/A"}
//                   </Typography>
//                   <Typography variant="subtitle2" color="text.secondary">
//                     City: {item.city || "N/A"} | Pincode: {item.pincode || "N/A"}
//                   </Typography>
//                 </Box>

//                 <Box mt={2} display="flex" flexWrap="wrap" gap={1}>
//                   {item.deliveryOptions?.pickup && <Chip label="Pickup" />}
//                   {item.deliveryOptions?.courier && <Chip label="Courier" />}
//                   {item.deliveryOptions?.ownerDelivery && <Chip label="Owner Delivery" />}
//                   {item.securityDeposit && <Chip color="warning" label="Security Deposit Required" />}
//                 </Box>
//               </CardContent>
//             </Card>
//           </Grid>
//         ))}
//       </Grid>
//     </Box>
//   );
// };

// export default ElectronicList;
