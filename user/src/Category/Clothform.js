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
// // import Clothform from "./Clothform";

// // Utility function to convert file to Base64
// const convertToBase64 = (file) => {
//   return new Promise((resolve, reject) => {
//     const reader = new FileReader();
//     reader.readAsDataURL(file);
//     reader.onload = () => resolve(reader.result);
//     reader.onerror = (error) => reject(error);
//   });
// };

// function Clothform() {
//   const [formData, setFormData] = useState({
//     name: "",
//     number: "",
//     email: "",
//     city: "",
//     pincode: "",
//     // age: "",

//     description: "",
//     image: null,
//     clothestype: "",
//     brandModel: "",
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
//         const snapshot = await getDocs(collection(db, "women")); // Default collection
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
//       switch (formData.clothestype) {
//         case "women":
//           collectionName = "women";
//           break;
//         case "men":
//           collectionName = "men";
//           break;
//         case "kide":
//           collectionName = "kide";
//           break;

//         default:
//           collectionName = "other_clothes";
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

//         description: "",
//         image: null,
//         clothestype: "",
//         brandModel: "",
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
//       <Box sx={{ mt: 13 }}>
//         <Cform />

//         <Typography
//           variant="h4"
//           align="center"
//           sx={{ fontWeight: "bold", mb: 2, mt: 3 }}
//           color="primary"
//         >
//           Sell a Fashion Specific Items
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
//               <Paper elevation={3} sx={{ p: 4, height: "100%" }}>
//                 <Typography variant="h5" sx={{ mb: 2, fontWeight: "Bold" }}>
//                   👗 Fashion-Specific Fields
//                 </Typography>
//                 <Box display="flex" flexDirection="column" gap={2}>
//                   <Box display="flex" flexDirection="row" gap={1}>
//                     <FormControl fullWidth>
//                       <InputLabel>Clothes Type</InputLabel>
//                       <Select
//                         label="Clothes Type"
//                         name="clothestype"
//                         value={formData.clothestype}
//                         onChange={(e) => {
//                           handleInputChange(e);
//                         }}
//                         required
//                       >
//                         <MenuItem name="women" value="women" required>
//                           Women's Dresses
//                         </MenuItem>
//                         <MenuItem value="men" name="men">
//                           Men's Wear
//                         </MenuItem>
//                         <MenuItem value="kide" name="kide">
//                           Kide's Wear
//                         </MenuItem>
//                       </Select>
//                     </FormControl>

//                     <TextField
//                       label="Brand "
//                       name="brandModel"
//                       value={formData.brandModel}
//                       onChange={handleInputChange}
//                       required
//                     />
//                     {/* <FormControl fullWidth>
//                     <InputLabel>Operating System</InputLabel>
//                     <Select label="Operating System" defaultValue="">
//                       <MenuItem value="android">Android</MenuItem>
//                       <MenuItem value="ios">iOS</MenuItem>
//                       <MenuItem value="windows">Windows</MenuItem>
//                       <MenuItem value="macos">macOS</MenuItem>
//                       <MenuItem value="linux">Linux</MenuItem>
//                       <MenuItem value="harmonyos">HarmonyOS</MenuItem>
//                     </Select>
//                   </FormControl> */}
//                   </Box>

//                   <Box display="flex" flexDirection="row" gap={1}>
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
//                     <TextField
//                       label="Item Location"
//                       name="location"
//                       value={formData.location}
//                       onChange={handleInputChange}
//                       fullWidth
//                       required
//                     />
//                   </Box>
                 

//                   <TextField
//                     label="Includes Accessories?"
//                     name="accessories"
//                     value={formData.accessories}
//                     onChange={(e) => {
//                       handleInputChange(e);
//                     }}
//                     required
//                     fullWidth
                    
//                     helperText="e.g.,Brooches or Pins / Dust Bags"
//                   />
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
//                   <TextField
//                     label="Max Distance for Delivery"
//                     name="maxDeliveryDistance"
//                     value={formData.maxDeliveryDistance}
//                     onChange={handleInputChange}
//                     fullWidth
//                   />
//                   <Box display="flex" flexDirection="row" gap={1}>
//                     <TextField
//                       label="Technical Restrictions"
//                       name="technicalRestrictions"
//                       value={formData.technicalRestrictions}
//                       onChange={handleInputChange}
//                       fullWidth
//                       multiline
//                       rows={3}
//                     />
//                   </Box>
//                   <Box display="flex" flexDirection="row" gap={1}>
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
//               !formData.clothestype ||
//               !formData.brandModel ||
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
// export default Clothform;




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

// Utility function to convert file to Base64
const convertToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });
};

function Clothform() {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));
  
  const [formData, setFormData] = useState({
    name: "",
    number: "",
    email: "",
    city: "",
    pincode: "",
    description: "",
    image: null,
    clothestype: "",
   brandModel: "",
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

  useEffect(() => {
    const fetchPets = async () => {
      try {
        const snapshot = await getDocs(collection(db, "women"));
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
      switch (formData.clothestype) {
        case "women":
          collectionName = "women";
          break;
        case "men":
          collectionName = "men";
          break;
        case "kide":
          collectionName = "kide";
          break;
        default:
          collectionName = "other_clothes";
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
        description: "",
        image: null,
        clothestype: "",
        brandModel: "",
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

  return (
    <Box sx={{ }}>
      <Cform />

      <Typography
        variant="h4"
        align="center"
        sx={{ fontWeight: "bold", mb: 2, mt: 3 }}
        color="primary"
      >
        Sell a Fashion Specific Items
      </Typography>

      <Container maxWidth="lg" sx={{ display: 'flex', justifyContent: 'center' }}>
        <Grid container spacing={3}>
          {/* Owner Details Column */}
          <Grid item xs={12} md={6}>
            <Paper elevation={3} sx={{ p: 4, height: "100%" }}>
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

          {/* Fashion-Specific Fields Column */}
          <Grid item xs={12} md={6}>
            <Paper elevation={3} sx={{ p: 4, height: "100%" }}>
              <Typography variant="h5" sx={{ mb: 2, fontWeight: "Bold" }}>
                👗 Fashion-Specific Fields
              </Typography>
              <Box display="flex" flexDirection="column" gap={2}>
                <Box display="flex" flexDirection={isSmallScreen ? "column" : "row"} gap={2}>
                  <FormControl fullWidth>
                    <InputLabel>Clothes Type</InputLabel>
                    <Select
                      label="Clothes Type"
                      name="clothestype"
                      value={formData.clothestype}
                      onChange={handleInputChange}
                      required
                    >
                      <MenuItem name="women" value="women" required>
                        Women's Dresses
                      </MenuItem>
                      <MenuItem value="men" name="men">
                        Men's Wear
                      </MenuItem>
                      <MenuItem value="kide" name="kide">
                        Kide's Wear
                      </MenuItem>
                    </Select>
                  </FormControl>

                  <TextField
                    label="Brand"
                    name="brandModel"
                    value={formData.brandModel}
                    onChange={handleInputChange}
                    required
                    fullWidth={isSmallScreen}
                  />
                </Box>

                <Box display="flex" flexDirection={isSmallScreen ? "column" : "row"} gap={2}>
                  <TextField
                    label="Rent"
                    name="rent"
                    value={formData.rent}
                    onChange={handleInputChange}
                    required
                    fullWidth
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
                  helperText="e.g.,Brooches or Pins / Dust Bags"
                />

                <Box>
                  <Typography variant="h6" mt={1} mb={1}>
                    Delivery Options
                  </Typography>
                  <FormGroup row sx={{ flexWrap: isSmallScreen ? 'wrap' : 'nowrap' }}>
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
                  label="Max Distance for Delivery"
                  name="maxDeliveryDistance"
                  value={formData.maxDeliveryDistance}
                  onChange={handleInputChange}
                  fullWidth
                />

                <TextField
                  label="Technical Restrictions"
                  name="technicalRestrictions"
                  value={formData.technicalRestrictions}
                  onChange={handleInputChange}
                  fullWidth
                  multiline
                  rows={3}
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
 </Container>
        <Box display="flex" justifyContent="center" alignItems="center" mt={4} mb={4}>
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
              !formData.clothestype ||
              !formData.brandModel ||
              !formData.location ||
              !formData.rent ||
              !formData.image
            }
          >
            Submit
          </Button>
        </Box>
     
    </Box>
  );
}

export default Clothform;