// import React, { useState, useEffect } from "react";
// import Cform from "./Cform";

// import { db } from "../Config/Firebase-config";
// import { collection, addDoc, getDocs } from "firebase/firestore";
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

// function Vehicalesfrom() {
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
//     vehicletype: "",
//     brandModel: "",
//     vin: "",
//     accessories: "",
//     location: "",
//     mileage: "",
//     fueltype: "",
//     transmission: "",
//     maxDeliveryDistance: "",

//     securityDeposit: false,
//     deliveryOptions: {
//       pickup: false,
//       courier: false,
//       ownerDelivery: false,
//     },
//   });

//   const [imagePreview, setImagePreview] = useState(null);
//   const [petList, setPetList] = useState([]);

//   useEffect(() => {
//     const fetchPets = async () => {
//       try {
//         // You might want to fetch from all collections or just one
//         const snapshot = await getDocs(collection(db, "car")); // Default collection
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
//         timestamp: new Date().toISOString(), // Add timestamp for sorting
//       };
//       let collectionName;
//       switch (formData.vehicletype) {
//         case "car":
//           collectionName = "car";
//           break;
//         case "bike":
//           collectionName = "bike";
//           break;
//         case "bicycle":
//           collectionName = "bicycle";
//           break;
        
//         case "scooter":
//           collectionName = "scooter";
//           break;
//         case "van":
//           collectionName = "van";
//           break;
//         case "truck":
//           collectionName = "truck";
//           break;

//         default:
//           collectionName = "other_vehicle";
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
//         vehicletype: "",
//         brandModel: "",
//         vin: "",
//         accessories: "",
//         location: "",
//         mileage: "",
//         fueltype: "",
//         transmission: "",
//         securityDeposit: false,
//         deliveryOptions: {
//           pickup: false,
//           courier: false,
//           ownerDelivery: false,
//           maxDeliveryDistance: "",
//         },
//       });
//       setImagePreview(null);

//       alert("Item submitted successfully!");
//     } catch (error) {
//       console.error("Error adding item:", error);
//       alert("Failed to add item.");
//     }
//   };

//   return (
//     <div>
//       <Box sx={{  }}>
//         <Cform />

//         <Typography
//           variant="h4"
//           align="center"
//           sx={{ fontWeight: "bold", mb: 2, mt: 3 }}
//           color="primary"
//         >
//           Sell a Vehicles Item
//         </Typography>

//         {/* Grid container for layout */}
//         <Grid
//           spacing={1}
//           sx={{
//             display: "flex",
//             flexDirection: "row",
//             justifyContent: "space-around",
//           }}
//         >
//           <Container
//             sx={{
//               display: "flex",
//               flexDirection: "row",
//               justifyContent: "space-around",
//             }}
//           >
//             {/* Container 1: Owner Details */}
//             <Grid item xs={12} md={4} sx={{}}>
//               <Paper
//                 elevation={3}
//                 sx={{ p: 4, height: "100%", width: "380px" }}
//               >
//                 <Typography variant="h5" sx={{ mb: 2, fontWeight: "Bold" }}>
//                   Owner Details
//                 </Typography>
//                 <Box display="flex" flexDirection="column" gap={2}>
//                   <TextField
//                     label="Full Name"
//                     name="name"
//                     fullWidth
//                     value={formData.name}
//                     onChange={(e) => {
//                       handleInputChange(e);
//                     }}
//                     required
//                   />
//                   <TextField
//                     label="Phone Number"
//                     name="number"
//                     fullWidth
//                     value={formData.number}
//                     onChange={(e) => {
//                       handleInputChange(e);
//                     }}
//                     required
//                   />
//                   <TextField
//                     label="Email Address"
//                     name="email"
//                     fullWidth
//                     value={formData.email}
//                     onChange={(e) => {
//                       handleInputChange(e);
//                     }}
//                     required
//                   />
//                   <TextField
//                     label="City"
//                     fullWidth
//                     name="city"
//                     value={formData.city}
//                     onChange={(e) => {
//                       handleInputChange(e);
//                     }}
//                     required
//                   />
//                   <TextField
//                     label="Pin Code"
//                     name="pincode"
//                     fullWidth
//                     value={formData.pincode}
//                     onChange={(e) => {
//                       handleInputChange(e);
//                     }}
//                     required
//                   />
//                   <TextField
//                     label="Item Description (brand, condition, etc.)"
//                     multiline
//                     rows={4}
//                     fullWidth
//                     name="description"
//                     value={formData.description}
//                     onChange={(e) => {
//                       handleInputChange(e);
//                     }}
//                     required
//                   />
//                 </Box>
//               </Paper>
//               {/* </Container> */}
//             </Grid>

//             {/* Container 2: Electronic Item Details */}
//             <Grid item xs={12} md={6} sx={{}}>
//               <Paper elevation={3} sx={{ p: 4, height: "100%" }}>
//                 <Typography variant="h5" sx={{ mb: 2, fontWeight: "Bold" }}>
//                   🚗 Vehicles Details
//                 </Typography>
//                 <Box display="flex" flexDirection="column" gap={2}>
//                   <Box display="flex" flexDirection="row" gap={1}>
//                     <FormControl fullWidth>
//                       <InputLabel>Device Type</InputLabel>
//                       <Select
//                         label="Vehicle Type"
//                         name="vehicletype"
//                         value={formData.vehicletype}
//                         onChange={(e) => {
//                           handleInputChange(e);
//                         }}
//                         required
//                       >
//                         <MenuItem name="car" value="car">
//                           Car
//                         </MenuItem>
//                         <MenuItem name="bike" value="bike">
//                           Bike
//                         </MenuItem>
//                         <MenuItem name="bicycle" value="bicycle">
//                           Bicycle
//                         </MenuItem>
//                         <MenuItem name="scooter" value="scooter">
//                           Scooter
//                         </MenuItem>
//                         <MenuItem name="van" value="van">
//                           {" "}
//                           Van
//                         </MenuItem>
//                         <MenuItem name="truck" value="truck">
//                           Truck
//                         </MenuItem>
//                         <MenuItem value="other">Other</MenuItem>
//                       </Select>
//                     </FormControl>
//                     {/* <TextField label="Vehical Name" fullWidth /> */}
//                     <TextField
//                       label="Brand/Model"
//                       name="brandModel"
//                       value={formData.brandModel}
//                       onChange={handleInputChange}
//                       required
//                       fullWidth
//                     />
//                     <TextField
//                       label="VIN (optional)"
//                       name="vin"
//                       value={formData.vin}
//                       onChange={handleInputChange}
//                       required
//                       type="numberx"
//                       fullWidth
//                     />
//                   </Box>

//                   <Box display="flex" flexDirection="row" gap={1}>
//                     <TextField
//                       label="Accessories Included"
//                       name="accessories"
//                       value={formData.accessories}
//                       onChange={(e) => {
//                         handleInputChange(e);
//                       }}
//                       required
//                       fullWidth
//                     />
//                     <TextField
//                       label="Mileage"
//                       name="mileage"
//                       value={formData.mileage}
//                       onChange={(e) => {
//                         handleInputChange(e);
//                       }}
//                       required
//                       fullWidth
//                     />

//                     <FormControl fullWidth>
//                       <InputLabel>Fuel Type</InputLabel>
//                       <Select
//                         label="Fuel Type"
//                         name="fueltype"
//                         value={formData.fueltype}
//                         onChange={(e) => {
//                           handleInputChange(e);
//                         }}
//                       >
//                         <MenuItem value=" gas" name="gas">
//                           {" "}
//                           Gas
//                         </MenuItem>
//                         <MenuItem value="diesel" name="diesel">
//                           Diesel
//                         </MenuItem>
//                         <MenuItem value="electric" name="electric">
//                           Electric
//                         </MenuItem>
//                         <MenuItem value="hybrid" name="hybrid">
//                           Petrol
//                         </MenuItem>
//                       </Select>
//                     </FormControl>
//                   </Box>

//                   <Box display="flex" flexDirection="row" gap={1}>
//                     <FormControl fullWidth>
//                       <InputLabel>Transmission</InputLabel>
//                       <Select
//                         label="Transmission"
//                         name="transmission"
//                         value={formData.transmission}
//                         onChange={(e) => {
//                           handleInputChange(e);
//                         }}
//                       >
//                         <MenuItem value="manual" name="manual">
//                           {" "}
//                           Manual
//                         </MenuItem>
//                         <MenuItem value="automatic" name="automatic">
//                           Automatic
//                         </MenuItem>
//                         {/* <MenuItem value="cvt">CVT</MenuItem> */}
//                       </Select>
//                     </FormControl>
//                     <TextField
//                       label="Rent"
//                       fullWidth
//                       type="number"
//                       value={formData.rent}
//                       onChange={(e) => {
//                         handleInputChange(e);
//                       }}
//                       required
//                       name="rent"
//                       helperText="Enter your Item per day rent..!!"
//                     />
//                   </Box>
//                   <Box display="flex" flexDirection="row" gap={1}>
//                     <TextField
//                       label="Item Location"
//                       name="location"
//                       value={formData.location}
//                       onChange={handleInputChange}
//                       fullWidth
//                       required
//                     />
//                     <TextField
//                       label="Max Distance for Delivery (km)"
//                       name="maxDeliveryDistance"
//                       value={formData.maxDeliveryDistance}
//                       onChange={handleInputChange}
//                       fullWidth
//                       type="number"
//                     />
//                   </Box>
//                   <Box display="flex" flexDirection="row" gap={1}>
//                     <Typography variant="h6" mt={1}>
//                       Delivery Options
//                     </Typography>
//                     <FormGroup row>
//                       <FormControlLabel
//                         control={
//                           <Checkbox
//                             checked={formData.deliveryOptions.pickup}
//                             onChange={handleCheckboxChange}
//                             name="pickup"
//                           />
//                         }
//                         label="Pickup"
//                       />
//                       <FormControlLabel
//                         control={
//                           <Checkbox
//                             checked={formData.deliveryOptions.courier}
//                             onChange={handleCheckboxChange}
//                             name="courier"
//                           />
//                         }
//                         label="Courier"
//                       />
//                       <FormControlLabel
//                         control={
//                           <Checkbox
//                             checked={formData.deliveryOptions.ownerDelivery}
//                             onChange={handleCheckboxChange}
//                             name="ownerDelivery"
//                           />
//                         }
//                         label="Owner Delivery"
//                       />
//                     </FormGroup>
//                   </Box>

//                   <Box display="flex" flexDirection="row" gap={1}>
//                     <Typography variant="h6" mt={1}>
//                       Security Deposit
//                     </Typography>
//                     <FormGroup row>
//                       <FormControlLabel
//                         control={
//                           <Checkbox
//                             checked={formData.securityDeposit}
//                             onChange={handleCheckboxChange}
//                             name="securityDeposit"
//                           />
//                         }
//                         label="Security Deposit Required"
//                       />
//                     </FormGroup>
//                   </Box>
//                   <Box display="flex" flexDirection="row" gap={1}>
//                     <Button variant="outlined" component="label">
//                       Upload Image *
//                       <input
//                         hidden
//                         type="file"
//                         accept="image/*"
//                         onChange={handleImageChange}
//                         required
//                       />
//                     </Button>
//                     {imagePreview && (
//                       <Box mt={2}>
//                         <img
//                           src={imagePreview}
//                           alt="Preview"
//                           width="100%"
//                           style={{ maxHeight: 200, objectFit: "contain" }}
//                         />
//                       </Box>
//                     )}
//                   </Box>

//                   <Box display="flex" justifyContent="center" mt={1}></Box>
//                 </Box>
//               </Paper>
//               {/* </Container> */}
//             </Grid>
//           </Container>
//         </Grid>
//         <Box display="flex" justifyContent="center" alignItems="center" mt={2}>
//           <Button
//             variant="contained"
//             color="primary"
//             onClick={handleSubmit}
//             size="large"
//             disabled={
//               !formData.name ||
//               !formData.number ||
//               !formData.email ||
//               !formData.city ||
//               !formData.pincode ||
//               !formData.description ||
//               !formData.vehicletype ||
//               !formData.mileage ||
//               !formData.location ||
//               !formData.rent ||
//               !formData.image
//             }
//           >
//             Submit
//           </Button>
//         </Box>
//       </Box>
//     </div>
//   );
// }
// export default Vehicalesfrom;


import React, { useState, useEffect } from "react";
import Cform from "./Cform";
import { db } from "../Config/Firebase-config";
import { collection, addDoc, getDocs } from "firebase/firestore";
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
  useMediaQuery,
  useTheme,
} from "@mui/material";

// Utility function to convert file to Base64 (keep this the same)
const convertToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });
};

function Vehicalesfrom() {
  // Keep all your existing state exactly the same
  const [formData, setFormData] = useState({
    name: "",
    number: "",
    email: "",
    city: "",
    pincode: "",
    rent: "",
    description: "",
    image: null,
    vehicletype: "",
    brandModel: "",
    vin: "",
    accessories: "",
    location: "",
    mileage: "",
    fueltype: "",
    transmission: "",
    maxDeliveryDistance: "",
    securityDeposit: false,
    deliveryOptions: {
      pickup: false,
      courier: false,
      ownerDelivery: false,
    },
  });

  const [imagePreview, setImagePreview] = useState(null);
  const [petList, setPetList] = useState([]);

  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));
  const isExtraSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));

  // Keep all your useEffect hooks the same
  useEffect(() => {
    const fetchPets = async () => {
      try {
        const snapshot = await getDocs(collection(db, "car"));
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

  // Keep all your handler functions exactly the same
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
      switch (formData.vehicletype) {
        case "car":
          collectionName = "car";
          break;
        case "bike":
          collectionName = "bike";
          break;
        case "bicycle":
          collectionName = "bicycle";
          break;
        case "scooter":
          collectionName = "scooter";
          break;
        case "van":
          collectionName = "van";
          break;
        case "truck":
          collectionName = "truck";
          break;
        default:
          collectionName = "other_vehicle";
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
        vehicletype: "",
        brandModel: "",
        vin: "",
        accessories: "",
        location: "",
        mileage: "",
        fueltype: "",
        transmission: "",
        securityDeposit: false,
        deliveryOptions: {
          pickup: false,
          courier: false,
          ownerDelivery: false,
        },
        maxDeliveryDistance: "",
      });
      setImagePreview(null);

      alert("Item submitted successfully!");
    } catch (error) {
      console.error("Error adding item:", error);
      alert("Failed to add item.");
    }
  };

  // Only modify the layout structure below this line
  return (
    <div>
      <Box sx={{ padding: isSmallScreen ? 1 : 3 }}>
        <Cform />

        <Typography
          variant={isSmallScreen ? "h5" : "h4"}
          align="center"
          sx={{ fontWeight: "bold", mb: 2, mt: 3 }}
          color="primary"
        >
          Sell a Vehicles Item
        </Typography>

        <Grid container spacing={2} sx={{ display: 'flex', justifyContent: 'center' }}>
          {/* Owner Details Column */}
          <Grid item xs={12} md={4}>
            <Paper elevation={3} sx={{ p: 3, height: "100%" }}>
              <Typography variant="h5" sx={{ mb: 2, fontWeight: "Bold" }}>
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

          {/* Vehicle Details Column */}
          <Grid item xs={12} md={8}>
            <Paper elevation={3} sx={{ p: 3, height: "100%" }}>
              <Typography variant="h5" sx={{ mb: 2, fontWeight: "Bold" }}>
                🚗 Vehicles Details
              </Typography>
              <Box display="flex" flexDirection="column" gap={2}>
                <Box 
                  display="flex" 
                  flexDirection={isSmallScreen ? "column" : "row"} 
                  gap={1}
                >
                  <FormControl fullWidth sx={{ mb: isSmallScreen ? 2 : 0 }}>
                    <InputLabel>Vehicle Type</InputLabel>
                    <Select
                      label="Vehicle Type"
                      name="vehicletype"
                      value={formData.vehicletype}
                      onChange={handleInputChange}
                      required
                    >
                      <MenuItem value="car">Car</MenuItem>
                      <MenuItem value="bike">Bike</MenuItem>
                      <MenuItem value="bicycle">Bicycle</MenuItem>
                      <MenuItem value="scooter">Scooter</MenuItem>
                      <MenuItem value="van">Van</MenuItem>
                      <MenuItem value="truck">Truck</MenuItem>
                      <MenuItem value="other">Other</MenuItem>
                    </Select>
                  </FormControl>
                  <TextField
                    label="Brand/Model"
                    name="brandModel"
                    value={formData.brandModel}
                    onChange={handleInputChange}
                    required
                    fullWidth
                  />
                  <TextField
                    label="VIN (optional)"
                    name="vin"
                    value={formData.vin}
                    onChange={handleInputChange}
                    fullWidth
                  />
                </Box>

                <Box 
                  display="flex" 
                  flexDirection={isSmallScreen ? "column" : "row"} 
                  gap={1}
                >
                  <TextField
                    label="Accessories Included"
                    name="accessories"
                    value={formData.accessories}
                    onChange={handleInputChange}
                    required
                    fullWidth
                    sx={{ mb: isSmallScreen ? 2 : 0 }}
                  />
                  <TextField
                    label="Mileage"
                    name="mileage"
                    value={formData.mileage}
                    onChange={handleInputChange}
                    required
                    fullWidth
                  />
                  <FormControl fullWidth>
                    <InputLabel>Fuel Type</InputLabel>
                    <Select
                      label="Fuel Type"
                      name="fueltype"
                      value={formData.fueltype}
                      onChange={handleInputChange}
                    >
                      <MenuItem value="gas">Gas</MenuItem>
                      <MenuItem value="diesel">Diesel</MenuItem>
                      <MenuItem value="electric">Electric</MenuItem>
                      <MenuItem value="hybrid">Petrol</MenuItem>
                    </Select>
                  </FormControl>
                </Box>

                <Box 
                  display="flex" 
                  flexDirection={isSmallScreen ? "column" : "row"} 
                  gap={1}
                >
                  <FormControl fullWidth sx={{ mb: isSmallScreen ? 2 : 0 }}>
                    <InputLabel>Transmission</InputLabel>
                    <Select
                      label="Transmission"
                      name="transmission"
                      value={formData.transmission}
                      onChange={handleInputChange}
                    >
                      <MenuItem value="manual">Manual</MenuItem>
                      <MenuItem value="automatic">Automatic</MenuItem>
                    </Select>
                  </FormControl>
                  <TextField
                    label="Rent"
                    fullWidth
                    type="number"
                    value={formData.rent}
                    onChange={handleInputChange}
                    required
                    name="rent"
                    helperText="Enter your Item per day rent..!!"
                  />
                </Box>

                <Box 
                  display="flex" 
                  flexDirection={isSmallScreen ? "column" : "row"} 
                  gap={1}
                >
                  <TextField
                    label="Item Location"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    fullWidth
                    required
                    sx={{ mb: isSmallScreen ? 2 : 0 }}
                  />
                  <TextField
                    label="Max Distance for Delivery (km)"
                    name="maxDeliveryDistance"
                    value={formData.maxDeliveryDistance}
                    onChange={handleInputChange}
                    fullWidth
                    type="number"
                  />
                </Box>

                <Box display="flex" flexDirection="column" gap={1}>
                  <Typography variant="h6">Delivery Options</Typography>
                  <FormGroup row={!isExtraSmallScreen}>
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

                <Box display="flex" flexDirection="column" gap={1}>
                  <Typography variant="h6">Security Deposit</Typography>
                  <FormGroup>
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
                  </FormGroup>
                </Box>

                <Box display="flex" flexDirection="column" gap={2}>
                  <Button variant="outlined" component="label">
                    Upload Image *
                    <input
                      hidden
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      required
                    />
                  </Button>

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
              </Box>
            </Paper>
          </Grid>
        </Grid>
        
        <Box display="flex" justifyContent="center" mt={3} mb={3}>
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
              !formData.vehicletype ||
              !formData.mileage ||
              !formData.location ||
              !formData.rent ||
              !formData.image
            }
          >
            Submit
          </Button>
        </Box>
      </Box>
    </div>
  );
}

export default Vehicalesfrom;