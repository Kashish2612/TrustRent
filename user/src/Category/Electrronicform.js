// import React, { useState, useEffect } from "react";
// import { db } from "../Config/Firebase-config";
// import { collection, addDoc, getDocs } from "firebase/firestore";
// import Cform from "./Cform";

// import {
//   Box,
//   TextField,
//   Typography,
//   Container,
//   Paper,
//   Button,
//   InputLabel,
//   FormControl,
//   Select,
//   MenuItem,
//   FormGroup,
//   FormControlLabel,
//   Checkbox,
//   Grid,
// } from "@mui/material";

// // Utility function to convert file to Base64
// const convertToBase64 = (file) => {
//   return new Promise((resolve, reject) => {
//     const reader = new FileReader();
//     reader.readAsDataURL(file);
//     reader.onload = () => resolve(reader.result);
//     reader.onerror = (error) => reject(error);
//   });
// };

// function ElectronicForm() {
//   const [formData, setFormData] = useState({
//     name: "",
//     number: "",
//     email: "",
//     city: "",
//     pincode: "",
//     // age: "",
//     rent: "",
//     description: "",
//     image: null,
//     deviceType: "",
//     brandModel: "",
//     os: "",
//     accessories: "",
//     batteryHealth: "",
//     location: "",
//     deliveryOptions: {
//       pickup: false,
//       courier: false,
//       ownerDelivery: false,
//     },
//     maxDeliveryDistance: "",
//     technicalRestrictions: "",
//     securityDeposit: false,
//   });

//   const [imagePreview, setImagePreview] = useState(null);
//   const [petList, setPetList] = useState([]);

//   useEffect(() => {
//     const fetchPets = async () => {
//       try {
//         // You might want to fetch from all collections or just one
//         const snapshot = await getDocs(collection(db, "laptops")); // Default collection
//         const pets = snapshot.docs.map((doc) => ({
//           id: doc.id,
//           ...doc.data(),
//         }));
//         setPetList(pets);
//       } catch (err) {
//         console.error("Error fetching pets:", err);
//       }
//     };
//     fetchPets();
//   }, []);

//   useEffect(() => {
//     if (formData.image) {
//       const objectURL = URL.createObjectURL(formData.image);
//       setImagePreview(objectURL);
//       return () => URL.revokeObjectURL(objectURL);
//     }
//   }, [formData.image]);

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setFormData((prev) => ({ ...prev, image: file }));
//     }
//   };

//   const handleCheckboxChange = (e) => {
//     const { name, checked } = e.target;
//     if (["pickup", "courier", "ownerDelivery"].includes(name)) {
//       setFormData((prev) => ({
//         ...prev,
//         deliveryOptions: { ...prev.deliveryOptions, [name]: checked },
//       }));
//     } else {
//       setFormData((prev) => ({ ...prev, [name]: checked }));
//     }
//   };

//   const handleSubmit = async () => {
//     try {
//       let base64Image = "";

//       if (formData.image) {
//         base64Image = await convertToBase64(formData.image);
//       }

//       const newItem = {
//         ...formData,
//         image: base64Image,
//         timestamp: new Date().toISOString() // Add timestamp for sorting
//       };

//       // Determine the collection based on device type
//       let collectionName;
//       switch(formData.deviceType) {
//         case "laptop":
//           collectionName = "laptops";
//           break;
//         case "phone":
//           collectionName = "phones";
//           break;
//         case "tv":
//           collectionName = "tvs";
//           break;
//         case "camera":
//           collectionName = "cameras";
//           break;
//         case "drone":
//           collectionName = "drones";
//           break;
//         case "console":
//           collectionName = "gaming_consoles";
//           break;
//         default:
//           collectionName = "other_electronics";
//       }

//       const docRef = await addDoc(collection(db, collectionName), newItem);
//       console.log(`Item added to ${collectionName} with ID:`, docRef.id);

//       setPetList([...petList, newItem]);
//       setFormData({
//         name: "",
//         number: "",
//         email: "",
//         city: "",
//         pincode: "",
//         // age: "",
//         rent: "",
//         description: "",
//         image: null,
//         deviceType: "",
//         brandModel: "",
//         os: "",
//         accessories: "",
//         batteryHealth: "",
//         location: "",
//         deliveryOptions: {
//           pickup: false,
//           courier: false,
//           ownerDelivery: false,
//         },
//         maxDeliveryDistance: "",
//         technicalRestrictions: "",
//         securityDeposit: false,
//       });
//       setImagePreview(null);
      
//       alert("Item submitted successfully!");
//     } catch (error) {
//       console.error("Error adding item:", error);
//       alert("Failed to add item.");
//     }
//   };

//   return (
//     <Box sx={{ mt: 13 }}>
//               <Cform />
//       <Typography
//         variant="h4"
//         align="center"
//         sx={{ fontWeight: "bold", mb: 2, mt: 3 }}
//         color="primary"
//       >
//         Sell an Electronic Item
//       </Typography>

//       <Grid container spacing={2} justifyContent="center">
//         {/* Owner Details */}
//         <Grid item xs={12} md={4}>
//           <Paper elevation={3} sx={{ p: 4, height: "100%", width: "380px" }}>
//             <Typography variant="h5" sx={{ mb: 2, fontWeight: "bold" }}>
//               Owner Details
//             </Typography>
//             <Box display="flex" flexDirection="column" gap={2}>
//               <TextField
//                 label="Full Name"
//                 name="name"
//                 fullWidth
//                 value={formData.name}
//                 onChange={handleInputChange}
//                 required
//               />
//               <TextField
//                 label="Phone Number"
//                 name="number"
//                 fullWidth
//                 value={formData.number}
//                 onChange={handleInputChange}
//                 required
//               />
//               <TextField
//                 label="Email Address"
//                 name="email"
//                 fullWidth
//                 value={formData.email}
//                 onChange={handleInputChange}
//                 required
//               />
//               <TextField
//                 label="City"
//                 fullWidth
//                 name="city"
//                 value={formData.city}
//                 onChange={handleInputChange}
//                 required
//               />
//               <TextField
//                 label="Pin Code"
//                 name="pincode"
//                 fullWidth
//                 value={formData.pincode}
//                 onChange={handleInputChange}
//                 required
//               />
//               <TextField
//                 label="Item Description (brand, condition, etc.)"
//                 multiline
//                 rows={4}
//                 fullWidth
//                 name="description"
//                 value={formData.description}
//                 onChange={handleInputChange}
//                 required
//               />
//             </Box>
//           </Paper>
//         </Grid>

//         {/* Electronic Details */}
//         <Grid item xs={12} md={6}>
//           <Paper elevation={3} sx={{ p: 4, height: "100%", width: "600px" }}>
//             <Typography variant="h5" sx={{ mb: 2, fontWeight: "bold" }}>
//               Electronic Item Details
//             </Typography>
//             <Box display="flex" flexDirection="column" gap={2}>
//               <Box display="flex" gap={2}>
//                 <FormControl fullWidth required>
//                   <InputLabel>Device Type *</InputLabel>
//                   <Select
//                     name="deviceType"
//                     value={formData.deviceType}
//                     onChange={handleInputChange}
//                     required
//                   >
//                     <MenuItem value="laptop">Laptop</MenuItem>
//                     <MenuItem value="camera">Camera</MenuItem>
//                     <MenuItem value="drone">Drone</MenuItem>
//                     <MenuItem value="phone">Phone</MenuItem>
//                     <MenuItem value="console">Gaming Console</MenuItem>
//                     <MenuItem value="tv">TV</MenuItem>
//                     <MenuItem value="other">Other</MenuItem>
//                   </Select>
//                 </FormControl>

//                 <TextField
//                   label="Brand / Model *"
//                   fullWidth
//                   name="brandModel"
//                   value={formData.brandModel}
//                   onChange={handleInputChange}
//                   required
//                 />

//                 <FormControl fullWidth>
//                   <InputLabel>Operating System</InputLabel>
//                   <Select
//                     name="os"
//                     value={formData.os}
//                     onChange={handleInputChange}
//                   >
//                     <MenuItem value="android">Android</MenuItem>
//                     <MenuItem value="ios">iOS</MenuItem>
//                     <MenuItem value="windows">Windows</MenuItem>
//                     <MenuItem value="macos">macOS</MenuItem>
//                     <MenuItem value="linux">Linux</MenuItem>
//                     <MenuItem value="harmonyos">HarmonyOS</MenuItem>
//                     <MenuItem value="other">Other</MenuItem>
//                   </Select>
//                 </FormControl>
//               </Box>
//               <Box display="flex" flexDirection="row" gap={1}>
//                 <TextField
//                   label="Battery Health"
//                   name="batteryHealth"
//                   value={formData.batteryHealth}
//                   onChange={handleInputChange}
//                   fullWidth
//                 />
//                 <TextField 
//                   label="Price (₹)" 
//                   name="price" 
//                   value={formData.rent} 
//                   onChange={handleInputChange} 
//                   fullWidth 
//                   required 
//                   type="number"
//                 />
//               </Box>
//               <TextField
//                 label="Accessories Included"
//                 name="accessories"
//                 value={formData.accessories}
//                 onChange={handleInputChange}
//                 fullWidth
//                 helperText="e.g.,Battery Charger / Charging Hub"
//               />
             
//               <TextField
//                 label="Item Location *"
//                 name="location"
//                 value={formData.location}
//                 onChange={handleInputChange}
//                 fullWidth
//                 required
//               />
//               <Typography variant="h6" mt={1}>
//                 Delivery Options
//               </Typography>
//               <FormGroup row>
//                 <FormControlLabel
//                   control={
//                     <Checkbox
//                       checked={formData.deliveryOptions.pickup}
//                       onChange={handleCheckboxChange}
//                       name="pickup"
//                     />
//                   }
//                   label="Pickup"
//                 />
//                 <FormControlLabel
//                   control={
//                     <Checkbox
//                       checked={formData.deliveryOptions.courier}
//                       onChange={handleCheckboxChange}
//                       name="courier"
//                     />
//                   }
//                   label="Courier"
//                 />
//                 <FormControlLabel
//                   control={
//                     <Checkbox
//                       checked={formData.deliveryOptions.ownerDelivery}
//                       onChange={handleCheckboxChange}
//                       name="ownerDelivery"
//                     />
//                   }
//                   label="Owner Delivery"
//                 />
//               </FormGroup>

//               <TextField
//                 label="Max Distance for Delivery (km)"
//                 name="maxDeliveryDistance"
//                 value={formData.maxDeliveryDistance}
//                 onChange={handleInputChange}
//                 fullWidth
//                 type="number"
//               />

//               <TextField
//                 label="Technical Restrictions"
//                 multiline
//                 rows={3}
//                 name="technicalRestrictions"
//                 value={formData.technicalRestrictions}
//                 onChange={handleInputChange}
//                 fullWidth
//               />

//               <FormControlLabel
//                 control={
//                   <Checkbox
//                     checked={formData.securityDeposit}
//                     onChange={handleCheckboxChange}
//                     name="securityDeposit"
//                   />
//                 }
//                 label="Security Deposit Required"
//               />

//               <Button variant="outlined" component="label">
//                 Upload Image *
//                 <input
//                   hidden
//                   type="file"
//                   accept="image/*"
//                   onChange={handleImageChange}
//                   required
//                 />
//               </Button>

//               {imagePreview && (
//                 <Box mt={2}>
//                   <img
//                     src={imagePreview}
//                     alt="Preview"
//                     width="100%"
//                     style={{ maxHeight: 200, objectFit: 'contain' }}
//                   />
//                 </Box>
//               )}
//             </Box>
//           </Paper>
//         </Grid>
//       </Grid>

//       <Box display="flex" justifyContent="center" mt={2}>
//         <Button 
//           variant="contained" 
//           color="primary" 
//           onClick={handleSubmit}
//           size="large"
//           disabled={
//             !formData.name || 
//             !formData.number || 
//             !formData.email || 
//             !formData.city || 
//             !formData.pincode || 
//             !formData.description || 
//             !formData.deviceType || 
//             !formData.brandModel || 
//             !formData.location || 
//             !formData.rent ||
//             !formData.image
//           }
//         >
//           Submit
//         </Button>
//       </Box>
//     </Box>
//   );
// }

// export default ElectronicForm;





import React, { useState, useEffect } from "react";
import { db } from "../Config/Firebase-config";
import { collection, addDoc, getDocs } from "firebase/firestore";
import Cform from "./Cform";

import {
  Box,
  TextField,
  Typography,
  Container,
  Paper,
  Button,
  InputLabel,
  FormControl,
  Select,
  MenuItem,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Grid,
  useTheme,
  useMediaQuery,
} from "@mui/material";

// Utility function to convert file to Base64
const convertToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });
};

function ElectronicForm() {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));

  const [formData, setFormData] = useState({
    name: "",
    number: "",
    email: "",
    city: "",
    pincode: "",
    rent: "",
    description: "",
    image: null,
    deviceType: "",
    brandModel: "",
    os: "",
    accessories: "",
    batteryHealth: "",
    location: "",
    deliveryOptions: {
      pickup: false,
      courier: false,
      ownerDelivery: false,
    },
    maxDeliveryDistance: "",
    technicalRestrictions: "",
    securityDeposit: false,
  });

  const [imagePreview, setImagePreview] = useState(null);
  const [petList, setPetList] = useState([]);

  useEffect(() => {
    const fetchPets = async () => {
      try {
        const snapshot = await getDocs(collection(db, "laptops"));
        const pets = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setPetList(pets);
      } catch (err) {
        console.error("Error fetching pets:", err);
      }
    };
    fetchPets();
  }, []);

  useEffect(() => {
    if (formData.image) {
      const objectURL = URL.createObjectURL(formData.image);
      setImagePreview(objectURL);
      return () => URL.revokeObjectURL(objectURL);
    }
  }, [formData.image]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({ ...prev, image: file }));
    }
  };

  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;
    if (["pickup", "courier", "ownerDelivery"].includes(name)) {
      setFormData((prev) => ({
        ...prev,
        deliveryOptions: { ...prev.deliveryOptions, [name]: checked },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: checked }));
    }
  };

  const handleSubmit = async () => {
    try {
      let base64Image = "";

      if (formData.image) {
        base64Image = await convertToBase64(formData.image);
      }

      const newItem = {
        ...formData,
        image: base64Image,
        timestamp: new Date().toISOString(),
      };

      let collectionName;
      switch (formData.deviceType) {
        case "laptop":
          collectionName = "laptops";
          break;
        case "phone":
          collectionName = "phones";
          break;
        case "tv":
          collectionName = "tvs";
          break;
        case "camera":
          collectionName = "cameras";
          break;
        case "drone":
          collectionName = "drones";
          break;
        case "console":
          collectionName = "gaming_consoles";
          break;
        default:
          collectionName = "other_electronics";
      }

      const docRef = await addDoc(collection(db, collectionName), newItem);
      console.log(`Item added to ${collectionName} with ID:`, docRef.id);

      setPetList([...petList, newItem]);
      setFormData({
        name: "",
        number: "",
        email: "",
        city: "",
        pincode: "",
        rent: "",
        description: "",
        image: null,
        deviceType: "",
        brandModel: "",
        os: "",
        accessories: "",
        batteryHealth: "",
        location: "",
        deliveryOptions: {
          pickup: false,
          courier: false,
          ownerDelivery: false,
        },
        maxDeliveryDistance: "",
        technicalRestrictions: "",
        securityDeposit: false,
      });
      setImagePreview(null);

      alert("Item submitted successfully!");
    } catch (error) {
      console.error("Error adding item:", error);
      alert("Failed to add item.");
    }
  };

  return (
    <Box sx={{  }}>
      <Cform />
      <Typography
        variant="h4"
        align="center"
        sx={{ fontWeight: "bold", mb: 2, mt: 3 }}
        color="primary"
      >
        Sell an Electronic Item
      </Typography>

      <Container maxWidth="lg">
        <Grid container spacing={3} justifyContent="center">
          {/* Owner Details */}
          <Grid item xs={12} md={5}>
            <Paper elevation={3} sx={{ p: 4, height: "100%" }}>
              <Typography variant="h5" sx={{ mb: 2, fontWeight: "bold" }}>
                Owner Details
              </Typography>
              <Box display="flex" flexDirection="column" gap={2}>
                <TextField
                  label="Full Name"
                  name="name"
                  fullWidth
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
                <TextField
                  label="Phone Number"
                  name="number"
                  fullWidth
                  value={formData.number}
                  onChange={handleInputChange}
                  required
                />
                <TextField
                  label="Email Address"
                  name="email"
                  fullWidth
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
                <TextField
                  label="City"
                  fullWidth
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  required
                />
                <TextField
                  label="Pin Code"
                  name="pincode"
                  fullWidth
                  value={formData.pincode}
                  onChange={handleInputChange}
                  required
                />
                <TextField
                  label="Item Description (brand, condition, etc.)"
                  multiline
                  rows={4}
                  fullWidth
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                />
              </Box>
            </Paper>
          </Grid>

          {/* Electronic Details */}
          <Grid item xs={12} md={7}>
            <Paper elevation={3} sx={{ p: 4, height: "100%" }}>
              <Typography variant="h5" sx={{ mb: 2, fontWeight: "bold" }}>
                Electronic Item Details
              </Typography>
              <Box display="flex" flexDirection="column" gap={2}>
                <Box display="flex" flexDirection={isSmallScreen ? "column" : "row"} gap={2}>
                  <FormControl fullWidth required>
                    <InputLabel>Device Type *</InputLabel>
                    <Select
                      name="deviceType"
                      value={formData.deviceType}
                      onChange={handleInputChange}
                      required
                    >
                      <MenuItem value="laptop">Laptop</MenuItem>
                      <MenuItem value="camera">Camera</MenuItem>
                      <MenuItem value="drone">Drone</MenuItem>
                      <MenuItem value="phone">Phone</MenuItem>
                      <MenuItem value="console">Gaming Console</MenuItem>
                      <MenuItem value="tv">TV</MenuItem>
                      <MenuItem value="other">Other</MenuItem>
                    </Select>
                  </FormControl>

                  <TextField
                    label="Brand / Model *"
                    fullWidth
                    name="brandModel"
                    value={formData.brandModel}
                    onChange={handleInputChange}
                    required
                  />
                </Box>

                <Box display="flex" flexDirection={isSmallScreen ? "column" : "row"} gap={2}>
                  <FormControl fullWidth>
                    <InputLabel>Operating System</InputLabel>
                    <Select
                      name="os"
                      value={formData.os}
                      onChange={handleInputChange}
                    >
                      <MenuItem value="android">Android</MenuItem>
                      <MenuItem value="ios">iOS</MenuItem>
                      <MenuItem value="windows">Windows</MenuItem>
                      <MenuItem value="macos">macOS</MenuItem>
                      <MenuItem value="linux">Linux</MenuItem>
                      <MenuItem value="harmonyos">HarmonyOS</MenuItem>
                      <MenuItem value="other">Other</MenuItem>
                    </Select>
                  </FormControl>

                  <TextField
                    label="Battery Health"
                    name="batteryHealth"
                    value={formData.batteryHealth}
                    onChange={handleInputChange}
                    fullWidth
                  />
                </Box>

                <Box display="flex" flexDirection={isSmallScreen ? "column" : "row"} gap={2}>
                  <TextField
                    label="Price (₹)"
                    name="rent"
                    value={formData.rent}
                    onChange={handleInputChange}
                    fullWidth
                    required
                    type="number"
                  />
                  <TextField
                    label="Item Location *"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    fullWidth
                    required
                  />
                </Box>

                <TextField
                  label="Accessories Included"
                  name="accessories"
                  value={formData.accessories}
                  onChange={handleInputChange}
                  fullWidth
                  helperText="e.g., Battery Charger / Charging Hub"
                />

                <Box>
                  <Typography variant="h6" mt={1}>
                    Delivery Options
                  </Typography>
                  <FormGroup row sx={{ flexWrap: isSmallScreen ? "wrap" : "nowrap" }}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={formData.deliveryOptions.pickup}
                          onChange={handleCheckboxChange}
                          name="pickup"
                        />
                      }
                      label="Pickup"
                    />
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={formData.deliveryOptions.courier}
                          onChange={handleCheckboxChange}
                          name="courier"
                        />
                      }
                      label="Courier"
                    />
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={formData.deliveryOptions.ownerDelivery}
                          onChange={handleCheckboxChange}
                          name="ownerDelivery"
                        />
                      }
                      label="Owner Delivery"
                    />
                  </FormGroup>
                </Box>

                <TextField
                  label="Max Distance for Delivery (km)"
                  name="maxDeliveryDistance"
                  value={formData.maxDeliveryDistance}
                  onChange={handleInputChange}
                  fullWidth
                  type="number"
                />

                <TextField
                  label="Technical Restrictions"
                  multiline
                  rows={3}
                  name="technicalRestrictions"
                  value={formData.technicalRestrictions}
                  onChange={handleInputChange}
                  fullWidth
                />

                <Box display="flex" flexDirection={isSmallScreen ? "column" : "row"} gap={2} alignItems="center">
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={formData.securityDeposit}
                        onChange={handleCheckboxChange}
                        name="securityDeposit"
                      />
                    }
                    label="Security Deposit Required"
                  />

                  <Button variant="outlined" component="label" sx={{ mt: isSmallScreen ? 2 : 0 }}>
                    Upload Image *
                    <input
                      hidden
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      required
                    />
                  </Button>
                </Box>

                {imagePreview && (
                  <Box mt={2}>
                    <img
                      src={imagePreview}
                      alt="Preview"
                      width="100%"
                      style={{ maxHeight: 200, objectFit: "contain" }}
                    />
                  </Box>
                )}
              </Box>
            </Paper>
          </Grid>
        </Grid>

        <Box display="flex" justifyContent="center" mt={4} mb={4}>
          <Button
            variant="contained"
            color="primary"
            onClick={handleSubmit}
            size="large"
            disabled={
              !formData.name ||
              !formData.number ||
              !formData.email ||
              !formData.city ||
              !formData.pincode ||
              !formData.description ||
              !formData.deviceType ||
              !formData.brandModel ||
              !formData.location ||
              !formData.rent ||
              !formData.image
            }
          >
            Submit
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

export default ElectronicForm;

