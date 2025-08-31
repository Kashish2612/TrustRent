// import React from "react";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Typography,
//   Box,
//   IconButton,
// } from "@mui/material";
// import DeleteIcon from "@mui/icons-material/Delete";
// import { useWishlist } from "../WishlistContext"; // Adjust the path as needed

// const Wishlist = () => {
//   const { wishlist, removeFromWishlist } = useWishlist();

//   return (
//     <div className="container">
//       <Box sx={{ textAlign: "center", mt: 18 }}>
//         <Typography
//           variant="h4"
//           sx={{ fontWeight: "bold", color: "#1976d2", mb: 3 }}
//         >
//           My Wishlist
//         </Typography>

//         <TableContainer component={Paper} sx={{ boxShadow: 5, p: 2 }}>
//           <Table>
//             <TableHead sx={{ bgcolor: "#1976d2" }}>
//               <TableRow>
//                 <TableCell align="center">
//                   <Typography variant="subtitle1" color="white">
//                     No
//                   </Typography>
//                 </TableCell>
//                 <TableCell align="center">
//                   <Typography variant="subtitle1" color="white">
//                     Image
//                   </Typography>
//                 </TableCell>
//                 <TableCell align="center">
//                   <Typography variant="subtitle1" color="white">
//                     Rent
//                   </Typography>
//                 </TableCell>
//                 <TableCell align="center">
//                   <Typography variant="subtitle1" color="white">
//                     Deposit
//                   </Typography>
//                 </TableCell>
//                 <TableCell align="center">
//                   <Typography variant="subtitle1" color="white">
//                     Type
//                   </Typography>
//                 </TableCell>

//                 <TableCell align="center">
//                   <Typography variant="subtitle1" color="white">
//                     Description
//                   </Typography>
//                 </TableCell>
//                 <TableCell align="center">
//                   <Typography variant="subtitle1" color="white">
//                     Owner
//                   </Typography>
//                 </TableCell>

//                 <TableCell align="center">
//                   <Typography variant="subtitle1" color="white">
//                     Address 
//                   </Typography >
//                    </TableCell>
//                   <TableCell align="center">
//                     <Typography variant="subtitle1" color="white">VIN/PowerSource/OS</Typography>
//                   </TableCell>
               
//                 <TableCell align="center">
//                   <Typography variant="subtitle1" color="white">
//                     Mileage/Voltage/Color
//                   </Typography>
//                 </TableCell>

//                 <TableCell align="center">
//                   <Typography variant="subtitle1" color="white">
//                     Actions
//                   </Typography>
//                 </TableCell>
//               </TableRow>
              
//             </TableHead>

//             <TableBody>
//               {wishlist.length === 0 ? (
//                 <TableRow>
//                   <TableCell colSpan={8} align="center">
//                     No items in wishlist.
//                   </TableCell>
//                 </TableRow>
//               ) : (
//                 wishlist.map((item, index) => (
//                   <TableRow
//                     key={item.id}
//                     sx={{ "&:hover": { bgcolor: "#f5f5f5" } }}
//                   >
//                     <TableCell align="center">{index + 1}</TableCell>
//                     <TableCell align="center">
//                       <img
//                         src={item.image || ""}
//                         alt="wishlist item"
//                         width="50"
//                       />
//                     </TableCell>
//                     <TableCell align="center">₹{item.rent || "N/A"}</TableCell>
//                     <TableCell align="center">
//                       {item.securityDeposit ? "Yes" : "No"}
//                     </TableCell>
//                     <TableCell align="center">
//                       {item.bhk || item.brandModel || "N/A"}
//                     </TableCell>
//                     <TableCell align="center">
//                       {item.size || item.description || "N/A"}
//                     </TableCell>
//                     <TableCell align="center">
//                       {item.phone || item.name || "N/A"}
//                     </TableCell>

//                     <TableCell align="center" sx={{ maxWidth: 250 }}>
//                       <Typography variant="body2" noWrap={false}>
//                         {item.address || item.city || item.location || "N/A"}
//                       </Typography>
//                     </TableCell>
//                     <TableCell>
//                       <Typography>
//                         {item.vin
//                           ? `VIN: ${item.vin}`
//                           : item.powersource
//                           ? `Power Source: ${item.powersource}`
//                           : item.os
//                           ? `OS: ${item.os}`
//                           : "VIN/PowerSource/OS: N/A"}
//                       </Typography>
//                     </TableCell>
//                     <TableCell align="center">
//                       {item.mileage
//                         ? `Mileage: ${item.mileage}`
//                         : item.voltageAmps
//                         ? `Voltage/Amps: ${item.voltageAmps}`
//                         : item.finishColor
//                         ? `Finish Color: ${item.finishColor}`
//                         : "Mileage/Voltage/Color: N/A"}
//                     </TableCell>
//                     <TableCell align="center">
//                       <IconButton
//                         color="error"
//                         onClick={() => removeFromWishlist(item.id)}
//                       >
//                         <DeleteIcon />
//                       </IconButton>
//                     </TableCell>
//                   </TableRow>
//                 ))
//               )}
//             </TableBody>
//           </Table>
//         </TableContainer>
//       </Box>
//     </div>
//   );
// };

// export default Wishlist;


// import React from "react";
// import {
//   Typography,
//   Box,
//   IconButton,
//   Grid,
//   Card,
//   CardContent,
//   CardMedia,
//   CardActions,
//   Button,
// } from "@mui/material";
// import DeleteIcon from "@mui/icons-material/Delete";
// import { useWishlist } from "../WishlistContext";

// const Wishlist = () => {
//   const { wishlist, removeFromWishlist } = useWishlist();

//   return (
//     <div className="container">
//       <Box sx={{ textAlign: "center", mt: 18 }}>
//         <Typography
//           variant="h4"
//           sx={{ fontWeight: "bold", color: "#1976d2", mb: 3 }}
//         >
//           My Wishlist
//         </Typography>

//         <Grid container spacing={3} justifyContent="center">
//           {wishlist.length === 0 ? (
//             <Grid item xs={12}>
//               <Typography variant="h6" align="center">
//                 No items in wishlist.
//               </Typography>
//             </Grid>
//           ) : (
//             wishlist.map((item) => (
//               <Grid item xs={12} sm={6} md={4} lg={3} key={item.id}>
//                 <Card
//                   sx={{
//                     height: '100%',
//                     display: 'flex',
//                     flexDirection: 'column',
//                     boxShadow: 3,
//                     transition: "transform 0.3s, box-shadow 0.3s",
//                     "&:hover": {
//                       transform: "translateY(-5px)",
//                       boxShadow: 6,
//                     },
//                   }}
//                 >
//                   <CardMedia
//                     component="img"
//                     sx={{
//                       height: 200,
//                       width: 270,
//                       objectFit: 'cover'
//                     }}
//                     image={item.image || ""}
//                     alt={item.description || "Wishlist item"}
//                   />
//                   <CardContent sx={{ flexGrow: 1 }}>
//                     <Typography
//                       gutterBottom
//                       variant="h6"
//                       component="div"
//                       sx={{ 
//                         fontWeight: "bold",
//                         minHeight: '64px',
//                         display: 'flex',
//                         alignItems: 'center'
//                       }}
//                     >
//                       {item.brandModel || "N/A"}
//                     </Typography>
//                     <Typography
//                       variant="body2"
//                       color="text.secondary"
//                         fontWeight="bold"

//                       sx={{ 
//                         mb: 1,
//                         minHeight: '40px',
//                         overflow: 'hidden',
//                         textOverflow: 'ellipsis',
//                         display: '-webkit-box',
//                         WebkitLineClamp: 2,
//                         WebkitBoxOrient: 'vertical'
//                       }}
//                     >
//                       {item.size || item.description || "N/A"}
//                     </Typography>
//                     <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
//                       <Typography
//                         variant="h6"
//                         color="primary"
//                         sx={{ fontWeight: "bold" }}
//                       >
//                         ₹{item.rent || "N/A"}/mo
//                       </Typography>
//                       <Typography
//                         variant="body2"
//                         color="text.secondary"
//                         sx={{ textDecoration: "line-through" }}
//                       >
//                         ₹{item.originalPrice || "N/A"}/mo
//                       </Typography>
//                       <Typography
//                         variant="body2"
//                         color="success.main"
//                         sx={{ fontWeight: "bold" }}
//                       >
//                         -34%
//                       </Typography>
//                     </Box>
//                     <Typography variant="caption" color="text.secondary">
//                       Delivery by: 6 Jul - 8 Jul
//                     </Typography>
//                   </CardContent>
//                   <CardActions sx={{ justifyContent: "space-between", p: 2 }}>
//                     <Button size="small" variant="contained" color="primary">
//                     Add To Cart
//                     </Button>
//                     <IconButton
//                       color="error"
//                       onClick={() => removeFromWishlist(item.id)}
//                     >
//                       <DeleteIcon />
//                     </IconButton>
//                   </CardActions>
//                 </Card>
//               </Grid>
//             ))
//           )}
//         </Grid>
//       </Box>
//     </div>
//   );
// };

// export default Wishlist;

import React from "react";
import {
  Typography,
  Box,
  IconButton,
  Grid,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Button,
  Snackbar,
  Alert
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useWishlist } from "../WishlistContext";
import { useCart } from "../CartContext"; // Import the cart context

const Wishlist = () => {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart(); // Get addToCart function from CartContext
  const [snackbarOpen, setSnackbarOpen] = React.useState(false);
  const [currentItem, setCurrentItem] = React.useState(null);

  const handleAddToCart = (item) => {
    addToCart(item);
    setCurrentItem(item);
    setSnackbarOpen(true);
  };

  const handleCloseSnackbar = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setSnackbarOpen(false);
  };

  return (
    <div className="container">
      <Box sx={{ textAlign: "center", mt: 3 }}>
        <Typography
          variant="h4"
          sx={{ fontWeight: "bold", color: "#1976d2", mb: 3 }}
        >
          My Wishlist
        </Typography>

        <Grid container spacing={3} justifyContent="center">
          {wishlist.length === 0 ? (
            <Grid item xs={12}>
              <Typography variant="h6" align="center">
                No items in wishlist.
              </Typography>
            </Grid>
          ) : (
            wishlist.map((item) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={item.id}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    boxShadow: 3,
                    transition: "transform 0.3s, box-shadow 0.3s",
                    "&:hover": {
                      transform: "translateY(-5px)",
                      boxShadow: 6,
                    },
                  }}
                >
                  <CardMedia
                    component="img"
                    sx={{
                      height: 200,
                      width: 270,
                      objectFit: 'cover'
                    }}
                    image={item.image || ""}
                    alt={item.description || "Wishlist item"}
                  />
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography
                      gutterBottom
                      variant="h6"
                      component="div"
                      sx={{ 
                        fontWeight: "bold",
                        minHeight: '64px',
                        display: 'flex',
                        alignItems: 'center'
                      }}
                    >
                      {item.brandModel || "N/A"}
                    </Typography>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      fontWeight="bold"
                      sx={{ 
                        mb: 1,
                        minHeight: '40px',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical'
                      }}
                    >
                      {item.size || item.description || "N/A"}
                    </Typography>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                      <Typography
                        variant="h6"
                        color="primary"
                        sx={{ fontWeight: "bold" }}
                      >
                        ₹{item.rent || "N/A"}/mo
                      </Typography>
                      
                    </Box>
                    
                  </CardContent>
                  <CardActions sx={{ justifyContent: "space-between", p: 2 }}>
                    <Button 
                      size="small" 
                      variant="contained" 
                      color="primary"
                      onClick={() => handleAddToCart(item)}
                    >
                      Add To Cart
                    </Button>
                    <IconButton
                      color="error"
                      onClick={() => removeFromWishlist(item.id)}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </CardActions>
                </Card>
              </Grid>
            ))
          )}
        </Grid>
      </Box>

      {/* Snackbar for add to cart confirmation */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert 
          onClose={handleCloseSnackbar} 
          severity="success" 
          sx={{ width: '100%' }}
        >
          {currentItem?.brandModel} added to cart!
        </Alert>
      </Snackbar>
    </div>
  );
};

export default Wishlist;