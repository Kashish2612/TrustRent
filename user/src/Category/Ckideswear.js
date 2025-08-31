// import React, { useEffect, useState } from "react";
// import { db } from "../Config/Firebase-config";
// import { collection, getDocs } from "firebase/firestore";
// import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

// import {
//   Grid,
//   Card,
//   CardContent,
//   CardMedia,
//   Typography,
//   Box,
//   Chip,
//   Button
// } from "@mui/material";

// const Cmenwear = () => {
//   const [items, setItems] = useState([]);

//   useEffect(() => {
//     const fetchElectronicItems = async () => {
//       try {
//         const snapshot = await getDocs(collection(db, "kide"));
//         const list = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
//         setItems(list);
//       } catch (error) {
//         console.error("Error fetching electronic items:", error);
//       }
//     };

//     fetchElectronicItems();
//   }, []);

//    return (
//         <div style={{ marginTop: "100px" }}>
//           <Box sx={{ mt: 10, px: 4 }}>
//             <Typography variant="h4" gutterBottom>
//               Tools Items for Sale
//             </Typography>
//             <Grid container spacing={3}>
//               {items.map((item) => (
//                 <Grid item xs={12} sm={6} md={4} key={item.id}>
//                   <Card elevation={4}>
//                     {item.image && typeof item.image === "string" && (
//                       <CardMedia
//                         component="img"
//                         height="250"
//                         image={item.image}
//                         alt={item.brandModel || " Item"}
//                       />
//                     )}
//                     <CardContent>
//                       <Typography variant="h6" fontWeight="bold">
//                         {item.brand || "brandModel "}
//                       </Typography>
//                       <Typography variant="body2" gutterBottom>
//                         {item.description || "No description provided."}
//                       </Typography>
//                       <Typography variant="body2">
//                         <strong>clothes Type:</strong> {item.clothestype || item.clothestype || "N/A"}
//                       </Typography>
//                       <Typography variant="body2">
//                         <strong>Brand:</strong> {item.brandModel || "N/A"}
//                       </Typography>
//                       <Typography variant="body2">
//                         <strong>Accessories:</strong> {item.accessories || item.accessories || "N/A"}
//                       </Typography>
//                       <Typography variant="body2">
//                         <strong> Rent:</strong> {item.rent || "N/A"}
//                       </Typography>

//                       <Typography variant="body2" mt={1}>
//                         <strong>Location:</strong> {item.location || "N/A"}
//                       </Typography>

//                       <Box mt={1}>
//                         <Typography variant="subtitle2" color="text.secondary">
//                           Owner: {item.name || "N/A"}
//                         </Typography>
//                         <Typography variant="subtitle2" color="text.secondary">
//                           Phone: {item.number || "N/A"}
//                         </Typography>
//                         <Typography variant="subtitle2" color="text.secondary">
//                           Email: {item.email || "N/A"}
//                         </Typography>
//                         <Typography variant="subtitle2" color="text.secondary">
//                           City: {item.city || "N/A"} | Pincode: {item.pincode || "N/A"}
//                         </Typography>
//                       </Box>

//                       <Box mt={2} display="flex" flexWrap="wrap" gap={1}>
//                         {item.deliveryOptions?.pickup && <Chip label="Pickup" />}
//                         {item.deliveryOptions?.courier && <Chip label="Courier" />}
//                         {item.deliveryOptions?.ownerDelivery && <Chip label="Owner Delivery" />}
//                         {item.securityDeposit && <Chip  label="Security Deposit Required" />}
//                       </Box>
//                     </CardContent>
//                     <Box
//                   sx={{
//                     display: "flex",
//                     justifyContent: "space-between",
//                     alignItems: "center",
//                     px: 2,
//                     pb: 2,
//                   }}
//                 >
//                   <FavoriteBorderIcon
//                     sx={{
//                       fontSize: "30px",

//                       cursor: "pointer",
//                       color: "grey.600",
//                       transition: "transform 0.3s ease, ",
//                       "&:hover": {
//                         transform: "translateY(-5px)",
//                       },
//                     }}
//                   />
//                   <Button variant="contained" color="primary" >
//                     Add To Cart
//                   </Button>
//                 </Box>
//                   </Card>
//                 </Grid>
//               ))}
//             </Grid>
//           </Box>
//         </div>
//       );
//     };
//     export default Cmenwear;
import React, { useEffect, useState } from "react";
import { db } from "../Config/Firebase-config";
import { collection, getDocs } from "firebase/firestore";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import {
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  Chip,
  Button,
  useMediaQuery,
  useTheme,
} from "@mui/material";

const Ckidewear = () => {
  const [items, setItems] = useState([]);
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const isMediumScreen = useMediaQuery(theme.breakpoints.between("sm", "md"));

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const snapshot = await getDocs(collection(db, "kide"));
        const list = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setItems(list);
      } catch (error) {
        console.error("Error fetching items:", error);
      }
    };
    fetchItems();
  }, []);

  return (
    <div style={{ }}>
      <Box sx={{ mt: 5, px: 4 }}>
        <Typography variant="h4" gutterBottom>
          Kids Items for Sale
        </Typography>
        <Grid container spacing={3}>
          {items.map((item) => (
            <Grid
              item
              xs={12}
              sm={6}
              md={3}
              lg={3}
              key={item.id}
              sx={{
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Card
                elevation={4}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  height: '100%',
                  width: 300,

                  transition: "transform 0.3s ease",
                  "&:hover": {
                    transform: "scale(1.02)",
                  },
                }}
              >
                {item.image && typeof item.image === "string" && (
                  <CardMedia
                    component="img"
                    height="300"
                    width="100%"
                    image={item.image}
                    alt={item.brandModel || "Kids Item"}
                    sx={{
                      objectFit: "cover",
                      width: "100%",
                    }}
                  />
                )}
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h6" fontWeight="bold" noWrap>
                    {item.brand || item.brandModel || "Unnamed Item"}
                  </Typography>
                  <Typography
                    variant="body2"
                    gutterBottom
                    sx={{
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {item.description || "No description provided."}
                  </Typography>
                  <Typography variant="body2">
                    <strong>Clothes Type:</strong> {item.clothestype || "N/A"}
                  </Typography>
                  <Typography variant="body2">
                    <strong>Brand:</strong> {item.brandModel || "N/A"}
                  </Typography>
                  <Typography variant="body2">
                    <strong>Accessories:</strong> {item.accessories || "N/A"}
                  </Typography>
                  <Typography variant="body2">
                    <strong>Rent:</strong> ₹{item.rent || "N/A"} / day
                  </Typography>

                  <Typography variant="body2" mt={1}>
                    <strong>Location:</strong> {item.location || "N/A"}
                  </Typography>

                  <Box mt={1}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Owner: {item.name || "N/A"}
                    </Typography>
                    <Typography variant="subtitle2" color="text.secondary">
                      City: {item.city || "N/A"} | Pincode:{" "}
                      {item.pincode || "N/A"}
                    </Typography>
                  </Box>

                  <Box mt={2} display="flex" flexWrap="wrap" gap={1}>
                    {item.deliveryOptions?.pickup && (
                      <Chip label="Pickup" size="small" />
                    )}
                    {item.deliveryOptions?.courier && (
                      <Chip label="Courier" size="small" />
                    )}
                    {item.deliveryOptions?.ownerDelivery && (
                      <Chip label="Owner Delivery" size="small" />
                    )}
                    {item.securityDeposit && (
                      <Chip label="Deposit" size="small" />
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
                        transform: "scale(1.2)",
                        color: "red",
                      },
                    }}
                  />
                  <Button
                    variant="contained"
                    color="primary"
                    size={isSmallScreen ? "small" : "medium"}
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
};

export default Ckidewear;
