// import React, { useEffect, useState, useRef } from "react";
// import { db } from "../Config/Firebase-config";
// import { collection, getDocs } from "firebase/firestore";
// import {
//   Card,
//   Button,
//   CardContent,
//   CardMedia,
//   Typography,
//   Box,
//   CircularProgress,
//   Chip,
//   IconButton,
//   Snackbar,
//   Alert,
//   useTheme,
//   Grid,
//   Container,
// } from "@mui/material";
// import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
// import FavoriteIcon from "@mui/icons-material/Favorite";
// import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
// import { useWishlist } from "../WishlistContext";
// import { useCart } from "../CartContext";

// const ProductList = () => {
//   const theme = useTheme();
//   const [allItems, setAllItems] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [wishlistSnackbarOpen, setWishlistSnackbarOpen] = useState(false);
//   const [cartSnackbarOpen, setCartSnackbarOpen] = useState(false);
//   const [hoveredWishlistId, setHoveredWishlistId] = useState(null);

//   const { wishlist, addToWishlist, removeFromWishlist } = useWishlist();
//   const [currentItem, setCurrentItem] = React.useState(null);

//   const { addToCart } = useCart();

//   const collections = [
//     "cameras",
//     "drones",
//     "gaming_consoles",
//     "laptops",
//     "phones",
//     "tvs",
//     "women",
//     "men",
//     "kide",
//     "chair",
//     "diningroom",
//     "livingroom",
//     "storage",
//     "study",
//     "table",
//     "power",
//     "hand",
//     "gardening",
//     "specialty",
//     "plumbing",
//     "car",
//     "bike",
//     "bicycle",
//     "scooter",
//     "van",
//     "truck",
//   ];

//   useEffect(() => {
//     const fetchAllItems = async () => {
//       let items = [];
//       try {
//         for (const col of collections) {
//           const snapshot = await getDocs(collection(db, col));
//           const data = snapshot.docs.map((doc) => ({
//             id: doc.id,
//             collection: col,
//             ...doc.data(),
//           }));
//           items = [...items, ...data];
//         }
//         setAllItems(items);
//       } catch (error) {
//         console.error("Error fetching items:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchAllItems();
//   }, []);

//   const handleWishlistAction = (item) => {
//     const isInWishlist = wishlist.some((wishItem) => wishItem.id === item.id);
//     if (isInWishlist) {
//       removeFromWishlist(item.id);
//     } else {
//       addToWishlist(item);
//     }
//     setWishlistSnackbarOpen(true);
//   };

//   const handleAddToCart = (item) => {
//     addToCart(item);
//     setCurrentItem(item);
//     setCartSnackbarOpen(true);
//   };

//   const handleCloseSnackbar = () => {
//     setWishlistSnackbarOpen(false);
//     setCartSnackbarOpen(false);
//   };

//   if (loading) {
//     return (
//       <Box sx={{ 
//         mt: 15, 
//         display: "flex", 
//         justifyContent: "center",
//         alignItems: "center",
//         height: "calc(100vh - 120px)"
//       }}>
//         <CircularProgress size={60} thickness={4} />
//       </Box>
//     );
//   }

//   return (
//     <Container maxWidth="xl" sx={{ 
//       mt: 15, 
//       px: { xs: 2, md: 4 }, 
//       pb: 4,
//     }}>
//       <Typography 
//         variant="h4" 
//         gutterBottom 
//         sx={{ 
//           mb: 4,
//           fontWeight: 700,
//           color: theme.palette.text.primary,
//           textAlign: { xs: 'center', md: 'left' },
//           fontSize: { xs: '1.8rem', md: '2.125rem' }
//         }}
//       >
//         All Available Items
//       </Typography>

//       {allItems.length === 0 ? (
//         <Box sx={{ 
//           width: '100%', 
//           textAlign: 'center',
//           display: 'flex',
//           justifyContent: 'center',
//           alignItems: 'center',
//           minHeight: '300px'
//         }}>
//           <Typography variant="h6" sx={{ 
//             color: theme.palette.text.secondary,
//             maxWidth: '500px',
//             px: 2
//           }}>
//             No items found. Please check back later!
//           </Typography>
//         </Box>
//       ) : (
//         <Box sx={{ display: 'flex', justifyContent: 'center' }}>
//           <Grid 
//             container 
//             spacing={4} 
//             sx={{ 
//               maxWidth: { xs: '100%', sm: '800px', md: '1200px', lg: '1500px' },
//               justifyContent: 'center'
//             }}
//           >
//             {allItems.map((item) => {
//               const delivery = [];
//               if (item.deliveryOptions?.pickup) delivery.push("Pickup");
//               if (item.deliveryOptions?.courier) delivery.push("Courier");
//               if (item.deliveryOptions?.ownerDelivery)
//                 delivery.push("Owner Delivery");

//               const isInWishlist = wishlist.some(
//                 (wishItem) => wishItem.id === item.id
//               );

//               return (
//                 <Grid 
//                   item 
//                   key={`${item.collection}-${item.id}`} 
//                   xs={12} 
//                   sm={6} 
//                   md={4} 
//                   lg={3}
//                   sx={{
//                     display: 'flex',
//                     justifyContent: 'center'
//                   }}
//                 >
//                   <Card
//                     sx={{
//                       height: '100%',
//                       width: 320,
//                       display: "flex",
//                       flexDirection: "column",
//                       boxShadow: 4,
//                       position: "relative",
//                       borderRadius: 3,
//                       transition: "transform 0.3s ease, box-shadow 0.3s ease",
//                       overflow: 'hidden',
//                       background: theme.palette.background.paper,
//                       border: `1px solid ${theme.palette.divider}`,
//                       '&:hover': {
//                         transform: "translateY(-8px)",
//                         boxShadow: theme.shadows[8]
//                       }
//                     }}
//                   >
//                     {/* Wishlist Icon */}
//                     <IconButton
//                       sx={{
//                         position: "absolute",
//                         top: 8,
//                         right: 8,
//                         zIndex: 1,
//                         color: isInWishlist ? "red" : theme.palette.text.secondary,
//                         backgroundColor: theme.palette.background.paper,
//                         '&:hover': {
//                           backgroundColor: theme.palette.action.hover,
//                         },
//                         transition: 'all 0.2s ease',
//                         boxShadow: theme.shadows[2]
//                       }}
//                       onClick={() => handleWishlistAction(item)}
//                       onMouseEnter={() => setHoveredWishlistId(item.id)}
//                       onMouseLeave={() => setHoveredWishlistId(null)}
//                     >
//                       {isInWishlist || hoveredWishlistId === item.id ? (
//                         <FavoriteIcon color="error" />
//                       ) : (
//                         <FavoriteBorderIcon />
//                       )}
//                     </IconButton>

//                     {/* Product Image */}
//                     <Box sx={{ 
//                       height: 150, 
//                       overflow: 'hidden',
//                       position: 'relative',
//                       background: theme.palette.grey[100]
//                     }}>
//                       {item.image ? (
//                         <CardMedia
//                           component="img"
//                           height="200"
//                           image={item.image}
//                           alt={item.brandModel || "Product Image"}
//                           sx={{ 
//                             objectFit: "contain", 
//                             width: '100%',
//                             height: '100%',
//                             transition: 'transform 0.5s ease',
//                             '&:hover': {
//                               transform: 'scale(1.05)'
//                             }
//                           }}
//                         />
//                       ) : (
//                         <Box
//                           sx={{
//                             height: '100%',
//                             display: "flex",
//                             alignItems: "center",
//                             justifyContent: "center",
//                             color: theme.palette.text.secondary,
//                             fontStyle: "italic",
//                           }}
//                         >
//                           No Image Available
//                         </Box>
//                       )}
//                     </Box>

//                     {/* Card Content */}
//                     <CardContent sx={{ 
//                       flexGrow: 1, 
//                       display: 'flex', 
//                       flexDirection: 'column',
//                       p: 3
//                     }}>
//                       <Box sx={{ flexGrow: 1 }}>
//                         <Typography 
//                           variant="h6" 
//                           gutterBottom 
//                           noWrap
//                           sx={{
//                             fontWeight: 600,
//                             color: theme.palette.text.primary,
//                             mb: 2
//                           }}
//                         >
//                           {item.brandModel || "N/A"}
//                         </Typography>
//                         <Typography 
//                           variant="body2" 
//                           color="text.secondary" 
//                           sx={{
//                             display: '-webkit-box',
//                             WebkitLineClamp: 2,
//                             WebkitBoxOrient: 'vertical',
//                             overflow: 'hidden',
//                             textOverflow: 'ellipsis',
//                             minHeight: '30px'
//                           }}
//                         >
//                           {item.description || "No description available"}
//                         </Typography>

//                         {/* Product Details - Scrollable Area */}
//                         <Box sx={{ 
//                           height: 360,
//                           overflowY: 'auto',
//                           pr: 1,
//                           mb: 2,
//                           borderTop: `1px solid ${theme.palette.divider}`,
//                           borderBottom: `1px solid ${theme.palette.divider}`,
//                           py: 2,
//                           '&::-webkit-scrollbar': {
//                             width: '6px',
//                           },
//                           '&::-webkit-scrollbar-thumb': {
//                             backgroundColor: theme.palette.action.disabled,
//                             borderRadius: '3px',
//                           },
//                           '&::-webkit-scrollbar-track': {
//                             backgroundColor: theme.palette.action.hover,
//                           }
//                         }}>
//                           {item.vin && (
//                             <Typography variant="body2" sx={{ mb: 1 }}>
//                               <strong>VIN:</strong> {item.vin}
//                             </Typography>
//                           )}
//                           {item.powersource && (
//                             <Typography variant="body2" sx={{ mb: 1 }}>
//                               <strong>Power Source:</strong> {item.powersource}
//                             </Typography>
//                           )}
//                           {item.os && (
//                             <Typography variant="body2" sx={{ mb: 1 }}>
//                               <strong>OS:</strong> {item.os}
//                             </Typography>
//                           )}
//                           {item.accessories && (
//                             <Typography variant="body2" sx={{ mb: 1 }}>
//                               <strong>Accessories:</strong> {item.accessories}
//                             </Typography>
//                           )}
//                           {item.batteryHealth && (
//                             <Typography variant="body2" sx={{ mb: 1 }}>
//                               <strong>Battery Health:</strong> {item.batteryHealth}
//                             </Typography>
//                           )}
//                           {item.mileage && (
//                             <Typography variant="body2" sx={{ mb: 1 }}>
//                               <strong>Mileage:</strong> {item.mileage}
//                             </Typography>
//                           )}
//                           {item.voltageAmps && (
//                             <Typography variant="body2" sx={{ mb: 1 }}>
//                               <strong>Voltage/Amps:</strong> {item.voltageAmps}
//                             </Typography>
//                           )}
//                           {item.finishColor && (
//                             <Typography variant="body2" sx={{ mb: 1 }}>
//                               <strong>Color:</strong> {item.finishColor}
//                             </Typography>
//                           )}
//                           {item.fueltype && (
//                             <Typography variant="body2" sx={{ mb: 1 }}>
//                               <strong>Fuel:</strong> {item.fueltype}
//                             </Typography>
//                           )}
//                           {item.transmission && (
//                             <Typography variant="body2" sx={{ mb: 1 }}>
//                               <strong>Transmission:</strong> {item.transmission}
//                             </Typography>
//                           )}
//                           <Typography variant="body2" sx={{ mb: 1 }}>
//                             <strong>Max Delivery:</strong>{" "}
//                             {item.maxDeliveryDistance || "N/A"} km
//                           </Typography>
//                           <Typography variant="h6" sx={{ 
//                             mb: 1,
//                             color: theme.palette.primary.main,
//                             fontWeight: 700
//                           }}>
//                             <strong>Rent:</strong> ₹{item.rent || "N/A"}
//                           </Typography>
//                           <Typography variant="body2" sx={{ mb: 1 }}>
//                             <strong>Owner:</strong> {item.name || "N/A"}
//                           </Typography>
//                           <Typography variant="body2" sx={{ mb: 1 }}>
//                             <strong>Location:</strong>{" "}
//                             {item.city || item.location || "N/A"}
//                           </Typography>
//                           <Typography variant="body2" sx={{ mb: 1 }}>
//                             <strong>Delivery:</strong>{" "}
//                             {delivery.length ? delivery.join(", ") : "N/A"}
//                           </Typography>
//                           <Typography variant="body2" sx={{ mb: 1 }}>
//                             <strong>Deposit:</strong>{" "}
//                             {item.securityDeposit ? "Yes" : "No"}
//                           </Typography>
//                         </Box>
//                       </Box>

//                       {/* Chips */}
//                       <Box sx={{ 
//                         display: "flex", 
//                         flexWrap: "wrap", 
//                         gap: 1,
//                       }}>
//                         {item.os && (
//                           <Chip 
//                             label={`OS: ${item.os}`} 
//                             size="small" 
//                             sx={{
//                               background: theme.palette.grey[200],
//                               color: theme.palette.text.primary
//                             }}
//                           />
//                         )}
//                         {item.batteryHealth && (
//                           <Chip
//                             label={`Battery: ${item.batteryHealth}`}
//                             size="small"
//                             sx={{
//                               background: theme.palette.grey[200],
//                               color: theme.palette.text.primary
//                             }}
//                           />
//                         )}
//                         {item.accessories && (
//                           <Chip
//                             label={`Accessories: ${item.accessories}`}
//                             size="small"
//                             sx={{
//                               background: theme.palette.grey[200],
//                               color: theme.palette.text.primary
//                             }}
//                           />
//                         )}
//                       </Box>

//                       {/* Action Buttons */}
//                       <Box sx={{ pt: 1 }}>
//                         <Button
//                           variant="contained"
//                           color="primary"
//                           fullWidth
//                           onClick={() => handleAddToCart(item)}
//                           startIcon={<ShoppingCartOutlinedIcon />}
//                           sx={{
//                             py: 1.5,
//                             borderRadius: 2,
//                             fontWeight: 600,
//                             textTransform: 'none',
//                             fontSize: '1rem',
//                             boxShadow: 'none',
//                             '&:hover': {
//                               boxShadow: theme.shadows[4],
//                               transform: 'translateY(-2px)'
//                             },
//                             transition: 'all 0.3s ease'
//                           }}
//                         >
//                           Add to Cart
//                         </Button>
//                       </Box>
//                     </CardContent>
//                   </Card>
//                 </Grid>
//               );
//             })}
//           </Grid>
//         </Box>
//       )}

//       {/* Snackbar for Wishlist */}
//       <Snackbar
//         open={wishlistSnackbarOpen}
//         autoHideDuration={3000}
//         onClose={handleCloseSnackbar}
//         anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
//       >
//         <Alert
//           onClose={handleCloseSnackbar}
//           severity="success"
//           sx={{ 
//             width: "100%",
//             boxShadow: theme.shadows[6],
//             alignItems: 'center'
//           }}
//         >
//           {wishlist.some((item) => item.id === hoveredWishlistId)
//             ? "Added to Wishlist!"
//             : "Removed from Wishlist!"}
//         </Alert>
//       </Snackbar>

//       {/* Snackbar for Cart */}
//       <Snackbar
//         open={cartSnackbarOpen}
//         autoHideDuration={3000}
//         onClose={handleCloseSnackbar}
//         anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
//       >
//         <Alert
//           onClose={handleCloseSnackbar}
//           severity="success"
//           sx={{ 
//             width: "100%",
//             boxShadow: theme.shadows[6],
//             alignItems: 'center'
//           }}
//         >
//           {currentItem?.brandModel} Added to Cart!
//         </Alert>
//       </Snackbar>
//     </Container>
//   );
// };

// export default ProductList;




import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { db, auth } from "../Config/Firebase-config";
import { collection, getDocs } from "firebase/firestore";
import {
  Card,
  Button,
  CardContent,
  CardMedia,
  Typography,
  Box,
  CircularProgress,
  Chip,
  IconButton,
  Snackbar,
  Alert,
  useTheme,
  Grid,
  Container,
} from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import { useWishlist } from "../WishlistContext";
import { useCart } from "../CartContext";

const ProductList = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const [allItems, setAllItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [wishlistSnackbarOpen, setWishlistSnackbarOpen] = useState(false);
  const [cartSnackbarOpen, setCartSnackbarOpen] = useState(false);
  const [loginAlertOpen, setLoginAlertOpen] = useState(false);
  const [hoveredWishlistId, setHoveredWishlistId] = useState(null);
  const [userLoggedIn, setUserLoggedIn] = useState(false);

  const { wishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const [currentItem, setCurrentItem] = React.useState(null);

  const { addToCart } = useCart();

  // Check authentication state
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setUserLoggedIn(!!user);
    });
    return () => unsubscribe();
  }, []);

  const collections = [
    "cameras",
    "drones",
    "gaming_consoles",
    "laptops",
    "phones",
    "tvs",
    "women",
    "men",
    "kide",
    "chair",
    "diningroom",
    "livingroom",
    "storage",
    "study",
    "table",
    "power",
    "hand",
    "gardening",
    "specialty",
    "plumbing",
    "car",
    "bike",
    "bicycle",
    "scooter",
    "van",
    "truck",
  ];

  useEffect(() => {
    const fetchAllItems = async () => {
      let items = [];
      try {
        for (const col of collections) {
          const snapshot = await getDocs(collection(db, col));
          const data = snapshot.docs.map((doc) => ({
            id: doc.id,
            collection: col,
            ...doc.data(),
          }));
          items = [...items, ...data];
        }
        setAllItems(items);
      } catch (error) {
        console.error("Error fetching items:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllItems();
  }, []);

  const handleWishlistAction = (item) => {
    if (!userLoggedIn) {
      setLoginAlertOpen(true);
      setTimeout(() => {
        navigate('/login');
      }, 2000);
      return;
    }

    const isInWishlist = wishlist.some((wishItem) => wishItem.id === item.id);
    setCurrentItem(item);
    
    if (isInWishlist) {
      removeFromWishlist(item.id);
    } else {
      addToWishlist(item);
    }
    setWishlistSnackbarOpen(true);
  };

  const handleAddToCart = (item) => {
    if (!userLoggedIn) {
      setLoginAlertOpen(true);
      setTimeout(() => {
        navigate('/login');
      }, 2000);
      return;
    }

    addToCart(item);
    setCurrentItem(item);
    setCartSnackbarOpen(true);
    
  };

  const handleCloseSnackbar = () => {
    setWishlistSnackbarOpen(false);
    setCartSnackbarOpen(false);
    setLoginAlertOpen(false);
  };
  

  if (loading) {
    return (
      <Box
        sx={{
          // mt: 15,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "calc(100vh - 120px)",
        }}
      >
        <CircularProgress size={60} thickness={4} />
      </Box>
    );

  }
  

  return (
    <Container
      maxWidth="xl"
      sx={{
        mt: 2,
        px: { xs: 2, md: 4 },
        pb: 4,
      }}
    >
      <Typography
        variant="h4"
        gutterBottom
        sx={{
          mb: 4,
          fontWeight: 700,
          color: theme.palette.text.primary,
          textAlign: { xs: "center", md: "left" },
          fontSize: { xs: "1.8rem", md: "2.125rem" },
        }}
      >
        All Available Items
      </Typography>

      {allItems.length === 0 ? (
        <Box
          sx={{
            width: "100%",
            textAlign: "center",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "300px",
          }}
        >
          <Typography
            variant="h6"
            sx={{
              color: theme.palette.text.secondary,
              maxWidth: "500px",
              px: 2,
            }}
          >
            No items found. Please check back later!
          </Typography>
        </Box>
      ) : (
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Grid
            container
            spacing={4}
            sx={{
              maxWidth: { xs: "100%", sm: "800px", md: "1200px", lg: "1500px" },
              justifyContent: "center",
            }}
          >
            {allItems.map((item) => {
              const delivery = [];
              if (item.deliveryOptions?.pickup) delivery.push("Pickup");
              if (item.deliveryOptions?.courier) delivery.push("Courier");
              if (item.deliveryOptions?.ownerDelivery)
                delivery.push("Owner Delivery");

              const isInWishlist = wishlist.some(
                (wishItem) => wishItem.id === item.id
              );

              return (
                <Grid
                  item
                  key={`${item.collection}-${item.id}`}
                  xs={12}
                  sm={6}
                  md={4}
                  lg={3}
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  <Card
                    sx={{
                      height: "100%",
                      width: 300,
                      display: "flex",
                      flexDirection: "column",
                      boxShadow: 4,
                      position: "relative",
                      borderRadius: 3,
                      transition: "transform 0.3s ease, box-shadow 0.3s ease",
                      overflow: "hidden",
                      background: theme.palette.background.paper,
                      border: `1px solid ${theme.palette.divider}`,
                      "&:hover": {
                        transform: "translateY(-8px)",
                        boxShadow: theme.shadows[8],
                      },
                    }}
                  >
                    {/* Wishlist Icon */}
                    <IconButton
                      sx={{
                        position: "absolute",
                        top: 8,
                        right: 8,
                        zIndex: 1,
                        color: isInWishlist
                          ? "red"
                          : theme.palette.text.secondary,
                        backgroundColor: theme.palette.background.paper,
                        "&:hover": {
                          backgroundColor: theme.palette.action.hover,
                        },
                        transition: "all 0.2s ease",
                        boxShadow: theme.shadows[2],
                      }}
                      onClick={() => handleWishlistAction(item)}
                      onMouseEnter={() => setHoveredWishlistId(item.id)}
                      onMouseLeave={() => setHoveredWishlistId(null)}
                    >
                      {isInWishlist || hoveredWishlistId === item.id ? (
                        <FavoriteIcon color="error" />
                      ) : (
                        <FavoriteBorderIcon />
                      )}
                    </IconButton>
                    {/* Product Image */}
                    <Box
                      sx={{
                        height: 150,
                        overflow: "hidden",
                        position: "relative",
                        background: theme.palette.grey[100],
                      }}
                    >
                      {item.image ? (
                        <CardMedia
                          component="img"
                          height="200"
                          image={item.image}
                          alt={item.brandModel || "Product Image"}
                          sx={{
                            objectFit: "contain",
                            width: "100%",
                            height: "100%",
                            transition: "transform 0.5s ease",
                            "&:hover": {
                              transform: "scale(1.05)",
                            },
                          }}
                        />
                      ) : (
                        <Box
                          sx={{
                            height: "100%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: theme.palette.text.secondary,
                            fontStyle: "italic",
                          }}
                        >
                          No Image Available
                        </Box>
                      )}
                    </Box>
                    {/* Card Content */}
                    <CardContent sx={{ 
                      flexGrow: 1, 
                      display: 'flex', 
                      flexDirection: 'column',
                      p: 3
                    }}>
                      <Box sx={{ flexGrow: 1 }}>
                        <Typography
                          variant="h6"
                          gutterBottom
                          noWrap
                          sx={{
                            fontWeight: 600,
                            color: theme.palette.text.primary,
                            mb: 2,
                          }}
                        >
                          {item.brandModel ||item.material}
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{
                            display: "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            minHeight: "30px",
                          }}
                        >
                          {item.description || "No description available"}
                        </Typography>

                        {/* Product Details - Scrollable Area */}
                        <Box
                          sx={{
                            height: 360,
                            overflowY: "auto",
                            pr: 1,
                            mb: 2,
                            borderTop: `1px solid ${theme.palette.divider}`,
                            borderBottom: `1px solid ${theme.palette.divider}`,
                            py: 2,
                            "&::-webkit-scrollbar": {
                              width: "6px",
                            },
                            "&::-webkit-scrollbar-thumb": {
                              backgroundColor: theme.palette.action.disabled,
                              borderRadius: "3px",
                            },
                            "&::-webkit-scrollbar-track": {
                              backgroundColor: theme.palette.action.hover,
                            },
                          }}
                        >
                          {item.vin && (
                            <Typography variant="body2" sx={{ mb: 1 }}>
                              <strong>VIN:</strong> {item.vin}
                            </Typography>
                          )}
                          {item.powersource && (
                            <Typography variant="body2" sx={{ mb: 1 }}>
                              <strong>Power Source:</strong> {item.powersource}
                            </Typography>
                          )}
                          {item.os && (
                            <Typography variant="body2" sx={{ mb: 1 }}>
                              <strong>OS:</strong> {item.os}
                            </Typography>
                          )}
                          {item.accessories && (
                            <Typography variant="body2" sx={{ mb: 1 }}>
                              <strong>Accessories:</strong> {item.accessories}
                            </Typography>
                          )}
                          {item.batteryHealth && (
                            <Typography variant="body2" sx={{ mb: 1 }}>
                              <strong>Battery Health:</strong>{" "}
                              {item.batteryHealth}
                            </Typography>
                          )}
                          {item.mileage && (
                            <Typography variant="body2" sx={{ mb: 1 }}>
                              <strong>Mileage:</strong> {item.mileage}
                            </Typography>
                          )}
                          {item.voltageAmps && (
                            <Typography variant="body2" sx={{ mb: 1 }}>
                              <strong>Voltage/Amps:</strong> {item.voltageAmps}
                            </Typography>
                          )}
                          {item.finishColor && (
                            <Typography variant="body2" sx={{ mb: 1 }}>
                              <strong>Color:</strong> {item.finishColor}
                            </Typography>
                          )}
                          {item.fueltype && (
                            <Typography variant="body2" sx={{ mb: 1 }}>
                              <strong>Fuel:</strong> {item.fueltype}
                            </Typography>
                          )}
                          {item.transmission && (
                            <Typography variant="body2" sx={{ mb: 1 }}>
                              <strong>Transmission:</strong> {item.transmission}
                            </Typography>
                          )}
                          <Typography variant="body2" sx={{ mb: 1 }}>
                            <strong>Max Delivery:</strong>{" "}
                            {item.maxDeliveryDistance || "N/A"} km
                          </Typography>
                          <Typography
                            variant="h6"
                            sx={{
                              mb: 1,
                              color: theme.palette.primary.main,
                              fontWeight: 700,
                            }}
                          >
                            <strong>Rent:</strong> ₹{item.rent || "N/A"}
                          </Typography>
                          <Typography variant="body2" sx={{ mb: 1 }}>
                            <strong>Owner:</strong> {item.name || "N/A"}
                          </Typography>
                          <Typography variant="body2" sx={{ mb: 1 }}>
                            <strong>Location:</strong>{" "}
                            {item.city || item.location || "N/A"}
                          </Typography>
                          <Typography variant="body2" sx={{ mb: 1 }}>
                            <strong>Delivery:</strong>{" "}
                            {delivery.length ? delivery.join(", ") : "N/A"}
                          </Typography>
                          <Typography variant="body2" sx={{ mb: 1 }}>
                            <strong>Deposit:</strong>{" "}
                            {item.securityDeposit ? "Yes" : "No"}
                          </Typography>
                        </Box>
                      </Box>

                      {/* Chips */}
                      <Box
                        sx={{
                          display: "flex",
                          flexWrap: "wrap",
                          gap: 1,
                        }}
                      >
                        {item.os && (
                          <Chip
                            label={`OS: ${item.os}`}
                            size="small"
                            sx={{
                              background: theme.palette.grey[200],
                              color: theme.palette.text.primary,
                            }}
                          />
                        )}
                        {item.batteryHealth && (
                          <Chip
                            label={`Battery: ${item.batteryHealth}`}
                            size="small"
                            sx={{
                              background: theme.palette.grey[200],
                              color: theme.palette.text.primary,
                            }}
                          />
                        )}
                        {item.accessories && (
                          <Chip
                            label={`Accessories: ${item.accessories}`}
                            size="small"
                            sx={{
                              background: theme.palette.grey[200],
                              color: theme.palette.text.primary,
                            }}
                          />
                        )}
                      </Box>

                      {/* Action Buttons */}
                      <Box sx={{ pt: 1 }}>
                        <Button
                          variant="contained"
                          color="primary"
                          fullWidth
                          onClick={() => handleAddToCart(item)}
                          startIcon={<ShoppingCartOutlinedIcon />}
                          sx={{
                            py: 1.5,
                            borderRadius: 2,
                            fontWeight: 600,
                            textTransform: "none",
                            fontSize: "1rem",
                            boxShadow: "none",
                            "&:hover": {
                              boxShadow: theme.shadows[4],
                              transform: "translateY(-2px)",
                            },
                            transition: "all 0.3s ease",
                          }}
                        >
                          Add to Cart
                        </Button>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        </Box>
      )}

      {/* Snackbar for Wishlist */}
      <Snackbar
        open={wishlistSnackbarOpen}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity="success"
          sx={{
            width: "100%",
            boxShadow: theme.shadows[6],
            alignItems: "center",
          }}
        >
          {wishlist.some((item) => item.id === currentItem?.id)
            ? `${currentItem?.brandModel || 'Item'} added to Wishlist!`
            : `${currentItem?.brandModel || 'Item'} removed from Wishlist!`}
        </Alert>
      </Snackbar>

      {/* Snackbar for Cart */}
      <Snackbar
        open={cartSnackbarOpen}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity="success"
          sx={{
            width: "100%",
            boxShadow: theme.shadows[6],
            alignItems: "center",
          }}
        >
          {currentItem?.brandModel || 'Item'} Added to Cart!
        </Alert>
      </Snackbar>

      {/* Snackbar for Login Alert */}
      <Snackbar
        open={loginAlertOpen}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity="warning"
          sx={{
            width: "100%",
            boxShadow: theme.shadows[6],
            alignItems: "center",
          }}
        >
          Please login to use this feature! Redirecting to login...
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default ProductList;




