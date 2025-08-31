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


// const Fbedroom = () => {
//   const [items, setItems] = useState([]);

//   useEffect(() => {
//     const fetchElectronicItems = async () => {
//       try {
//         const snapshot = await getDocs(collection(db, "bedroom"));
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

// export default Fbedroom;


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
  Button
} from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

const Fbedroom = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const fetchElectronicItems = async () => {
      try {
        const snapshot = await getDocs(collection(db, "bedroom"));
        const list = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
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
      <div style={{ marginTop: "100px" }}>
        <Box sx={{ mt: 10, px: 4 }}>
          <Typography variant="h4" gutterBottom>
            Furniture Items for Sale
          </Typography>
          <Grid container spacing={3}>
            {items.map((item) => (
              <Grid item xs={12} sm={6} md={3} lg={3} key={item.id}> {/* Changed to md={3} for 4 cards per row */}
                <Card elevation={4} sx={{ 
                  height: '100%', 
                  display: 'flex', 
                  flexDirection: 'column',
                  transition: 'transform 0.3s ease',
                  '&:hover': {
                    transform: 'scale(1.02)'
                  }
                }}>
                  {item.image && (
                    <CardMedia
                      component="img"
                      sx={{ 
                        height: 200,
                        
                        objectFit: 'cover' // Ensures consistent image sizing
                      }}
                      image={item.image}
                      alt={item.material || "Electronic Item"}
                    />
                  )}
                  <CardContent sx={{ flexGrow: 1,width:300, }}>
                    <Typography variant="h6" fontWeight="bold" noWrap>
                      {item.material || "Unnamed Device"}
                    </Typography>
                    <Typography variant="body2" gutterBottom sx={{
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}>
                      {item.description || "No description provided."}
                    </Typography>
                    <Typography variant="body2">
                      <strong>Type:</strong> {item.furnituretype || "N/A"}
                    </Typography>
                    <Typography variant="body2">
                      <strong>Color:</strong> {item.finishColor || "N/A"}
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
                      <Typography variant="subtitle2" color="text.secondary" noWrap>
                        Owner: {item.name || "N/A"}
                      </Typography>
                      <Typography variant="subtitle2" color="text.secondary">
                        Phone: {item.number || "N/A"}
                      </Typography>
                      <Typography variant="subtitle2" color="text.secondary" noWrap>
                        Email: {item.email || "N/A"}
                      </Typography>
                      <Typography variant="subtitle2" color="text.secondary">
                        City: {item.city || "N/A"} | Pincode: {item.pincode || "N/A"}
                      </Typography>
                    </Box>

                    <Box mt={2} display="flex" flexWrap="wrap" gap={1}>
                      {item.deliveryOptions?.pickup && <Chip label="Pickup" size="small" />}
                      {item.deliveryOptions?.courier && <Chip label="Courier" size="small" />}
                      {item.deliveryOptions?.ownerDelivery && <Chip label="Owner Delivery" size="small" />}
                      {item.securityDeposit && (
                        <Chip label="Security Deposit Required" size="small" />
                      )}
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
                        transition: "transform 0.3s ease",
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
  }
};

export default Fbedroom;