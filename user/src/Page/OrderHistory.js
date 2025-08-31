import React from 'react';
import { useOrders } from './OrderContext';
import {
  Container, Typography, Card, CardContent,
  Box, Divider, CardMedia, Grid
} from '@mui/material';

function OrderHistoryPage() {
  const { orders } = useOrders();

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        Order History
      </Typography>
      
      {orders.length === 0 ? (
        <Typography variant="body1">You have no orders yet.</Typography>
      ) : (
        orders.map(order => (
          <Card key={order.id} sx={{ mb: 3 }}>
            <CardContent>
              <Grid container spacing={2}>
                <Grid item xs={12} md={8}>
                  <Typography variant="h6">{order.product.brandModel}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Ordered on: {new Date(order.date).toLocaleDateString()}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Status: {order.status}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Ordered by: {order.user}
                  </Typography>
                  <Typography variant="body1" sx={{ mt: 2 }}>
                    Total: ₹{order.prices.total.toFixed(2)}
                  </Typography>
                </Grid>
                <Grid item xs={12} md={4}>
                  {order.product.image && (
                    <CardMedia
                      component="img"
                      sx={{ width: '100%', height: 120, objectFit: 'contain' }}
                      image={order.product.image}
                      alt={order.product.brandModel}
                    />
                  )}
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        ))
      )}
    </Container>
  );
}

export default OrderHistoryPage;