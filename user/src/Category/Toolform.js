import React, { useState, useEffect } from "react";
import Cform from "./Cform";
import { db } from "../Config/Firebase-config";
import { collection, addDoc, getDocs } from "firebase/firestore";
import {
  Box,
  TextField,
  Typography,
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

function Toolform() {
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
    toolcategory: "",
    tooltype: "",
    powersource: "",
    brandModel: "",
    voltageAmps: "",
    itemdescription: "",
    accessories: "",
    location: "",
    safetyguidelines: "",
    deliveryOptions: {
      pickup: false,
      courier: false,
      ownerDelivery: false,
    },
    maxDeliveryDistance: "",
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
        const snapshot = await getDocs(collection(db, "power"));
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
      switch (formData.toolcategory) {
        case "power":
          collectionName = "power";
          break;
        case "hand":
          collectionName = "hand";
          break;
        case "gardening":
          collectionName = "gardening";
          break;
        case "specialty":
          collectionName = "specialty";
          break;
        case "plumbing":
          collectionName = "plumbing";
          break;
        default:
          collectionName = "other_tools";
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
        toolcategory: "",
        tooltype: "",
        powersource: "",
        brandModel: "",
        voltageAmps: "",
        accessories: "",
        safetyguidelines: "",
        itemdescription: "",
        location: "",
        deliveryOptions: {
          pickup: false,
          courier: false,
          ownerDelivery: false,
        },
        maxDeliveryDistance: "",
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
          Sell a Tool Items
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

          {/* Tool Details Column */}
          <Grid item xs={12} md={8}>
            <Paper elevation={3} sx={{ p: 3, height: "100%" }}>
              <Typography variant="h5" sx={{ mb: 2, fontWeight: "Bold" }}>
                🛠️ Tool Item Details
              </Typography>
              <Box display="flex" flexDirection="column" gap={2}>
                <Box 
                  display="flex" 
                  flexDirection={isSmallScreen ? "column" : "row"} 
                  gap={1}
                >
                  <FormControl fullWidth sx={{ mb: isSmallScreen ? 2 : 0 }}>
                    <InputLabel>Tool Category</InputLabel>
                    <Select
                      label="Tool Category"
                      name="toolcategory"
                      value={formData.toolcategory}
                      onChange={handleInputChange}
                      required
                    >
                      <MenuItem value="power">Power</MenuItem>
                      <MenuItem value="hand">Hand</MenuItem>
                      <MenuItem value="gardening">Gardening</MenuItem>
                      <MenuItem value="specialty">Specialty</MenuItem>
                      <MenuItem value="plumbing">Plumbing Tools</MenuItem>
                    </Select>
                  </FormControl>
                  <TextField
                    label="Tool Type"
                    name="tooltype"
                    fullWidth
                    value={formData.tooltype}
                    onChange={handleInputChange}
                    required
                  />
                </Box>

                <Box 
                  display="flex" 
                  flexDirection={isSmallScreen ? "column" : "row"} 
                  gap={1}
                >
                  <FormControl fullWidth sx={{ mb: isSmallScreen ? 2 : 0 }}>
                    <InputLabel>Power Source</InputLabel>
                    <Select
                      label="Power Source"
                      value={formData.powersource}
                      onChange={handleInputChange}
                      name="powersource"
                    >
                      <MenuItem value="battery">Battery</MenuItem>
                      <MenuItem value="electric">Electric</MenuItem>
                      <MenuItem value="manual">Manual</MenuItem>
                      <MenuItem value="pneumatic">Pneumatic</MenuItem>
                      <MenuItem value="hydraulic">Hydraulic</MenuItem>
                      <MenuItem value="hybrids">Hybrid</MenuItem>
                    </Select>
                  </FormControl>
                  <TextField
                    label="Brand/Model *"
                    fullWidth
                    name="brandModel"
                    value={formData.brandModel}
                    onChange={handleInputChange}
                    required
                  />
                </Box>

                <Box 
                  display="flex" 
                  flexDirection={isSmallScreen ? "column" : "row"} 
                  gap={1}
                >
                  <TextField
                    label="Voltage/Amps"
                    name="voltageAmps"
                    type="number"
                    fullWidth
                    value={formData.voltageAmps}
                    onChange={handleInputChange}
                    required
                    sx={{ mb: isSmallScreen ? 2 : 0 }}
                  />
                  <TextField
                    label="Item Location"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    fullWidth
                    required
                  />
                </Box>

                <TextField
                  label="Includes Accessories?"
                  name="accessories"
                  value={formData.accessories}
                  onChange={handleInputChange}
                  required
                  fullWidth
                  helperText="e.g., Extra blade, battery pack"
                />

                <TextField
                  label="Item Description"
                  multiline
                  rows={2}
                  fullWidth
                  name="itemdescription"
                  value={formData.itemdescription}
                  onChange={handleInputChange}
                  required
                />

                <Box>
                  <Typography variant="h6" mt={1} mb={1}>
                    Delivery Options
                  </Typography>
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

                <TextField
                  label="Safety Guidelines"
                  name="safetyguidelines"
                  value={formData.safetyguidelines}
                  onChange={handleInputChange}
                  multiline
                  rows={2}
                  fullWidth
                  helperText="User instructions, links to manual"
                />

                <Box 
                  display="flex" 
                  flexDirection={isSmallScreen ? "column" : "row"} 
                  gap={1}
                  alignItems="center"
                >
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
                  <Button variant="outlined" component="label" fullWidth={isSmallScreen}>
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
                      style={{ maxWidth: "100%", maxHeight: 200, objectFit: "contain" }}
                    />
                  </Box>
                )}
              </Box>
            </Paper>
          </Grid>
        </Grid>

        <Box display="flex" justifyContent="center" mt={3} mb={4}>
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
              !formData.toolcategory ||
              !formData.itemdescription ||
              !formData.rent ||
              !formData.tooltype ||
              !formData.powersource ||
              !formData.brandModel ||
              !formData.location ||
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

export default Toolform;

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
//   useMediaQuery,
//   useTheme,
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

// function Toolform() {
//   const theme = useTheme();
//   const isSmallScreen = useMediaQuery(theme.breakpoints.down('lg'));
  
//   const [formData, setFormData] = useState({
//     name: "",
//     number: "",
//     email: "",
//     city: "",
//     pincode: "",
//     rent: "",
//     description: "",
//     image: null,
//     toolcategory: "",
//     tooltype: "",
//     powersource: "",
//     brandModel: "",
//     voltageAmps: "",
//     itemdescription: "",
//     accessories: "",
//     location: "",
//     safetyguidelines: "",
//     deliveryOptions: {
//       pickup: false,
//       courier: false,
//       ownerDelivery: false,
//     },
//     maxDeliveryDistance: "",
//     securityDeposit: false,
//   });
  
//   const [imagePreview, setImagePreview] = useState(null);
//   const [petList, setPetList] = useState([]);

//   useEffect(() => {
//     const fetchPets = async () => {
//       try {
//         // You might want to fetch from all collections or just one
//         const snapshot = await getDocs(collection(db, "power")); // Default collection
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
//       switch (formData.toolcategory) {
//         case "power":
//           collectionName = "power";
//           break;
//         case "hand":
//           collectionName = "hand";
//           break;
//         case "gardening":
//           collectionName = "gardening";
//           break;
//         case "specialty":
//           collectionName = "specialty";
//           break;
//            case "plumbing":
//           collectionName = "plumbing";
//           break;

//         default:
//           collectionName = "other_tools";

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
//         rent: "",
//         description: "",
//         image: null,
//         toolcategory: "",
//         tooltype: "",
//         powersource: "",
//         brandModel: "",
//         voltageAmps: "",
//         accessories: "",
//         safetyguidelines:"",
      
//     itemdescription:"",
        
//         location: "",
//         deliveryOptions: {
//           pickup: false,
//           courier: false,
//           ownerDelivery: false,
//         },
//         maxDeliveryDistance: "",
//         securityDeposit: false,
//       });
//       setImagePreview(null);

//       alert("Item submitted successfully!");
//     } catch (error) {
//       console.error("Error adding item:", error);
//       alert("Failed to add item.");
//     }
//   };

//   // ... (keep all your existing useEffect hooks and handler functions exactly the same)

//   return (
//     <Box sx={{ mt: 13 }}>
//       <Cform />

//       <Typography
//         variant="h4"
//         align="center"
//         sx={{ fontWeight: "bold", mb: 2, mt: 3 }}
//         color="primary"
//       >
//         Sell a Tool Items
//       </Typography>

//       <Container maxWidth={isSmallScreen ? "md" : false} sx={{ width: isSmallScreen ? "100%" : "fit-content" }}>
//         <Grid container spacing={2} sx={{ width: "100%", maxWidth: "1200px", margin: "0 auto" }}>
//           {/* Owner Details Column - Fixed Width */}
//           <Grid item sx={{ width: isSmallScreen ? "100%" : "350px" }}>
//             <Paper elevation={3} sx={{ p: 4, height: "100%", width: "350px" }}>
//               <Typography variant="h5" sx={{ mb: 2, fontWeight: "Bold" }}>
//                 Owner Details
//               </Typography>
//               <Box display="flex" flexDirection="column" gap={2}>
//                 <TextField
//                   label="Full Name"
//                   name="name"
//                   fullWidth
//                   value={formData.name}
//                   onChange={handleInputChange}
//                   required
//                 />
//                 <TextField
//                   label="Phone Number"
//                   name="number"
//                   fullWidth
//                   value={formData.number}
//                   onChange={handleInputChange}
//                   required
//                 />
//                 <TextField
//                   label="Email Address"
//                   name="email"
//                   fullWidth
//                   value={formData.email}
//                   onChange={handleInputChange}
//                   required
//                 />
//                 <TextField
//                   label="City"
//                   fullWidth
//                   name="city"
//                   value={formData.city}
//                   onChange={handleInputChange}
//                   required
//                 />
//                 <TextField
//                   label="Pin Code"
//                   name="pincode"
//                   fullWidth
//                   value={formData.pincode}
//                   onChange={handleInputChange}
//                   required
//                 />
//                 <TextField
//                   label="Item Description (brand, condition, etc.)"
//                   multiline
//                   rows={4}
//                   fullWidth
//                   name="description"
//                   value={formData.description}
//                   onChange={handleInputChange}
//                   required
//                 />
//               </Box>
//             </Paper>
//           </Grid>

//           {/* Tool Details Column - Fixed Width */}
//           <Grid item sx={{ width: isSmallScreen ? "100%" : "800px" }}>
//             <Paper elevation={3} sx={{ p: 4, height: "100%", width: "800px" }}>
//               <Typography variant="h5" sx={{ mb: 2, fontWeight: "Bold" }}>
//                 🛠️ Tool Item Details
//               </Typography>
//               <Box display="flex" flexDirection="column" gap={2}>
//                 {/* First Row */}
//                 <Box display="flex" flexDirection="row" gap={1} sx={{ flexWrap: isSmallScreen ? "wrap" : "nowrap" }}>
//                   <FormControl sx={{ minWidth: "200px" }}>
//                     <InputLabel>Tool Category</InputLabel>
//                     <Select
//                       label="Tool Category"
//                       name="toolcategory"
//                       value={formData.toolcategory}
//                       onChange={handleInputChange}
//                       required
//                     >
//                       <MenuItem value="power">Power</MenuItem>
//                       <MenuItem value="hand">Hand</MenuItem>
//                       <MenuItem value="gardening">Gardening</MenuItem>
//                       <MenuItem value="specialty">Specialty</MenuItem>
//                       <MenuItem value="plumbing">Plumbing Tools</MenuItem>
//                     </Select>
//                   </FormControl>

//                   <TextField
//                     label="Tool Type"
//                     name="tooltype"
//                     value={formData.tooltype}
//                     onChange={handleInputChange}
//                     sx={{ minWidth: "200px" }}
//                   />
                  
//                   <FormControl sx={{ minWidth: "200px" }}>
//                     <InputLabel>Power Source</InputLabel>
//                     <Select
//                       label="power source"
//                       value={formData.powersource}
//                       onChange={handleInputChange}
//                       name="powersource"
//                     >
//                       <MenuItem value="battery">Battery</MenuItem>
//                       <MenuItem value="electric">Electric</MenuItem>
//                       <MenuItem value="manual">Manual</MenuItem>
//                       <MenuItem value="pneumatic">Pneumatic</MenuItem>
//                       <MenuItem value="hydraulic">Hydraulic</MenuItem>
//                       <MenuItem value="hybrids">Hybrid</MenuItem>
//                     </Select>
//                   </FormControl>
//                 </Box>

//                 {/* Second Row */}
//                 <Box display="flex" flexDirection="row" gap={1} sx={{ flexWrap: isSmallScreen ? "wrap" : "nowrap" }}>
//                   <TextField
//                     label="Brand/Model *"
//                     name="brandModel"
//                     value={formData.brandModel}
//                     onChange={handleInputChange}
//                     required
//                     sx={{ minWidth: "250px" }}
//                   />

//                   <TextField
//                     label="Voltage/Amps"
//                     name="voltageAmps"
//                     type="number"
//                     value={formData.voltageAmps}
//                     onChange={handleInputChange}
//                     required
//                     sx={{ minWidth: "150px" }}
//                   />
                  
//                   <TextField
//                     label="Item Location"
//                     name="location"
//                     value={formData.location}
//                     onChange={handleInputChange}
//                     required
//                     sx={{ minWidth: "200px" }}
//                   />
//                 </Box>

//                 {/* Third Row */}
//                 <Box display="flex" flexDirection="row" gap={1} sx={{ flexWrap: isSmallScreen ? "wrap" : "nowrap" }}>
//                   <TextField
//                     label="Includes Accessories?"
//                     name="accessories"
//                     value={formData.accessories}
//                     onChange={handleInputChange}
//                     required
//                     sx={{ minWidth: "300px" }}
//                     helperText=" e.g., Extra blade, battery pack"
//                   />
//                 </Box>

//                 <TextField
//                   label="Item Description"
//                   multiline
//                   rows={2}
//                   fullWidth
//                   name="itemdescription"
//                   value={formData.itemdescription}
//                   onChange={handleInputChange}
//                   required
//                 />

//                 {/* Delivery Options */}
//                 <Box display="flex" flexDirection="row" gap={1}>
//                   <Typography variant="h6" mt={1}>
//                     Delivery Options
//                   </Typography>
//                   <FormGroup row>
//                     <FormControlLabel
//                       control={
//                         <Checkbox
//                           checked={formData.deliveryOptions.pickup}
//                           onChange={handleCheckboxChange}
//                           name="pickup"
//                         />
//                       }
//                       label="Pickup"
//                     />
//                     <FormControlLabel
//                       control={
//                         <Checkbox
//                           checked={formData.deliveryOptions.courier}
//                           onChange={handleCheckboxChange}
//                           name="courier"
//                         />
//                       }
//                       label="Courier"
//                     />
//                     <FormControlLabel
//                       control={
//                         <Checkbox
//                           checked={formData.deliveryOptions.ownerDelivery}
//                           onChange={handleCheckboxChange}
//                           name="ownerDelivery"
//                         />
//                       }
//                       label="Owner Delivery"
//                     />
//                   </FormGroup>
//                 </Box>

//                 {/* Fourth Row */}
//                 <Box display="flex" flexDirection="row" gap={1} sx={{ flexWrap: isSmallScreen ? "wrap" : "nowrap" }}>
//                   <TextField
//                     label="Max Distance for Delivery (km)"
//                     name="maxDeliveryDistance"
//                     value={formData.maxDeliveryDistance}
//                     onChange={handleInputChange}
//                     sx={{ minWidth: "250px" }}
//                     type="number"
//                   />
                  
//                   <TextField
//                     label="Rent"
//                     name="rent"
//                     value={formData.rent}
//                     onChange={handleInputChange}
//                     required
//                     sx={{ minWidth: "200px" }}
//                   />
//                 </Box>

//                 {/* Safety Guidelines */}
//                 <Box display="flex" flexDirection="row" gap={1}>
//                   <TextField
//                     label="Safety Guidelines"
//                     name="safetyguidelines"
//                     value={formData.safetyguidelines}
//                     onChange={handleInputChange}
//                     multiline
//                     rows={2}
//                     fullWidth
//                     helperText="User instructions, links to manual"
//                   />
//                 </Box>

//                 {/* Last Row */}
//                 <Box display="flex" flexDirection="row" gap={1} sx={{ flexWrap: isSmallScreen ? "wrap" : "nowrap" }}>
//                   <FormControlLabel
//                     control={
//                       <Checkbox
//                         checked={formData.securityDeposit}
//                         onChange={handleCheckboxChange}
//                         name="securityDeposit"
//                       />
//                     }
//                     label="Security Deposit Required"
//                   />
                  
//                   <Button variant="outlined" component="label">
//                     Upload Image *
//                     <input
//                       hidden
//                       type="file"
//                       accept="image/*"
//                       onChange={handleImageChange}
//                       required
//                     />
//                   </Button>

//                   {imagePreview && (
//                     <Box mt={2}>
//                       <img
//                         src={imagePreview}
//                         alt="Preview"
//                         width="100%"
//                         style={{ maxHeight: 200, objectFit: "contain" }}
//                       />
//                     </Box>
//                   )}
//                 </Box>
//               </Box>
//             </Paper>
//           </Grid>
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
//               !formData.toolcategory ||
//               !formData.itemdescription ||
//               !formData.rent ||
//               !formData.tooltype ||
//               !formData.powersource ||
//               !formData.brandModel ||
//               !formData.location ||
//               !formData.image
//             }
//           >
//             Submit
//           </Button>
//         </Box>
//       </Container>
//     </Box>
//   );
// }

// export default Toolform;