

import React, { useEffect, useState } from "react";
import { db } from "./Config/Firebase-config";
import { collection, getDocs } from "firebase/firestore";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Box,
  Avatar,
  CircularProgress,
} from "@mui/material";

const ToolsTableView = ({ drawerOpen }) => {
  const drawerWidth = 250;
  const [groupedItems, setGroupedItems] = useState({});
  const [loading, setLoading] = useState(true);

  const collections = ["power", "hand", "gardening", "specialty", "plumbing"];

  useEffect(() => {
    const fetchAllTools = async () => {
      const groupedData = {};
      try {
        for (const col of collections) {
          const snapshot = await getDocs(collection(db, col));
          const data = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }));
          groupedData[col] = data;
        }
        setGroupedItems(groupedData);
      } catch (error) {
        console.error("Error fetching tools:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllTools();
  }, []);

  return (
     <Box
      sx={{
        transition: "margin 0.3s ease",
        marginLeft: drawerOpen ? `${drawerWidth}px` : '0px',
        padding: 3,
      }}
    >
    <Box sx={{ mt: 12, px: 4 }}>
      <Typography variant="h4" gutterBottom>
        Tool Items (Grouped View)
      </Typography>

      {loading ? (
        <CircularProgress />
      ) : (
        Object.entries(groupedItems).map(([type, items]) => (
          <Box key={type} sx={{ mb: 6 }}>
            <Typography variant="h6" sx={{ mb: 2, textTransform: "capitalize" }}>
              {type} Tools
            </Typography>

            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell><strong>Image</strong></TableCell>
                    <TableCell><strong>Brand/Model</strong></TableCell>
                    <TableCell><strong>Tool Type</strong></TableCell>
                    <TableCell><strong>Description</strong></TableCell>
                    <TableCell><strong>Power Source</strong></TableCell>
                    <TableCell><strong>Voltage/Amps</strong></TableCell>
                    <TableCell><strong>Rent</strong></TableCell>
                    <TableCell><strong>Accessories</strong></TableCell>
                    <TableCell><strong>Safety Guidelines</strong></TableCell>
                    <TableCell><strong>Owner</strong></TableCell>
                    <TableCell><strong>Phone</strong></TableCell>
                    <TableCell><strong>Email</strong></TableCell>
                    <TableCell><strong>City</strong></TableCell>
                    <TableCell><strong>Pincode</strong></TableCell>
                    <TableCell><strong>Delivery</strong></TableCell>
                    <TableCell><strong>Deposit</strong></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {items.map((item) => {
                    const delivery = [];
                    if (item.deliveryOptions?.pickup) delivery.push("Pickup");
                    if (item.deliveryOptions?.courier) delivery.push("Courier");
                    if (item.deliveryOptions?.ownerDelivery) delivery.push("Owner Delivery");

                    return (
                      <TableRow key={item.id}>
                        <TableCell>
                          {item.image ? (
                            <Avatar
                              variant="square"
                              src={item.image}
                              alt={item.brandModel || "Tool"}
                              sx={{ width: 70, height: 70 }}
                            />
                          ) : (
                            "No Image"
                          )}
                        </TableCell>
                        <TableCell>{item.brandModel || "N/A"}</TableCell>
                        <TableCell>{item.tooltype || "N/A"}</TableCell>
                        <TableCell>{item.description || "N/A"}</TableCell>
                        <TableCell>{item.powersource || "N/A"}</TableCell>
                        <TableCell>{item.voltageAmps || "N/A"}</TableCell>
                        <TableCell>{item.rent || "N/A"}</TableCell>
                        <TableCell>{item.accessories || "N/A"}</TableCell>
                        <TableCell>{item.safetyguidelines || "N/A"}</TableCell>
                        <TableCell>{item.name || "N/A"}</TableCell>
                        <TableCell>{item.number || "N/A"}</TableCell>
                        <TableCell>{item.email || "N/A"}</TableCell>
                        <TableCell>{item.city || item.location || "N/A"}</TableCell>
                        <TableCell>{item.pincode || "N/A"}</TableCell>
                        <TableCell>{delivery.length ? delivery.join(", ") : "N/A"}</TableCell>
                        <TableCell>{item.securityDeposit ? "Yes" : "No"}</TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        ))
      )}
    </Box>
    </Box>
  );
};

export default ToolsTableView;
