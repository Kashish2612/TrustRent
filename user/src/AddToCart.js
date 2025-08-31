// import React from 'react';
// import { useCart } from './CartContext';
// import {
//   Box, Typography, Card, CardContent, CardMedia,
//   Button, IconButton, Grid, Badge
// } from '@mui/material';
// import DeleteIcon from '@mui/icons-material/Delete';

// function AddToCart() {
//   const { cart, removeFromCart } = useCart();

//   return (
//     <Box sx={{ marginTop: '100px', padding: 3 }}>
//       <Typography variant="h4" gutterBottom>
//         Your Cart ({cart.length} items)
//       </Typography>

//       {cart.length === 0 ? (
//         <Typography variant="body1">Your cart is empty</Typography>
//       ) : (
//         <Grid container spacing={3}>
//           {cart.map((item) => (
//             <Grid item xs={12} sm={6} md={4} key={item.id}>
//               <Card sx={{ display: 'flex', height: '100%' }}>
//                 {item.image && (
//                   <CardMedia
//                     component="img"
//                     sx={{ width: 150, objectFit: 'contain' }}
//                     image={item.image}
//                     alt={item.brandModel}
//                   />
//                 )}
//                 <CardContent sx={{ flex: 1 }}>
//                   <Typography variant="h6">{item.brandModel}</Typography>
//                   <Typography variant="body2" color="text.secondary">
//                     {item.description}
//                   </Typography>
//                   <Typography variant="body1" sx={{ mt: 1 }}>
//                     ₹{item.rent}/mo
//                   </Typography>
//                   <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
//                     <Button variant="contained" color="primary">
//                       Proceed to Rent
//                     </Button>
//                     <IconButton 
//                       color="error"
//                       onClick={() => removeFromCart(item.id)}
//                     >
//                       <DeleteIcon />
//                     </IconButton>
//                   </Box>
//                 </CardContent>
//               </Card>
//             </Grid>
//           ))}
//         </Grid>
//       )}
//     </Box>
//   );
// }

// export default AddToCart;

// import React, { useState } from 'react';
// import { useCart } from './CartContext';
// import {
//   Box, Typography, Card, CardContent, CardMedia,
//   Button, IconButton, Grid, Snackbar, Alert, Dialog,
//   DialogTitle, DialogContent, DialogContentText, DialogActions
// } from '@mui/material';
// import DeleteIcon from '@mui/icons-material/Delete';

// function AddToCart() {
//   const { cart, removeFromCart, addToCart } = useCart();
//   const [snackbarOpen, setSnackbarOpen] = useState(false);
//   const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
//   const [itemToDelete, setItemToDelete] = useState(null);
//   const [deletedItem, setDeletedItem] = useState(null);

//   const handleDeleteClick = (item) => {
//     setItemToDelete(item);
//     setDeleteDialogOpen(true);
//   };

//   const handleConfirmDelete = () => {
//     removeFromCart(itemToDelete.id);
//     setDeletedItem(itemToDelete); // Store the deleted item for potential undo
//     setDeleteDialogOpen(false);
//     setSnackbarOpen(true);
//     setItemToDelete(null);
//   };

//   const handleCancelDelete = () => {
//     setDeleteDialogOpen(false);
//     setItemToDelete(null);
//   };

//   const handleSnackbarClose = (event, reason) => {
//     if (reason === 'clickaway') {
//       return;
//     }
//     setSnackbarOpen(false);
//     setDeletedItem(null); // Clear the deleted item when snackbar closes
//   };

//   const handleUndo = () => {
//     if (deletedItem) {
//       addToCart(deletedItem);
//       setSnackbarOpen(false);
//       setDeletedItem(null);
//     }
//   };

//   return (
//     <Box sx={{  padding: 3 }}>
//       <Typography variant="h4" gutterBottom>
//         Your Cart ({cart.length} items)
//       </Typography>

//       {cart.length === 0 ? (
//         <Typography variant="body1">Your cart is empty</Typography>
//       ) : (
//         <Grid container spacing={3}>
//           {cart.map((item) => (
//             <Grid item xs={12} sm={6} md={4} key={item.id}>
//               <Card sx={{ display: 'flex', height: '100%' }}>
//                 {item.image && (
//                   <CardMedia
//                     component="img"
//                     sx={{ width: 150, objectFit: 'contain' }}
//                     image={item.image}
//                     alt={item.brandModel}
//                   />
//                 )}
//                 <CardContent sx={{ flex: 1 }}>
//                   <Typography variant="h6">{item.brandModel}</Typography>
//                   <Typography variant="body2" color="text.secondary">
//                     {item.description}
//                   </Typography>
//                   <Typography variant="body1" sx={{ mt: 1 }}>
//                     ₹{item.rent}/mo
//                   </Typography>
//                   <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
//                     <Button variant="contained" color="primary">
//                       Proceed to Rent
//                     </Button>
//                     <IconButton 
//                       color="error"
//                       onClick={() => handleDeleteClick(item)}
//                     >
//                       <DeleteIcon />
//                     </IconButton>
//                   </Box>
//                 </CardContent>
//               </Card>
//             </Grid>
//           ))}
//         </Grid>
//       )}

//       {/* Delete Confirmation Dialog */}
//       <Dialog
//         open={deleteDialogOpen}
//         onClose={handleCancelDelete}
//         aria-labelledby="alert-dialog-title"
//         aria-describedby="alert-dialog-description"
//       >
//         <DialogTitle id="alert-dialog-title">
//           Remove Item from Cart?
//         </DialogTitle>
//         <DialogContent>
//           <DialogContentText id="alert-dialog-description">
//             Are you sure you want to remove {itemToDelete?.brandModel} from your cart?
//           </DialogContentText>
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={handleCancelDelete}>Cancel</Button>
//           <Button onClick={handleConfirmDelete} color="error" autoFocus>
//             Remove
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* Snackbar Notification with Undo */}
//       <Snackbar
//         open={snackbarOpen}
//         autoHideDuration={6000}
//         onClose={handleSnackbarClose}
//         anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
//       >
//         <Alert 
//           onClose={handleSnackbarClose} 
//           severity="success" 
//           sx={{ width: '100%' }}
//           action={
//             <Button color="inherit" size="small" onClick={handleUndo}>
//               UNDO
//             </Button>
//           }
//         >
//           Item removed from cart successfully!
//         </Alert>
//       </Snackbar>
//     </Box>
//   );
// }

// export default AddToCart;


// import React, { useState } from 'react';
// import { useCart } from './CartContext';
// import {
//   Box, Typography, Card, CardContent, CardMedia,
//   Button, IconButton, Grid, Snackbar, Alert, Dialog,
//   DialogTitle, DialogContent, DialogContentText, DialogActions
// } from '@mui/material';
// import DeleteIcon from '@mui/icons-material/Delete';

// import { useNavigate } from 'react-router-dom';

// function AddToCart() {
//   const { cart, removeFromCart, addToCart } = useCart();
//   const [snackbarOpen, setSnackbarOpen] = useState(false);
//   const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
//   const [itemToDelete, setItemToDelete] = useState(null);
//   const [deletedItem, setDeletedItem] = useState(null);
//   const navigate = useNavigate();

//   const handleDeleteClick = (item) => {
//     setItemToDelete(item);
//     setDeleteDialogOpen(true);
//   };

//   const handleConfirmDelete = () => {
//     removeFromCart(itemToDelete.id);
//     setDeletedItem(itemToDelete);
//     setDeleteDialogOpen(false);
//     setSnackbarOpen(true);
//     setItemToDelete(null);
//   };

//   const handleCancelDelete = () => {
//     setDeleteDialogOpen(false);
//     setItemToDelete(null);
//   };

//   const handleSnackbarClose = (event, reason) => {
//     if (reason === 'clickaway') {
//       return;
//     }
//     setSnackbarOpen(false);
//     setDeletedItem(null);
//   };

//   const handleUndo = () => {
//     if (deletedItem) {
//       addToCart(deletedItem);
//       setSnackbarOpen(false);
//       setDeletedItem(null);
//     }
//   };

//   return (
//     <Box sx={{ padding: 3 }}>
//       <Typography variant="h4" gutterBottom>
//         Your Cart ({cart.length} items)
//       </Typography>

//       {cart.length === 0 ? (
//         <Typography variant="body1">Your cart is empty</Typography>
//       ) : (
//         <Grid container spacing={3}>
//           {cart.map((item) => (
//             <Grid item xs={12} key={item.id}>
//               <Card sx={{ display: 'flex', height: '100%' }}>
//                 {item.image && (
//                   <CardMedia
//                     component="img"
//                     sx={{ width: 150, objectFit: 'contain' }}
//                     image={item.image}
//                     alt={item.brandModel}
//                   />
//                 )}
//                 <CardContent sx={{ flex: 1 }}>
//                   <Typography variant="h6">{item.brandModel}</Typography>
//                   <Typography variant="body2" color="text.secondary">
//                     {item.description}
//                   </Typography>
                  
//                   {/* Price display similar to the screenshot */}
//                   <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
                    
                    
//                     <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
//                       ₹{item.rent}/mo
//                     </Typography>
//                   </Box>
                  
                  
                  
//                   {/* Action buttons - Proceed to Rent and Delete */}
//                   <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
//                     <Button 
//                       variant="contained" 
//                       color="primary"
//                       sx={{ flexGrow: 1, mr: 2 }}
//                      onClick={() => navigate('/checkout', { state: { product: item } })}
//                     >
//                       Proceed to Checkout
//                     </Button>
//                     <IconButton 
//                       color="error"
//                       onClick={() => handleDeleteClick(item)}
//                     >
//                       <DeleteIcon />
//                     </IconButton>
//                   </Box>
//                 </CardContent>
//               </Card>
//             </Grid>
//           ))}
//         </Grid>
//       )}

//       {/* Delete Confirmation Dialog */}
//       <Dialog
//         open={deleteDialogOpen}
//         onClose={handleCancelDelete}
//         aria-labelledby="alert-dialog-title"
//         aria-describedby="alert-dialog-description"
//       >
//         <DialogTitle id="alert-dialog-title">
//           Remove Item from Cart?
//         </DialogTitle>
//         <DialogContent>
//           <DialogContentText id="alert-dialog-description">
//             Are you sure you want to remove {itemToDelete?.brandModel} from your cart?
//           </DialogContentText>
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={handleCancelDelete}>Cancel</Button>
//           <Button onClick={handleConfirmDelete} color="error" autoFocus>
//             Remove
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* Snackbar Notification with Undo */}
//       <Snackbar
//         open={snackbarOpen}
//         autoHideDuration={6000}
//         onClose={handleSnackbarClose}
//         anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
//       >
//         <Alert 
//           onClose={handleSnackbarClose} 
//           severity="success" 
//           sx={{ width: '100%' }}
//           action={
//             <Button color="inherit" size="small" onClick={handleUndo}>
//               UNDO
//             </Button>
//           }
//         >
//           Item removed from cart successfully!
//         </Alert>
//       </Snackbar>
//     </Box>
//   );
// }

// export default AddToCart;




import React, { useState } from 'react';
import { useCart } from './CartContext';
import {
  Box, Typography, Card, CardContent, CardMedia,
  Button, IconButton, Grid, Snackbar, Alert, Dialog,
  DialogTitle, DialogContent, DialogContentText, DialogActions, useTheme, useMediaQuery
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { useNavigate } from 'react-router-dom';

function AddToCart() {
  const { cart, removeFromCart, addToCart } = useCart();
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [deletedItem, setDeletedItem] = useState(null);
  const navigate = useNavigate();
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));

  
  const handleDeleteClick = (item) => {
    setItemToDelete(item);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    removeFromCart(itemToDelete.id);
    setDeletedItem(itemToDelete);
    setDeleteDialogOpen(false);
    setSnackbarOpen(true);
    setItemToDelete(null);
  };

  const handleCancelDelete = () => {
    setDeleteDialogOpen(false);
    setItemToDelete(null);
  };

  const handleSnackbarClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setSnackbarOpen(false);
    setDeletedItem(null);
  };

  const handleUndo = () => {
    if (deletedItem) {
      addToCart(deletedItem);
      setSnackbarOpen(false);
      setDeletedItem(null);
    }
  };
  return (
    <Box sx={{ padding: { xs: 2, sm: 3 } }}>
      <Typography variant="h4" gutterBottom sx={{ fontSize: { xs: '1.5rem', sm: '2rem' } }}>
        Your Cart ({cart.length} items)
      </Typography>

      {cart.length === 0 ? (
        <Typography variant="body1">Your cart is empty</Typography>
      ) : (
        <Grid container spacing={isSmallScreen ? 2 : 3}>
          {cart.map((item) => (
            <Grid item xs={12} key={item.id}>
              <Card sx={{ 
                display: 'flex', 
                flexDirection: { xs: 'column', sm: 'row' }, 
                height: { xs: 'auto', sm: 200 }, // Fixed height on desktop
                minHeight: 200, // Minimum height for mobile
                overflow: 'hidden' // Prevent content from overflowing
              }}>
                {item.image && (
                  <CardMedia
                    component="img"
                    sx={{ 
                      width: { xs: '100%', sm: 200 },
                      height: { xs: 160, sm: '100%' },
                      objectFit: 'contain',
                      flexShrink: 0 // Prevent image from shrinking
                    }}
                    image={item.image}
                    alt={item.brandModel}
                  />
                )}
                <CardContent sx={{ 
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  overflow: 'hidden' // Ensure content doesn't push card size
                }}>
                  <Box sx={{ overflow: 'hidden' }}>
                    <Typography 
                      variant="h6" 
                      sx={{ 
                        fontSize: { xs: '1.1rem', sm: '1.25rem' },
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}
                    >
                      {item.brandModel}
                    </Typography>
                    <Typography 
                      variant="body2" 
                      color="text.secondary" 
                      sx={{ 
                        mt: 1,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}
                    >
                      {item.description}
                    </Typography>
                  </Box>
                  
                  <Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
                      <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                        ₹{item.rent}/mo
                      </Typography>
                    </Box>
                    
                    <Box sx={{ 
                      display: 'flex', 
                      flexDirection: { xs: 'column', sm: 'row' }, 
                      justifyContent: 'space-between', 
                      mt: 2,
                      gap: 1
                    }}>
                      <Button 
                        variant="contained" 
                        color="primary"
                        fullWidth={isSmallScreen}
                        sx={{ 
                          flexGrow: 1,
                          mr: { sm: 2 },
                          order: { xs: 2, sm: 1 }
                        }}
                        onClick={() => navigate('/checkout', { state: { product: item } })}
                      >
                        Proceed to Checkout
                      </Button>
                      <IconButton 
                        color="error"
                        sx={{ 
                          alignSelf: { xs: 'flex-end', sm: 'center' },
                          order: { xs: 1, sm: 2 }
                        }}
                        onClick={() => handleDeleteClick(item)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

     {/* Delete Confirmation Dialog */}
    <Dialog
        open={deleteDialogOpen}
        onClose={handleCancelDelete}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          Remove Item from Cart?
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            Are you sure you want to remove {itemToDelete?.brandModel} from your cart?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCancelDelete}>Cancel</Button>
          <Button onClick={handleConfirmDelete} color="error" autoFocus>
            Remove
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar Notification with Undo */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert 
          onClose={handleSnackbarClose} 
          severity="success" 
          sx={{ width: '100%' }}
          action={
            <Button color="inherit" size="small" onClick={handleUndo}>
              UNDO
            </Button>
          }
        >
          Item removed from cart successfully!
        </Alert>
      </Snackbar>

    </Box>
  );
}

export default AddToCart;














// import React, { useState } from 'react';/


// import { useCart } from './CartContext';
// import {
//   Box, Typography, Card, CardMedia,
//   IconButton, Grid, Snackbar, Alert, Dialog,
//   DialogTitle, DialogContent, DialogContentText, DialogActions,
//   Button, Stack, Divider
// } from '@mui/material';
// import DeleteIcon from '@mui/icons-material/Delete';
// import AddIcon from '@mui/icons-material/Add';
// import RemoveIcon from '@mui/icons-material/Remove';
// import ShoppingCartCheckoutIcon from '@mui/icons-material/ShoppingCartCheckout';

// function AddToCart() {
//   const { 
//     cart, 
//     removeFromCart, 
//     updateCartItemQuantity,
//     cartCount 
//   } = useCart();
  
//   const [snackbarOpen, setSnackbarOpen] = useState(false);
//   const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
//   const [itemToDelete, setItemToDelete] = useState(null);
//   const [deletedItem, setDeletedItem] = useState(null);

//   // Calculate prices
//   const subtotal = cart.reduce((sum, item) => sum + (item.rent * item.quantity), 0);
//   const deposit = 0; // You can modify this if you have deposit logic
//   const deliveryFee = 0; // Modify if you have delivery fees
//   const gstRate = 0.18; // 18% GST - adjust as needed
//   const gst = subtotal * gstRate;
//   const total = subtotal + deposit + deliveryFee + gst;
//   const savings = 237.30; // This should be calculated based on your discount logic

//   const handleCheckout = () => {
//     console.log('Proceeding to checkout with items:', cart);
//     // navigate('/checkout');
//   };

//   const handleDeleteClick = (item) => {
//     setItemToDelete(item);
//     setDeleteDialogOpen(true);
//   };

//   const handleConfirmDelete = () => {
//     removeFromCart(itemToDelete.id);
//     setDeletedItem(itemToDelete);
//     setDeleteDialogOpen(false);
//     setSnackbarOpen(true);
//     setItemToDelete(null);
//   };

//   const handleCancelDelete = () => {
//     setDeleteDialogOpen(false);
//     setItemToDelete(null);
//   };

//   const handleSnackbarClose = (event, reason) => {
//     if (reason === 'clickaway') return;
//     setSnackbarOpen(false);
//     setDeletedItem(null);
//   };

//   const handleUndo = () => {
//     if (deletedItem) {
//       updateCartItemQuantity(deletedItem.id, deletedItem.quantity);
//       setSnackbarOpen(false);
//       setDeletedItem(null);
//     }
//   };

//   const handleIncrement = (item) => {
//     updateCartItemQuantity(item.id, item.quantity + 1);
//   };

//   const handleDecrement = (item) => {
//     if (item.quantity > 1) {
//       updateCartItemQuantity(item.id, item.quantity - 1);
//     } else {
//       handleDeleteClick(item);
//     }
//   };

//   return (
//     <Box sx={{ padding: 3 }}>
//       <Typography variant="h4" gutterBottom>
//         Your Cart ({cartCount} items)
//       </Typography>

//       {cart.length === 0 ? (
//         <Typography variant="body1">Your cart is empty</Typography>
//       ) : (
//         <Grid container spacing={3}>
//           <Grid item xs={12} md={8}>
//             <Grid container spacing={3} sx={{ mb: 3 }}>
//               {cart.map((item) => (
//                 <Grid item xs={12} key={item.id}>
//                   <Card sx={{ display: 'flex', p: 2 }}>
//                     <CardMedia
//                       component="img"
//                       sx={{ width: 120, height: 120, objectFit: 'contain', mr: 2 }}
//                       image={item.image}
//                       alt={item.brandModel}
//                     />
//                     <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
//                       <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
//                         <Typography variant="h6" gutterBottom>
//                           {item.brandModel}
//                         </Typography>
//                         <IconButton 
//                           color="error"
//                           onClick={() => handleDeleteClick(item)}
//                         >
//                           <DeleteIcon />
//                         </IconButton>
//                       </Box>
//                       <Typography variant="body2" color="text.secondary" gutterBottom>
//                         {item.description}
//                       </Typography>
                      
//                       <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
//                         <Typography variant="body1" sx={{ textDecoration: 'line-through', mr: 1 }}>
//                           ₹{item.originalPrice}/mo
//                         </Typography>
//                         <Typography variant="body1" color="error" sx={{ mr: 1 }}>
//                           -{item.discount}%
//                         </Typography>
//                         <Typography variant="h6">
//                           ₹{item.rent}/mo
//                         </Typography>
//                       </Box>
                      
//                       <Box sx={{ display: 'flex', alignItems: 'center', mt: 'auto' }}>
//                         <Typography variant="body1" sx={{ mr: 2 }}>
//                           Monthly
//                         </Typography>
//                         <Box sx={{ display: 'flex', alignItems: 'center', border: '1px solid #ddd', borderRadius: 1 }}>
//                           <IconButton 
//                             size="small" 
//                             onClick={() => handleDecrement(item)}
//                             disabled={item.quantity <= 1}
//                           >
//                             <RemoveIcon fontSize="small" />
//                           </IconButton>
//                           <Typography variant="body1" sx={{ px: 1 }}>
//                             {item.quantity}
//                           </Typography>
//                           <IconButton size="small" onClick={() => handleIncrement(item)}>
//                             <AddIcon fontSize="small" />
//                           </IconButton>
//                         </Box>
//                       </Box>
//                     </Box>
//                   </Card>
//                 </Grid>
//               ))}
//             </Grid>
//           </Grid>

//           <Grid item xs={12} md={4}>
//             <Card sx={{ p: 3, mb: 3 }}>
//               <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
//                 Rent Cost Breakup
//               </Typography>

//               <Box sx={{ mb: 2 }}>
//                 <Stack spacing={1}>
//                   <Box display="flex" justifyContent="space-between">
//                     <Typography>Total Cost</Typography>
//                     <Typography>₹{subtotal.toFixed(2)}</Typography>
//                   </Box>
//                   <Box display="flex" justifyContent="space-between">
//                     <Typography>Deposit</Typography>
//                     <Typography>₹{deposit.toFixed(2)}</Typography>
//                   </Box>
//                   <Box display="flex" justifyContent="space-between">
//                     <Typography>Delivery Fee</Typography>
//                     <Typography>₹{deliveryFee.toFixed(2)}</Typography>
//                   </Box>
//                   <Box display="flex" justifyContent="space-between">
//                     <Typography>GST</Typography>
//                     <Typography>₹{gst.toFixed(2)}</Typography>
//                   </Box>
//                 </Stack>
//               </Box>

//               <Divider sx={{ my: 2 }} />

//               <Box sx={{ mb: 2 }}>
//                 <Typography variant="subtitle1" gutterBottom>
//                   First Month Rental Amount
//                 </Typography>
//                 <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
//                   ₹{total.toFixed(2)}
//                 </Typography>
//               </Box>

//               <Typography color="success.main" sx={{ fontStyle: 'italic' }}>
//                 Yay! You are saving a total of ₹{savings.toFixed(2)}
//               </Typography>

//               <Button
//                 fullWidth
//                 variant="contained"
//                 size="large"
//                 startIcon={<ShoppingCartCheckoutIcon />}
//                 onClick={handleCheckout}
//                 sx={{
//                   mt: 3,
//                   py: 1.5,
//                   fontWeight: 'bold',
//                   textTransform: 'none',
//                   borderRadius: '8px'
//                 }}
//               >
//                 Proceed to Payment
//               </Button>
//             </Card>
//           </Grid>
//         </Grid>
//       )}

//       {/* Delete Confirmation Dialog */}
//       <Dialog
//         open={deleteDialogOpen}
//         onClose={handleCancelDelete}
//         aria-labelledby="alert-dialog-title"
//         aria-describedby="alert-dialog-description"
//       >
//         <DialogTitle id="alert-dialog-title">
//           Remove Item from Cart?
//         </DialogTitle>
//         <DialogContent>
//           <DialogContentText id="alert-dialog-description">
//             Are you sure you want to remove {itemToDelete?.brandModel} from your cart?
//           </DialogContentText>
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={handleCancelDelete}>Cancel</Button>
//           <Button onClick={handleConfirmDelete} color="error" autoFocus>
//             Remove
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* Snackbar Notification with Undo */}
//       <Snackbar
//         open={snackbarOpen}
//         autoHideDuration={6000}
//         onClose={handleSnackbarClose}
//         anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
//       >
//         <Alert 
//           onClose={handleSnackbarClose} 
//           severity="success" 
//           sx={{ width: '100%' }}
//           action={
//             <Button color="inherit" size="small" onClick={handleUndo}>
//               UNDO
//             </Button>
//           }
//         >
//           Item removed from cart successfully!
//         </Alert>
//       </Snackbar>
//     </Box>
//   );
// }

// export default AddToCart;