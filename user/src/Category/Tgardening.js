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
//   Button,
// } from "@mui/material";
// import { useNavigate } from "react-router-dom";

// const Tgardening = () => {
//   const [items, setItems] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchElectronicItems = async () => {
//       try {
//         const snapshot = await getDocs(collection(db, "Power"));
//         const list = snapshot.docs.map((doc) => ({
//           id: doc.id,
//           ...doc.data(),
//         }));
//         setItems(list);
//       } catch (error) {
//         console.error("Error fetching items:", error);
//       }
//     };

//     fetchElectronicItems();
//   }, []);

//   return (
//     <div style={{ marginTop: "100px" }}>
//       <Box sx={{ mt: 10, px: { xs: 2, sm: 3, md: 4 } }}>
//         <Typography variant="h4" gutterBottom>
//           Gardening Tools
//         </Typography>
//         <Grid container spacing={{ xs: 2, sm: 3 }}>
//           {items.map((item) => (
//             <Grid item xs={12} sm={6} md={4} key={item.id}>
//               <Card
//                 elevation={3}
//                 sx={{
//                   width: 320,
//                   height: 380,
//                   borderRadius: 3,
//                   overflow: "hidden",
//                   display: "flex",
//                   flexDirection: "column",
//                   justifyContent:"center",
//                   alignItems:"center",
//                   // textAlign:"center"
//                   marginLeft:"50px"
//                 }}
//               >
//                 {item.image && (
//                   <CardMedia
//                     component="img"
//                     height="180"
//                     image={item.image}
//                     alt={item.brandModel || "Tool Image"}
//                     sx={{ objectFit: "cover" }}
//                   />
//                 )}
//                 <CardContent
//                   sx={{
//                     flexGrow: 1,
//                     display: "flex",
//                     flexDirection: "column",
//                     justifyContent: "space-between",
//                   }}
//                 >
//                   <Box>
//                     <Typography variant="h6" fontWeight="bold" gutterBottom>
//                       {item.brandModel || "Tool"}
//                     </Typography>
//                     <Typography variant="body2" color="text.secondary">
//                       {item.description?.slice(0, 60) || "No description."}...
//                     </Typography>

//                     <Box mt={2}>
//                       <Typography variant="body2" fontWeight="500">
//                         <strong>Location:</strong> {item.city || "N/A"}
//                       </Typography>
//                       <Typography variant="body2">
//                         <strong>Owner:</strong> {item.name || "N/A"}
//                       </Typography>
//                     </Box>
//                   </Box>

//                   <Box mt={2}>
//                     <Button
//                       variant="outlined"
//                       fullWidth
//                       size="small"
//                       onClick={() =>
//                         navigate(`/tools/Gardeningdetail/${item.id}`)
//                       }
//                     >
//                       View Details
//                     </Button>
//                   </Box>
//                 </CardContent>
//               </Card>
//             </Grid>
//           ))}
//         </Grid>
//       </Box>

//       {/* Responsive styles */}
//       <style>{`
//         @media (max-width: 600px) {
//           .MuiCard-root {
//             height: auto !important;
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default Tgardening;
import React, { useEffect, useState } from "react";
import { db } from "../Config/Firebase-config";
import { collection, getDocs } from "firebase/firestore";
import {
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  Chip,Button
} from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";


const Themmers = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const fetchElectronicItems = async () => {
      try {
        const snapshot = await getDocs(collection(db, "gardening"));
        const list = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setItems(list);
      } catch (error) {
        console.error("Error fetching electronic items:", error);
      }
    };

    fetchElectronicItems();
  }, []);

  return (
    <div style={{ marginTop: "100px" }}>
      <Box sx={{ mt: 10, px: 4 }}>
        <Typography variant="h4" gutterBottom>
          Tools Items for Sale
        </Typography>
        <Grid container spacing={3}>
          {items.map((item) => (
            <Grid item xs={12} sm={6} md={4} key={item.id}>
              <Card elevation={4}>
                {item.image && typeof item.image === "string" && (
                  <CardMedia
                    component="img"
                    height="200"
                    image={item.image}
                    alt={item.brandModel || "Electronic Item"}
                  />
                )}
                <CardContent>
                  <Typography variant="h6" fontWeight="bold">
                    {item.brandModel || "Unnamed Device"}
                  </Typography>
                  <Typography variant="body2" gutterBottom>
                    {item.description || "No description provided."}
                  </Typography>
                  <Typography variant="body2">
                    <strong>Category:</strong> {item.toolCategory || item.toolcategory || "N/A"}
                  </Typography>
                  <Typography variant="body2">
                    <strong>Power Source:</strong> {item.powersource || "N/A"}
                  </Typography>
                  <Typography variant="body2">
                    <strong>Voltage&Amps:</strong> {item.voltageAmps || item.voltageamps || "N/A"}
                  </Typography>
                  <Typography variant="body2">
                    <strong>Rent:</strong> {item.rent || item.rent || "N/A"}
                  </Typography>
                  <Typography variant="body2">
                    <strong>Battery Health:</strong> {item.batteryHealth || "N/A"}
                  </Typography>
                  <Typography variant="body2">
                    <strong>Accessories:</strong> {item.accessories || "N/A"}
                  </Typography>
                  <Typography variant="body2">
                                          <strong> Rent:</strong> {item.rent || "N/A"}
                                        </Typography>
                  <Typography variant="body2" mt={1}>
                    <strong>Location:</strong> {item.location || "N/A"}
                  </Typography>

                  <Box mt={1}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Owner: {item.name || "N/A"}
                    </Typography>
                    <Typography variant="subtitle2" color="text.secondary">
                      Phone: {item.number || "N/A"}
                    </Typography>
                    <Typography variant="subtitle2" color="text.secondary">
                      Email: {item.email || "N/A"}
                    </Typography>
                    <Typography variant="subtitle2" color="text.secondary">
                      City: {item.city || "N/A"} | Pincode: {item.pincode || "N/A"}
                    </Typography>
                  </Box>

                  <Box mt={2} display="flex" flexWrap="wrap" gap={1}>
                    {item.deliveryOptions?.pickup && <Chip label="Pickup" />}
                    {item.deliveryOptions?.courier && <Chip label="Courier" />}
                    {item.deliveryOptions?.ownerDelivery && <Chip label="Owner Delivery" />}
                    {item.securityDeposit && <Chip  label="Security Deposit Required" />}
                  </Box>
                </CardContent>
                 <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    px: 2,
                    pb: 2,
                  }}
                >
                  <FavoriteBorderIcon
                    sx={{
                      fontSize: "30px",

                      cursor: "pointer",
                      color: "grey.600",
                      transition: "transform 0.3s ease, ",
                      "&:hover": {
                        transform: "translateY(-5px)",
                      },
                    }}
                  />
                  <Button variant="contained" color="primary">
                    Add To Cart
                  </Button>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </div>
  );
};

export default Themmers;
