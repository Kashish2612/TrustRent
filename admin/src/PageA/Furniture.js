// import React, { useEffect, useState } from "react";
// import { db } from "./Config/Firebase-config";
// import { collection, getDocs } from "firebase/firestore";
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
//   CircularProgress,
//   Avatar,
// } from "@mui/material";

// const FTableView = ({ drawerOpen })  => {
//   const drawerWidth = 250;
//   const [items, setItems] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // Your furniture collections to fetch from Firestore
//   const collections = [
//     "chair",
//     "diningroom",
//     "livingroom",
//     "storage",
//     "study",
//     "table",
//   ];

//   useEffect(() => {
//     const fetchAllFurniture = async () => {
//       let allData = [];
//       try {
//         for (const col of collections) {
//           const snapshot = await getDocs(collection(db, col));
//           const data = snapshot.docs.map((doc) => ({
//             id: doc.id,
//             collection: col,
//             ...doc.data(),
//           }));
//           allData = [...allData, ...data];
//         }
//         setItems(allData);
//       } catch (error) {
//         console.error("Error fetching data:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchAllFurniture();
//   }, []);

//   return (
//     <Box
//           sx={{
//             transition: "margin 0.3s ease",
//             marginLeft: drawerOpen ? `${drawerWidth}px` : '0px',
//             padding: 3,
//           }}
//         >
         
        
//     <Box sx={{ marginTop: "100px", px: 4 }}>
//       <Typography variant="h4" gutterBottom>
//         Furniture Items 
//       </Typography>

//       {loading ? (
//         <CircularProgress />
//       ) : (
//         <TableContainer component={Paper}>
//           <Table sx={{ minWidth: 950 }} aria-label="furniture table">
//             <TableHead>
//               <TableRow>
//                 <TableCell><strong>Furniture Type</strong></TableCell>
//                 <TableCell><strong>Image</strong></TableCell>
//                 <TableCell><strong>Material</strong></TableCell>
//                 <TableCell><strong>Description</strong></TableCell>
//                 <TableCell><strong>Owner</strong></TableCell>
//                 <TableCell><strong>City</strong></TableCell>
//                 <TableCell><strong>Rent/Day</strong></TableCell>
//                 <TableCell><strong>Accessories</strong></TableCell>
//                 <TableCell><strong>Finish Color</strong></TableCell>
//                 <TableCell><strong>Technical Restrictions</strong></TableCell>
//                 <TableCell><strong>Security Deposit</strong></TableCell>
//                 <TableCell><strong>Delivery Options</strong></TableCell>
//               </TableRow>
//             </TableHead>
//             <TableBody>
//               {items.map((item) => {
//                 // Compose delivery options string
//                 const deliveryOpts = [];
//                 if (item.deliveryOptions) {
//                   if (item.deliveryOptions.courier) deliveryOpts.push("Courier");
//                   if (item.deliveryOptions.ownerDelivery) deliveryOpts.push("Owner Delivery");
//                   if (item.deliveryOptions.pickup) deliveryOpts.push("Pickup");
//                 }

//                 return (
//                   <TableRow key={item.id}>
//                     <TableCell>{item.furnituretype || item.collection || "N/A"}</TableCell>
//                     <TableCell>
//                       {item.image ? (
//                         <Avatar
//                           variant="square"
//                           src={item.image}
//                           alt={item.furnituretype || "Furniture Image"}
//                           sx={{ width: 80, height: 80 }}
//                         />
//                       ) : (
//                         "No Image"
//                       )}
//                     </TableCell>
//                     <TableCell>{item.material || "N/A"}</TableCell>
//                     <TableCell>{item.description || "No description"}</TableCell>
//                     <TableCell>{item.name || "N/A"}</TableCell>
//                     <TableCell>{item.city || item.location || "N/A"}</TableCell>
//                     <TableCell>{item.rent || item.price || "N/A"}</TableCell>
//                     <TableCell>{item.accessories || "N/A"}</TableCell>
//                     <TableCell>{item.finishColor || "N/A"}</TableCell>
//                     <TableCell>{item.technicalRestrictions || "N/A"}</TableCell>
//                     <TableCell>{item.securityDeposit ? "Yes" : "No"}</TableCell>
//                     <TableCell>{deliveryOpts.length > 0 ? deliveryOpts.join(", ") : "N/A"}</TableCell>
//                   </TableRow>
//                 );
//               })}
//             </TableBody>
//           </Table>
//         </TableContainer>
//       )}
//     </Box>
//     </Box>
//   );
// };

// export default FTableView;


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
  CircularProgress,
  Avatar,
} from "@mui/material";

const FTableView = ({ drawerOpen }) => {
  const drawerWidth = 250;
  const [groupedItems, setGroupedItems] = useState({});
  const [loading, setLoading] = useState(true);

  const collections = [
    "chair",
    "diningroom",
    "livingroom",
    "storage",
    "study",
    "table",
  ];

  useEffect(() => {
    const fetchFurnitureData = async () => {
      const grouped = {};
      try {
        for (const col of collections) {
          const snapshot = await getDocs(collection(db, col));
          const data = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }));
          grouped[col] = data;
        }
        setGroupedItems(grouped);
      } catch (error) {
        console.error("Error fetching furniture data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFurnitureData();
  }, []);

  return (
    <Box
      sx={{
        transition: "margin 0.3s ease",
        marginLeft: drawerOpen ? `${drawerWidth}px` : "0px",
        padding: 3,
      }}
    >
      <Box sx={{ marginTop: "100px", px: 4 }}>
        <Typography variant="h4" gutterBottom>
          Furniture Items (Grouped View)
        </Typography>

        {loading ? (
          <CircularProgress />
        ) : (
          Object.entries(groupedItems).map(([type, items]) => (
            <Box key={type} sx={{ mb: 6 }}>
              <Typography variant="h6" sx={{ mb: 2, textTransform: "capitalize" }}>
                {type.replace("_", " ")}
              </Typography>

              <TableContainer component={Paper}>
                <Table sx={{ minWidth: 950 }}>
                  <TableHead>
                    <TableRow>
                      <TableCell><strong>Image</strong></TableCell>
                      <TableCell><strong>Material</strong></TableCell>
                      <TableCell><strong>Description</strong></TableCell>
                      <TableCell><strong>Owner</strong></TableCell>
                      <TableCell><strong>City</strong></TableCell>
                      <TableCell><strong>Rent/Day</strong></TableCell>
                      <TableCell><strong>Accessories</strong></TableCell>
                      <TableCell><strong>Finish Color</strong></TableCell>
                      <TableCell><strong>Technical Restrictions</strong></TableCell>
                      <TableCell><strong>Security Deposit</strong></TableCell>
                      <TableCell><strong>Delivery Options</strong></TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {items.map((item) => {
                      const deliveryOpts = [];
                      if (item.deliveryOptions?.courier) deliveryOpts.push("Courier");
                      if (item.deliveryOptions?.ownerDelivery) deliveryOpts.push("Owner Delivery");
                      if (item.deliveryOptions?.pickup) deliveryOpts.push("Pickup");

                      return (
                        <TableRow key={item.id}>
                          <TableCell>
                            {item.image ? (
                              <Avatar
                                variant="square"
                                src={item.image}
                                alt={item.furnituretype || "Furniture Image"}
                                sx={{ width: 80, height: 80 }}
                              />
                            ) : (
                              "No Image"
                            )}
                          </TableCell>
                          <TableCell>{item.material || "N/A"}</TableCell>
                          <TableCell>{item.description || "No description"}</TableCell>
                          <TableCell>{item.name || "N/A"}</TableCell>
                          <TableCell>{item.city || item.location || "N/A"}</TableCell>
                          <TableCell>{item.rent || item.price || "N/A"}</TableCell>
                          <TableCell>{item.accessories || "N/A"}</TableCell>
                          <TableCell>{item.finishColor || "N/A"}</TableCell>
                          <TableCell>{item.technicalRestrictions || "N/A"}</TableCell>
                          <TableCell>{item.securityDeposit ? "Yes" : "No"}</TableCell>
                          <TableCell>{deliveryOpts.length > 0 ? deliveryOpts.join(", ") : "N/A"}</TableCell>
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

export default FTableView;
