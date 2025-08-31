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


const Vtruck = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const fetchElectronicItems = async () => {
      try {
        const snapshot = await getDocs(collection(db, "truck"));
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
                      <strong>Vehicle Type:</strong> {item.vehicletype || item.vehicletype || "N/A"}
                    </Typography>
                    <Typography variant="body2">
                      <strong>Fuel Type :</strong> {item.fueltype || "N/A"}
                    </Typography>
                    <Typography variant="body2">
                      <strong>VIN:</strong> {item.vin || item.vin || "N/A"}
                    </Typography>
                    <Typography variant="body2">
                      <strong> Mileage:</strong> {item.mileage || "N/A"}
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
                                    {/* <FavoriteBorderIcon
                                      sx={{
                                        fontSize: "30px",
                  
                                        cursor: "pointer",
                                        color: "grey.600",
                                        transition: "transform 0.3s ease, ",
                                        "&:hover": {
                                          transform: "translateY(-5px)",
                                        },
                                      }}
                                    /> */}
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
  export default Vtruck;