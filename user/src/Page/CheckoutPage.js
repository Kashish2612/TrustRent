import React, { useState, useEffect } from 'react';
import {
  Box, Typography, Card, CardContent, Button,
  Divider, Grid, Container, CardMedia
} from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';

function CheckoutPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [product, setProduct] = useState(null);

  useEffect(() => {
    if (!location.state?.product) {
      navigate('/cart');
    } else {
      setProduct(location.state.product);
    }
  }, [location, navigate]);

  if (!product) {
    return null;
  }

  // Proper calculation of all amounts
  const calculatePrices = () => {
    // Convert all values to numbers to ensure calculations work
    const originalPrice = Number(product.originalPrice) || 0;
    const discountPercentage = Number(product.discount) || 0;
    const monthlyRent = Number(product.rent) || 0;
    
    // Calculate discounted price if needed (or use rent directly)
    const discountedPrice = monthlyRent;
    const gstRate = 0.18; // 18% GST
    const gstAmount = discountedPrice * gstRate;
    const total = discountedPrice + gstAmount;
    const savings = originalPrice - discountedPrice;

    return {
      originalPrice,
      discountedPrice,
      gstAmount,
      total,
      savings
    };
  };

  const prices = calculatePrices();

  // Simplified currency formatter
  const formatCurrency = (value) => {
    return `₹${Number(value).toFixed(2)}`;
  };

  const handleConfirmOrder = () => {
    setOrderConfirmed(true);
  };

  if (orderConfirmed) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Card sx={{ p: 3 }}>
          <Typography variant="h4" gutterBottom align="center" color="primary">
            Order Confirmed!
          </Typography>
          <Typography variant="body1" align="center">
            Your {product.brandModel} will be delivered soon.
          </Typography>
        </Card>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        Checkout
      </Typography>
      
      {/* Product Display */}
      <Card sx={{ mb: 3 }}>
        <Box sx={{ display: 'flex', p: 2 }}>
          {product.image && (
            <CardMedia
              component="img"
              sx={{ width: 150, height: 150, objectFit: 'contain', mr: 3 }}
              image={product.image}
              alt={product.brandModel}
            />
          )}
          <Box>
            <Typography variant="h5" fontWeight="bold">
              {product.brandModel}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              {product.description}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', mt: 2, gap: 2 }}>
              
              
              <Typography variant="h6" fontWeight="bold">
                {formatCurrency(product.rent)}/mo
              </Typography>
            </Box>
          </Box>
        </Box>
      </Card>

      {/* Price Breakdown */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Price Breakdown
          </Typography>
          
          <Grid container spacing={2} sx={{display:"flex",flexDirection:"column"}}>
            <Grid item xs={12}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography>Original Price</Typography>
                <Typography>{formatCurrency(prices.originalPrice)}/mo</Typography>
              </Box>
            </Grid>
            
            <Grid item xs={12}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography>Discounted Price</Typography>
                <Typography>{formatCurrency(prices.discountedPrice)}/mo</Typography>
              </Box>
            </Grid>
            
            <Grid item xs={12}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography>GST (18%)</Typography>
                <Typography>{formatCurrency(prices.gstAmount)}</Typography>
              </Box>
            </Grid>
            
            <Grid item xs={12}>
              <Divider sx={{ my: 2 }} />
            </Grid>
            
            <Grid item xs={12}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="h6">First Month Total</Typography>
                <Typography variant="h6" fontWeight="bold">
                  {formatCurrency(prices.total)}
                </Typography>
              </Box>
            </Grid>
            
           
          </Grid>
        </CardContent>
      </Card>
      
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
        <Button 
          variant="contained" 
          size="large"
          onClick={handleConfirmOrder}
          sx={{ px: 4, py: 1.5, fontSize: '1.1rem' }}
          fullWidth
        >
          Confirm & Pay {formatCurrency(prices.total)}
        </Button>
      </Box>
    </Container>
  );
}

export default CheckoutPage;


// import React, { useState, useEffect } from 'react';
// import {
//   Box, Typography, Card, CardContent, Button,
//   Divider, Grid, Container, CardMedia
// } from '@mui/material';
// import { useNavigate, useLocation } from 'react-router-dom';
// import { useOrders } from './OrderContext';
// import { useAuth } from './AuthContext';

// function CheckoutPage() {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const { addOrder } = useOrders();
//   const { user } = useAuth();
//   const [orderConfirmed, setOrderConfirmed] = useState(false);
//   const [product, setProduct] = useState(null);

//   useEffect(() => {
//     if (!location.state?.product) {
//       navigate('/cart');
//     } else {
//       setProduct(location.state.product);
//     }
//   }, [location, navigate]);

//   if (!product) {
//     return null;
//   }

//   const calculatePrices = () => {
//     const originalPrice = Number(product.originalPrice) || 0;
//     const discountPercentage = Number(product.discount) || 0;
//     const monthlyRent = Number(product.rent) || 0;
    
//     const discountedPrice = monthlyRent;
//     const gstRate = 0.18;
//     const gstAmount = discountedPrice * gstRate;
//     const total = discountedPrice + gstAmount;
//     const savings = originalPrice - discountedPrice;

//     return {
//       originalPrice,
//       discountedPrice,
//       gstAmount,
//       total,
//       savings
//     };
//   };

//   const prices = calculatePrices();

//   const formatCurrency = (value) => {
//     return `₹${Number(value).toFixed(2)}`;
//   };

//   const handleConfirmOrder = () => {
//     const order = {
//       id: `order-${Date.now()}`,
//       date: new Date().toISOString(),
//       product: {
//         ...product,
//         image: product.image || '', // Ensure image exists
//       },
//       prices,
//       user: {
//         name: user?.name || 'Guest',
//         email: user?.email || '',
//         userId: user?.id || 'guest',
//       },
//       status: 'confirmed',
//       paymentMethod: 'Credit Card', // You can make this dynamic
//       shippingAddress: '123 Main St, City, Country' // You can make this dynamic
//     };
    
//     addOrder(order);
//     setOrderConfirmed(true);
    
//     // Optionally clear cart here if needed
//     // clearCart(); 
//   };

//   if (orderConfirmed) {
//     return (
//       <Container maxWidth="md" sx={{ py: 4 }}>
//         <Card sx={{ p: 3, textAlign: 'center' }}>
//           <Typography variant="h4" gutterBottom color="primary">
//             Order Confirmed!
//           </Typography>
//           <Typography variant="h6" gutterBottom>
//             Thank you for your purchase, {user?.name || 'Customer'}!
//           </Typography>
//           <Typography variant="body1" paragraph>
//             Your {product.brandModel} will be delivered soon.
//           </Typography>
//           <Typography variant="body1" paragraph>
//             Order ID: {`order-${Date.now()}`}
//           </Typography>
//           <Typography variant="body1" paragraph>
//             We've sent a confirmation to {user?.email || 'your email'}.
//           </Typography>
//           <Button 
//             variant="contained" 
//             onClick={() => navigate('/orderHistory')}
//             sx={{ mt: 3 }}
//           >
//             View Order History
//           </Button>
//         </Card>
//       </Container>
//     );
//   }

//   return (
//     <Container maxWidth="md" sx={{ py: 4 }}>
//       <Typography variant="h4" gutterBottom>
//         Checkout
//       </Typography>
      
//       {/* Customer Information */}
//       <Card sx={{ mb: 3 }}>
//         <CardContent>
//           <Typography variant="h6" gutterBottom>
//             Customer Information
//           </Typography>
//           <Grid container spacing={2}>
//             <Grid item xs={12} sm={6}>
//               <Typography variant="subtitle2">Name</Typography>
//               <Typography>{user?.name || 'Guest'}</Typography>
//             </Grid>
//             <Grid item xs={12} sm={6}>
//               <Typography variant="subtitle2">Email</Typography>
//               <Typography>{user?.email || 'Not provided'}</Typography>
//             </Grid>
//           </Grid>
//         </CardContent>
//       </Card>

//       {/* Product Display */}
//       <Card sx={{ mb: 3 }}>
//         <Box sx={{ display: 'flex', p: 2 }}>
//           {product.image && (
//             <CardMedia
//               component="img"
//               sx={{ width: 150, height: 150, objectFit: 'contain', mr: 3 }}
//               image={product.image}
//               alt={product.brandModel}
//             />
//           )}
//           <Box>
//             <Typography variant="h5" fontWeight="bold">
//               {product.brandModel}
//             </Typography>
//             <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
//               {product.description}
//             </Typography>
//             <Box sx={{ display: 'flex', alignItems: 'center', mt: 2, gap: 2 }}>
//               <Typography variant="h6" fontWeight="bold">
//                 {formatCurrency(product.rent)}/mo
//               </Typography>
//             </Box>
//           </Box>
//         </Box>
//       </Card>

//       {/* Price Breakdown */}
//       <Card sx={{ mb: 3 }}>
//         <CardContent>
//           <Typography variant="h6" gutterBottom>
//             Order Summary
//           </Typography>
          
//           <Grid container spacing={2} sx={{ display: "flex", flexDirection: "column" }}>
//             <Grid item xs={12}>
//               <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
//                 <Typography>Original Price</Typography>
//                 <Typography>{formatCurrency(prices.originalPrice)}</Typography>
//               </Box>
//             </Grid>
            
//             <Grid item xs={12}>
//               <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
//                 <Typography>Discounted Price</Typography>
//                 <Typography color="success.main">-{formatCurrency(prices.savings)}</Typography>
//               </Box>
//             </Grid>
            
//             <Grid item xs={12}>
//               <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
//                 <Typography>Monthly Rental</Typography>
//                 <Typography>{formatCurrency(prices.discountedPrice)}</Typography>
//               </Box>
//             </Grid>
            
//             <Grid item xs={12}>
//               <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
//                 <Typography>GST (18%)</Typography>
//                 <Typography>{formatCurrency(prices.gstAmount)}</Typography>
//               </Box>
//             </Grid>
            
//             <Grid item xs={12}>
//               <Divider sx={{ my: 2 }} />
//             </Grid>
            
//             <Grid item xs={12}>
//               <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
//                 <Typography variant="h6">First Month Total</Typography>
//                 <Typography variant="h6" fontWeight="bold">
//                   {formatCurrency(prices.total)}
//                 </Typography>
//               </Box>
//             </Grid>
//           </Grid>
//         </CardContent>
//       </Card>
      
//       <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
//         <Button 
//           variant="contained" 
//           size="large"
//           onClick={handleConfirmOrder}
//           sx={{ px: 4, py: 1.5, fontSize: '1.1rem' }}
//           fullWidth
//         >
//           Confirm & Pay {formatCurrency(prices.total)}
//         </Button>
//       </Box>
//     </Container>
//   );
// }

// export default CheckoutPage;