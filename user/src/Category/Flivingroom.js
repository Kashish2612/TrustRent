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
//   Chip,
//   Button
// } from "@mui/material";
// import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";


// const Flivingroom = () => {
//   const [items, setItems] = useState([]);

//   useEffect(() => {
//     const fetchElectronicItems = async () => {
//       try {
//         const snapshot = await getDocs(collection(db, "livingroom"));
//         const list = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
//         setItems(list);
//       } catch (error) {
//         console.error("Error fetching electronic items:", error);
//       }
//     };
//     fetchElectronicItems();
//   }, []);

//   // ✅ Return the Fur() component here
//   return Fur();

//   function Fur() {
//     return (
//       <div style={{ marginTop: "100px" }}>
//         <Box sx={{ mt: 10, px: 4 }}>
//           <Typography variant="h4" gutterBottom>
//             Furniture Items for Sale
//           </Typography>
//           <Grid container spacing={3}>
//             {items.map((item) => (
//               <Grid item xs={12} sm={6} md={4} key={item.id}>
//                 <Card elevation={4}>
//                   {item.image && (
//                     <CardMedia
//                       component="img"
//                       height="200"
//                       image={item.image}
//                       alt={item.material || "Electronic Item"}
//                     />
//                   )}
//                   <CardContent>
//                     <Typography variant="h6" fontWeight="bold">
//                       {item.material || "Unnamed Device"}
//                     </Typography>
//                     <Typography variant="body2" gutterBottom>
//                       {item.description || "No description provided."}
//                     </Typography>
//                     <Typography variant="body2">
//                       <strong>Type:</strong> {item.furnituretype || "N/A"}
//                     </Typography>
                    
//                     <Typography variant="body2">
//                       <strong>Color:</strong> {item.finishColor || "N/A"}
//                     </Typography>
//                     <Typography variant="body2">
//                       <strong>Accessories:</strong> {item.accessories || "N/A"}
//                     </Typography>
//                     <Typography variant="body2">
//                                             <strong> Rent:</strong> {item.rent || "N/A"}
//                                           </Typography>
//                     <Typography variant="body2" mt={1}>
//                       <strong>Location:</strong> {item.location || "N/A"}
//                     </Typography>

//                     <Box mt={1}>
//                       <Typography variant="subtitle2" color="text.secondary">
//                         Owner: {item.name || "N/A"}
//                       </Typography>
//                       <Typography variant="subtitle2" color="text.secondary">
//                         Phone: {item.number || "N/A"}
//                       </Typography>
//                       <Typography variant="subtitle2" color="text.secondary">
//                         Email: {item.email || "N/A"}
//                       </Typography>
//                       <Typography variant="subtitle2" color="text.secondary">
//                         City: {item.city || "N/A"} | Pincode: {item.pincode || "N/A"}
//                       </Typography>
//                     </Box>

//                     <Box mt={2} display="flex" flexWrap="wrap" gap={1}>
//                       {item.deliveryOptions?.pickup && <Chip label="Pickup" />}
//                       {item.deliveryOptions?.courier && <Chip label="Courier" />}
//                       {item.deliveryOptions?.ownerDelivery && <Chip label="Owner Delivery" />}
//                       {item.securityDeposit && (
//                         <Chip  label="Security Deposit Required" />
//                       )}
//                     </Box>
//                   </CardContent>
//                    <Box
//                                     sx={{
//                                       display: "flex",
//                                       justifyContent: "space-between",
//                                       alignItems: "center",
//                                       px: 2,
//                                       pb: 2,
//                                     }}
//                                   >
//                                     <FavoriteBorderIcon
//                                       sx={{
//                                         fontSize: "30px",
                  
//                                         cursor: "pointer",
//                                         color: "grey.600",
//                                         transition: "transform 0.3s ease, ",
//                                         "&:hover": {
//                                           transform: "translateY(-5px)",
//                                         },
//                                       }}
//                                     />
//                                     <Button variant="contained" color="primary">
//                                       Add To Cart
//                                     </Button>
//                                   </Box>
//                 </Card>
//               </Grid>
//             ))}
//           </Grid>
//         </Box>
//       </div>
//     );
//   }
// };

// export default Flivingroom;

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
  Chip,
  Button,
  IconButton,
} from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

const Flivingroom = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const fetchElectronicItems = async () => {
      try {
        const snapshot = await getDocs(collection(db, "livingroom"));
        const list = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setItems(list);
      } catch (error) {
        console.error("Error fetching electronic items:", error);
      }
    };
    fetchElectronicItems();
  }, []);

  return Fur();

  function Fur() {
    return (
      <div style={{ paddingTop: "100px" }}>
        <Box sx={{ px: 4 }}>
          <Typography variant="h4" gutterBottom fontWeight="bold">
            All Available Items
          </Typography>
          <Grid container spacing={3}>
            {items.map((item) => (
              <Grid item xs={12} sm={6} md={4} key={item.id}>
                <Card
                  sx={{
                    borderRadius: 3,
                    boxShadow: "0 2px 12px rgba(0, 0, 0, 0.1)",
                    overflow: "hidden",
                    position: "relative",
                    height: "100%",
                    width:"320px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  {item.image && (
                    <CardMedia
                      component="img"
                      height="200"
                      image={item.image}
                      alt={item.material || "Furniture Item"}
                      sx={{ objectFit: "cover" }}
                    />
                  )}
                  <CardContent sx={{ paddingBottom: 0 }}>
                    <Typography
                      variant="h6"
                      fontWeight="bold"
                      textTransform="capitalize"
                    >
                      {item.material || "Unnamed Furniture"}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: "gray", marginBottom: 1 }}
                    >
                      {item.description || "No description provided."}
                    </Typography>
                    <Typography variant="body2">
                      <strong>Type:</strong> {item.furnituretype || "N/A"}
                    </Typography>
                    <Typography variant="body2">
                      <strong>Color:</strong> {item.finishColor || "N/A"}
                    </Typography>
                    <Typography variant="body2">
                      <strong>Accessories:</strong>{" "}
                      {item.accessories || "N/A"}
                    </Typography>
                    <Typography variant="body2">
                      <strong>Rent:</strong> ₹{item.rent || "N/A"}
                    </Typography>
                    <Typography variant="body2">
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
                        City: {item.city || "N/A"} | Pincode:{" "}
                        {item.pincode || "N/A"}
                      </Typography>
                    </Box>

                    <Box mt={2} display="flex" flexWrap="wrap" gap={1}>
                      {item.deliveryOptions?.pickup && <Chip label="Pickup" />}
                      {item.deliveryOptions?.courier && (
                        <Chip label="Courier" />
                      )}
                      {item.deliveryOptions?.ownerDelivery && (
                        <Chip label="Owner Delivery" />
                      )}
                      {item.securityDeposit && (
                        <Chip label="Security Deposit Required" />
                      )}
                    </Box>
                  </CardContent>

                  {/* Bottom Section */}
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      px: 2,
                      py: 2,
                      borderTop: "1px solid #eee",
                      marginTop: "auto",
                    }}
                  >
                    <IconButton>
                      <FavoriteBorderIcon
                        sx={{
                          fontSize: "28px",
                          color: "gray",
                          transition: "transform 0.3s ease",
                          "&:hover": {
                            transform: "scale(1.2)",
                            color: "#1976d2",
                          },
                        }}
                      />
                    </IconButton>
                    <Button
                      variant="contained"
                      color="primary"
                      sx={{ borderRadius: "20px", textTransform: "none" }}
                    >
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
  }
};

export default Flivingroom;
