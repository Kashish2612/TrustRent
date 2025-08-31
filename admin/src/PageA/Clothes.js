// import React from 'react'
// import { Box } from "@mui/material";

// function Electronic({ drawerOpen }) {
//      const drawerWidth = 250;
//   return (
//     <Box
//       sx={{
//         transition: "margin 0.3s ease",
//         marginLeft: drawerOpen ? `${drawerWidth}px` : '0px',
//         padding: 3,
//       }}
//     >
//       <h1>Clothes page</h1>
//     </Box>
//   )
// }

// export default Electronic

import React, { useEffect, useState } from "react";
import { db } from "./Config/Firebase-config";
import { collection, getDocs } from "firebase/firestore";
import {
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Avatar,
} from "@mui/material";

const FashionTableView = ({ drawerOpen }) => {
  const drawerWidth = 250;

  const [groupedItems, setGroupedItems] = useState({});

  useEffect(() => {
    const fetchAllFashionItems = async () => {
      try {
        const collections = ["women", "men", "kide"];
        let allItems = [];

        for (let col of collections) {
          const snapshot = await getDocs(collection(db, col));
          const list = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }));
          allItems = allItems.concat(list);
        }

        // Group by clothestype
        const grouped = allItems.reduce((acc, item) => {
          const type = item.clothestype || "Other";
          if (!acc[type]) acc[type] = [];
          acc[type].push(item);
          return acc;
        }, {});

        setGroupedItems(grouped);
      } catch (error) {
        console.error("Error fetching fashion items:", error);
      }
    };

    fetchAllFashionItems();
  }, []);

  return (
    <Box
      sx={{
        transition: "margin 0.3s ease",
        marginLeft: drawerOpen ? `${drawerWidth}px` : "0px",
        padding: 3,
      }}
    >
      <div style={{ marginTop: "100px", padding: "20px" }}>
        <Typography variant="h4" gutterBottom>
          Fashion Items Table View
        </Typography>

        {Object.keys(groupedItems).map((type) => (
          <Box key={type} mb={6}>
            <Typography variant="h6" gutterBottom sx={{ mt: 4 }}>
              {type}
            </Typography>
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>
                      <strong>Brand Model</strong>
                    </TableCell>
                    <TableCell>
                      <strong>Image</strong>
                    </TableCell>

                    <TableCell>
                      <strong>Description</strong>
                    </TableCell>
                    <TableCell>
                      <strong>Brand</strong>
                    </TableCell>
                    <TableCell>
                      <strong>Rent</strong>
                    </TableCell>
                    <TableCell>
                      <strong>Accessories</strong>
                    </TableCell>
                    <TableCell>
                      <strong>Location</strong>
                    </TableCell>
                    <TableCell>
                      <strong>Owner</strong>
                    </TableCell>
                    <TableCell>
                      <strong>Phone</strong>
                    </TableCell>
                    <TableCell>
                      <strong>Email</strong>
                    </TableCell>
                    <TableCell>
                      <strong>City</strong>
                    </TableCell>
                    <TableCell>
                      <strong>Pincode</strong>
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {groupedItems[type].map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>{item.brand || "N/A"}</TableCell>
                      <TableCell>
                        {item.image ? (
                          <Avatar
                            variant="square"
                            src={item.image}
                            alt={item.brand || "Clothes Image"}
                            sx={{ width: 70, height: 70 }}
                          />
                        ) : (
                          "No Image"
                        )}
                      </TableCell>
                      <TableCell>{item.description || "N/A"}</TableCell>
                      <TableCell>{item.brand || "N/A"}</TableCell>
                      <TableCell>{item.rent || "N/A"}</TableCell>
                      <TableCell>{item.accessories || "N/A"}</TableCell>
                      <TableCell>{item.location || "N/A"}</TableCell>
                      <TableCell>{item.name || "N/A"}</TableCell>
                      <TableCell>{item.number || "N/A"}</TableCell>
                      <TableCell>{item.email || "N/A"}</TableCell>
                      <TableCell>{item.city || "N/A"}</TableCell>
                      <TableCell>{item.pincode || "N/A"}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        ))}
      </div>
    </Box>
  );
};

export default FashionTableView;
