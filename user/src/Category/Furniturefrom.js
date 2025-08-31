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

// function Furniturefrom() {
//   const [formData, setFormData] = useState({
//     name: "",
//     number: "",
//     email: "",
//     city: "",
//     pincode: "",
//     // age: "",
//     price: "",
//     description: "",
//     image: null,
//     furnituretype: "",
//     material: "",
//     finishColor: "",
//     accessories: "",
//     location: "",
//     rent: "",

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
//         const snapshot = await getDocs(collection(db, "livingroom")); // Default collection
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
//       // Determine the collection based on device type
//       let collectionName;
//       switch (formData.furnituretype) {
//         case "livingroom":
//           collectionName = "livingroom";
//           break;
//         case "bedroom":
//           collectionName = "bedroom";
//           break;
//         case "storage":
//           collectionName = "storage";
//           break;
//         case "study":
//           collectionName = "study";
//           break;
//         case "chair":
//           collectionName = "chair";
//           break;
//         case "diningroom":
//           collectionName = "diningroom";
//           break;
//         case "table":
//           collectionName = "table";
//           break;

//         default:
//           collectionName = "other_furniture";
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
//         price: "",
//         description: "",
//         image: null,
//         furnituretype: "",
//         material: "",
//         finishColor: "",
//         accessories: "",
//         location: "",
//         rent: "",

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
//     <div>
//       <Box sx={{  }}>
//         <Cform />

//         <Typography
//           variant="h4"
//           align="center"
//           sx={{ fontWeight: "bold", mb: 2, mt: 3 }}
//           color="primary"
//         >
//           Sell a Furniture Items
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
//               {/* <Container sx={{}}> */}
//               <Paper
//                 elevation={3}
//                 sx={{ p: 4, height: "100%", width: "800px" }}
//               >
//                 <Typography variant="h5" sx={{ mb: 2, fontWeight: "Bold" }}>
//                   🛋️ Furniture Item Details
//                 </Typography>
//                 <Box display="flex" flexDirection="column" gap={2}>
//                   <Box display="flex" flexDirection="row" gap={1}>
                    
//                     <FormControl fullWidth>
//                       <InputLabel>Furniture Type</InputLabel>
//                       <Select
//                         label="Furniture Type"
//                         name="furnituretype"
//                         value={formData.furnituretype}
//                         onChange={(e) => {
//                           handleInputChange(e);
//                         }}
//                         required
//                         // defaultValue=""
//                       >
//                         <MenuItem value="livingroom" name="livingroom">
//                           Living Room
//                         </MenuItem>
//                         <MenuItem value="bedroom" name="bedroom">
//                           Bedroom
//                         </MenuItem>
//                         <MenuItem value="storage" name="storage">
//                           Storage
//                         </MenuItem>
//                         <MenuItem value="study" name="study">
//                           Study
//                         </MenuItem>
//                         <MenuItem value="chair" name="chair">
//                           Chairs
//                         </MenuItem>

//                         <MenuItem value="diningroom" name="diningroom">
//                           Dining Room
//                         </MenuItem>
//                         <MenuItem value="table" name="table">
//                           Table
//                         </MenuItem>
//                         <MenuItem value="other">Other</MenuItem>
//                       </Select>
//                     </FormControl>
//                     <TextField
//                       label="Primary Material"
//                       name="material"
//                       value={formData.material}
//                       onChange={(e) => {
//                         handleInputChange(e);
//                       }}
//                       required
//                       fullWidth
//                     />
//                     <TextField
//                       label="Finish/Color"
//                       name="finishColor"
//                       value={formData.finishColor}
//                       onChange={(e) => {
//                         handleInputChange(e);
//                       }}
//                       required
//                       fullWidth
//                     />
//                   </Box>

//                   <Box
//                     display="flex"
//                     flexDirection="row"
//                     gap={1}
//                     justifyContent="space-around"
//                     alignItems="center"
//                   >
//                     <TextField
//                       label="Includes Accessories?"
//                       name="accessories"
//                       value={formData.accessories}
//                       onChange={(e) => {
//                         handleInputChange(e);
//                       }}
//                       required
//                       fullWidth
//                       helperText="e.g., Pillows, Covers  "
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
//                       label="Rent"
//                       name="rent"
//                       value={formData.rent}
//                       onChange={(e) => {
//                         handleInputChange(e);
//                       }}
//                       required
//                       fullWidth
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
//                   {/* <TextField label="Max Distance for Delivery" fullWidth />
//                 <Box display="flex" flexDirection="row" gap={1}>
//                   <TextField
//                     label="Technical Restrictions"
//                     multiline
//                     rows={3}
//                     fullWidth
//                   />
//                 </Box> */}
//                   {/* <Box display="flex" flexDirection="row" gap={1}>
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
//                   </Box> */}
//                   <Box display="flex" flexDirection="row" gap={1}>
//                     <TextField
//                       label="Max Distance for Delivery (km)"
//                       name="maxDeliveryDistance"
//                       value={formData.maxDeliveryDistance}
//                       onChange={handleInputChange}
//                       fullWidth
//                       type="number"
//                     />
//                   </Box>
//                   <TextField
//                     label="Technical Restrictions"
//                     multiline
//                     rows={3}
//                     name="technicalRestrictions"
//                     value={formData.technicalRestrictions}
//                     onChange={handleInputChange}
//                     fullWidth
//                   />
//                   <Box>
//                     <FormControlLabel
//                       control={
//                         <Checkbox
//                           checked={formData.securityDeposit}
//                           onChange={handleCheckboxChange}
//                           name="securityDeposit"
//                         />
//                       }
//                       label="Security Deposit Required"
//                     />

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
//                 </Box>
//               </Paper>
//               {/* </Container> */}
//             </Grid>
//           </Container>
//         </Grid>
//         <Box display="flex" justifyContent="center" mt={2}>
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
//               !formData.furnituretype ||
//               !formData.material ||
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

// export default Furniturefrom;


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

function Furniturefrom() {
  // Keep all your existing state and handlers exactly the same
  const [formData, setFormData] = useState({
    name: "",
    number: "",
    email: "",
    city: "",
    pincode: "",
    price: "",
    description: "",
    image: null,
    furnituretype: "",
    material: "",
    finishColor: "",
    accessories: "",
    location: "",
    rent: "",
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

  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));
  const isExtraSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));

  // Keep all your useEffect hooks the same
  useEffect(() => {
    const fetchPets = async () => {
      try {
        const snapshot = await getDocs(collection(db, "livingroom"));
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
      switch (formData.furnituretype) {
        case "livingroom":
          collectionName = "livingroom";
          break;
        case "bedroom":
          collectionName = "bedroom";
          break;
        case "storage":
          collectionName = "storage";
          break;
        case "study":
          collectionName = "study";
          break;
        case "chair":
          collectionName = "chair";
          break;
        case "diningroom":
          collectionName = "diningroom";
          break;
        case "table":
          collectionName = "table";
          break;
        default:
          collectionName = "other_furniture";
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
        price: "",
        description: "",
        image: null,
        furnituretype: "",
        material: "",
        finishColor: "",
        accessories: "",
        location: "",
        rent: "",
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
          Sell a Furniture Items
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

          {/* Furniture Item Details Column */}
          <Grid item xs={12} md={8}>
            <Paper elevation={3} sx={{ p: 3, height: "100%" }}>
              <Typography variant="h5" sx={{ mb: 2, fontWeight: "Bold" }}>
                🛋️ Furniture Item Details
              </Typography>
              <Box display="flex" flexDirection="column" gap={2}>
                <Box 
                  display="flex" 
                  flexDirection={isSmallScreen ? "column" : "row"} 
                  gap={1}
                >
                  <FormControl fullWidth sx={{ mb: isSmallScreen ? 2 : 0 }}>
                    <InputLabel>Furniture Type</InputLabel>
                    <Select
                      label="Furniture Type"
                      name="furnituretype"
                      value={formData.furnituretype}
                      onChange={handleInputChange}
                      required
                    >
                      <MenuItem value="livingroom">Living Room</MenuItem>
                      <MenuItem value="bedroom">Bedroom</MenuItem>
                      <MenuItem value="storage">Storage</MenuItem>
                      <MenuItem value="study">Study</MenuItem>
                      <MenuItem value="chair">Chairs</MenuItem>
                      <MenuItem value="diningroom">Dining Room</MenuItem>
                      <MenuItem value="table">Table</MenuItem>
                      <MenuItem value="other">Other</MenuItem>
                    </Select>
                  </FormControl>
                  <TextField
                    label="Primary Material"
                    name="material"
                    value={formData.material}
                    onChange={handleInputChange}
                    required
                    fullWidth
                  />
                  <TextField
                    label="Finish/Color"
                    name="finishColor"
                    value={formData.finishColor}
                    onChange={handleInputChange}
                    required
                    fullWidth
                  />
                </Box>

                <Box
                  display="flex"
                  flexDirection={isSmallScreen ? "column" : "row"}
                  gap={1}
                >
                  <TextField
                    label="Includes Accessories?"
                    name="accessories"
                    value={formData.accessories}
                    onChange={handleInputChange}
                    required
                    fullWidth
                    helperText="e.g., Pillows, Covers"
                    sx={{ mb: isSmallScreen ? 2 : 0 }}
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
                    label="Rent"
                    name="rent"
                    value={formData.rent}
                    onChange={handleInputChange}
                    required
                    fullWidth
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
                
                <Box 
                  display="flex" 
                  flexDirection={isSmallScreen ? "column" : "row"} 
                  gap={1}
                >
                  <TextField
                    label="Max Distance for Delivery (km)"
                    name="maxDeliveryDistance"
                    value={formData.maxDeliveryDistance}
                    onChange={handleInputChange}
                    fullWidth
                    type="number"
                  />
                </Box>
                
                <TextField
                  label="Technical Restrictions"
                  multiline
                  rows={3}
                  name="technicalRestrictions"
                  value={formData.technicalRestrictions}
                  onChange={handleInputChange}
                  fullWidth
                />
                
                <Box display="flex" flexDirection="column" gap={2}>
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
              !formData.furnituretype ||
              !formData.material ||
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

export default Furniturefrom;