// import React from "react";
// import { Box, Grid, Paper, Typography, TextField, Button } from "@mui/material";
// import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
// import PhoneInTalkOutlinedIcon from "@mui/icons-material/PhoneInTalkOutlined";
// import MailOutlineOutlinedIcon from "@mui/icons-material/MailOutlineOutlined";
// import QueryBuilderOutlinedIcon from "@mui/icons-material/QueryBuilderOutlined";
// import Ninefe from "../Category/Ninefe.png";

// function Contact() {
//   return (
//     <Box sx={{ mt: 15, px: 3 }}>
//       {/* Contact Info Cards */}
//       <Grid container spacing={4} justifyContent="center" sx={{ mb: 6 }}>
//         <Grid item>
//           <Paper
//             elevation={3}
//             sx={{ p: 3, width: 250, textAlign: "center", height: "180px" }}
//           >
//             <LocationOnOutlinedIcon color="primary" sx={{ fontSize: 50 }} />
//             <Typography variant="h6" sx={{ mt: 1 }}>
//               Address
//             </Typography>
//             <Typography variant="body2">
//               Naroda Patiya, Ahmedabad, India
//             </Typography>
//           </Paper>
//         </Grid>

//         <Grid item>
//           <Paper
//             elevation={3}
//             sx={{ p: 3, width: 250, textAlign: "center", height: "180px" }}
//           >
//             <PhoneInTalkOutlinedIcon color="primary" sx={{ fontSize: 50 }} />
//             <Typography variant="h6" sx={{ mt: 1 }}>
//               Phone
//             </Typography>
//             <Typography variant="body2">Mobile No: 88636215</Typography>
//           </Paper>
//         </Grid>

//         <Grid item>
//           <Paper
//             elevation={3}
//             sx={{ p: 3, width: 250, textAlign: "center", height: "180px" }}
//           >
//             <MailOutlineOutlinedIcon color="primary" sx={{ fontSize: 50 }} />
//             <Typography variant="h6" sx={{ mt: 1 }}>
//               Email
//             </Typography>
//             <Typography variant="body2">pkashish818@gmail.com</Typography>
//           </Paper>
//         </Grid>

//         <Grid item>
//           <Paper
//             elevation={3}
//             sx={{ p: 3, width: 250, textAlign: "center", height: "180px" }}
//           >
//             <QueryBuilderOutlinedIcon color="primary" sx={{ fontSize: 50 }} />
//             <Typography variant="h6" sx={{ mt: 1 }}>
//               Working Hours
//             </Typography>
//             <Typography variant="body2">Monday - Sunday</Typography>
//           </Paper>
//         </Grid>
//       </Grid>

//       {/* Contact Form and Image Section */}
//       <Grid
//         container
//         spacing={4}
//         justifyContent="center"
//         sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}
//       >
//         {/* Left Side - Form */}
//         <Grid
//           item
//           xs={12}
//           md={6}
//           sx={{ display: "flex", flexDirection: "column" }}
//         >
//           <Paper elevation={3} sx={{ p: 4 }}>
//             <Typography
//               variant="h4"
//               align="center"
//               gutterBottom
//               sx={{ fontWeight: "bold" }}
//             >
//               Contact Us
//             </Typography>
//             <Typography
//               variant="subtitle1"
//               color="primary"
//               gutterBottom
//               sx={{ fontWeight: "bold" }}
//             >
//               Get In Touch
//             </Typography>
//             <Typography
//               variant="body2"
//               gutterBottom
//               sx={{ fontWeight: "bold" }}
//             >
//               We want to provide you with a great experience
//             </Typography>

//             <Box sx={{ px: 2 }}>
//               <Grid
//                 container
//                 spacing={4}
//                 justifyContent="center"
//                 alignItems="center"
//               >
//                 {/* Form Section - 8 columns */}
//                 <Box item xs={12} md={6} flexDirection={"colum"}>
//                   {/* <Grid container spacing={2} sx={{display:"flex", flexDirection:"column"}}> */}
//                   <Box
//                     item
//                     xs={12}
//                     sm={6}
//                     sx={{ display: "flex", flexDirection: "column" }}
//                   >
//                     <Box
//                       sx={{
//                         display: "flex",
//                         flexDirection: "row",
//                         mb: 3,
//                         gap: 1,
//                       }}
//                     >
//                       <TextField
//                         label="First Name"
//                         variant="outlined"
//                         fullWidth
//                         required
//                       />
//                       <TextField
//                         label="Email Address"
//                         variant="outlined"
//                         type="email"
//                         fullWidth
//                         required
//                       />
//                     </Box>
//                     <Box
//                       sx={{
//                         display: "flex",
//                         flexDirection: "row",
//                         mb: 3,
//                         gap: 1,
//                       }}
//                     >
//                       <TextField
//                         label="Phone No"
//                         variant="outlined"
//                         fullWidth
//                         required
//                       />
//                       <TextField
//                         label="Subject"
//                         variant="outlined"
//                         fullWidth
//                         required
//                       />
//                     </Box>
//                     <Box
//                       sx={{
//                         display: "flex",
//                         flexDirection: "row",
//                         mb: 3,
//                         gap: 1,
//                       }}
//                     >
//                       <TextField
//                         label="Message"
//                         variant="outlined"
//                         fullWidth
//                         multiline
//                         rows={4}
//                       />
//                     </Box>

//                     <Button variant="contained" color="primary">
//                       Submit
//                     </Button>
//                   </Box>

//                   <Grid item xs={12}></Grid>
//                 </Box>
//                 {/* </Grid> */}

//                 {/* Image Section - 4 columns */}
//                 <Grid item xs={12} md={6}>
//                   <Box sx={{ display: "flex", justifyContent: "center" }}>
//                     <img
//                       src={Ninefe}
//                       alt="Contact"
//                       style={{
//                         width: "100%",
//                         height: "auto",
//                         objectFit: "cover",
//                         borderRadius: "8px",
//                       }}
//                     />
//                   </Box>
//                 </Grid>
//               </Grid>
//             </Box>
//           </Paper>
//         </Grid>

//         {/* Right Side - Image */}
//       </Grid>
//     </Box>
//   );
// }

// export default Contact;


import React, { useState } from "react";
import { db } from "../Config/Firebase-config";
import { collection, addDoc } from "firebase/firestore";
import {
  Box,
  Grid,
  Paper,
  Typography,
  TextField,
  Button,
  Snackbar,
  Alert,
} from "@mui/material";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PhoneInTalkOutlinedIcon from "@mui/icons-material/PhoneInTalkOutlined";
import MailOutlineOutlinedIcon from "@mui/icons-material/MailOutlineOutlined";
import QueryBuilderOutlinedIcon from "@mui/icons-material/QueryBuilderOutlined";
import Ninefe from "../Category/Ninefe.png";

function Contact() {
  const [formData, setFormData] = useState({
    firstName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState("success");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addDoc(collection(db, "contactSubmissions"), {
        ...formData,
        timestamp: new Date(),
      });
      setSnackbarMessage("Message sent successfully!");
      setSnackbarSeverity("success");
      setSnackbarOpen(true);

      // Reset form
      setFormData({
        firstName: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("Error adding document: ", error);
      setSnackbarMessage("Failed to send message. Please try again.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  return (
    <Box sx={{ mt:5, px: 3 }}>
      {/* Contact Info Cards */}
      <Grid container spacing={4} justifyContent="center" sx={{ mb: 6 }}>
        <Grid item>
          <Paper
            elevation={3}
            sx={{ p: 3, width: 250, textAlign: "center", height: "180px" }}
          >
            <LocationOnOutlinedIcon color="primary" sx={{ fontSize: 50 }} />
            <Typography variant="h6" sx={{ mt: 1 }}>
              Address
            </Typography>
            <Typography variant="body2">
              Naroda Patiya, Ahmedabad, India
            </Typography>
          </Paper>
        </Grid>

        <Grid item>
          <Paper
            elevation={3}
            sx={{ p: 3, width: 250, textAlign: "center", height: "180px" }}
          >
            <PhoneInTalkOutlinedIcon color="primary" sx={{ fontSize: 50 }} />
            <Typography variant="h6" sx={{ mt: 1 }}>
              Phone
            </Typography>
            <Typography variant="body2">Mobile No: 88636215</Typography>
          </Paper>
        </Grid>

        <Grid item>
          <Paper
            elevation={3}
            sx={{ p: 3, width: 250, textAlign: "center", height: "180px" }}
          >
            <MailOutlineOutlinedIcon color="primary" sx={{ fontSize: 50 }} />
            <Typography variant="h6" sx={{ mt: 1 }}>
              Email
            </Typography>
            <Typography variant="body2">pkashish818@gmail.com</Typography>
          </Paper>
        </Grid>

        <Grid item>
          <Paper
            elevation={3}
            sx={{ p: 3, width: 250, textAlign: "center", height: "180px" }}
          >
            <QueryBuilderOutlinedIcon color="primary" sx={{ fontSize: 50 }} />
            <Typography variant="h6" sx={{ mt: 1 }}>
              Working Hours
            </Typography>
            <Typography variant="body2">Monday - Sunday</Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* Contact Form and Image Section */}
      <form onSubmit={handleSubmit}>
        <Grid
          container
          spacing={4}
          justifyContent="center"
          sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}
        >
          {/* Left Side - Form */}
          <Grid
            item
            xs={12}
            md={6}
            sx={{ display: "flex", flexDirection: "column" }}
          >
            <Paper elevation={3} sx={{ p: 4 }}>
              <Typography
                variant="h4"
                align="center"
                gutterBottom
                sx={{ fontWeight: "bold" }}
              >
                Contact Us
              </Typography>
              <Typography
                variant="subtitle1"
                color="primary"
                gutterBottom
                sx={{ fontWeight: "bold" }}
              >
                Get In Touch
              </Typography>
              <Typography
                variant="body2"
                gutterBottom
                sx={{ fontWeight: "bold" }}
              >
                We want to provide you with a great experience
              </Typography>

              <Box sx={{ px: 2 }}>
                <Grid
                  container
                  spacing={4}
                  justifyContent="center"
                  alignItems="center"
                >
                  {/* Form Section - 8 columns */}
                  <Box item xs={12} md={6} flexDirection={"colum"}>
                    <Box
                      item
                      xs={12}
                      sm={6}
                      sx={{ display: "flex", flexDirection: "column" }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "row",
                          mb: 3,
                          gap: 1,
                        }}
                      >
                        <TextField
                          label="First Name"
                          variant="outlined"
                          fullWidth
                          required
                          value={formData.firstName}
                          onChange={(e) =>
                            setFormData({ ...formData, firstName: e.target.value })
                          }
                        />
                        <TextField
                          label="Email Address"
                          variant="outlined"
                          type="email"
                          fullWidth
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                        />
                      </Box>
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "row",
                          mb: 3,
                          gap: 1,
                        }}
                      >
                        <TextField
                          label="Phone No"
                          variant="outlined"
                          fullWidth
                          required
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                        />
                        <TextField
                          label="Subject"
                          variant="outlined"
                          fullWidth
                          required
                          value={formData.subject}
                          onChange={(e) =>
                            setFormData({ ...formData, subject: e.target.value })
                          }
                        />
                      </Box>
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "row",
                          mb: 3,
                          gap: 1,
                        }}
                      >
                        <TextField
                          label="Message"
                          variant="outlined"
                          fullWidth
                          multiline
                          rows={4}
                          value={formData.message}
                          onChange={(e) =>
                            setFormData({ ...formData, message: e.target.value })
                          }
                        />
                      </Box>

                      <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                      >
                        Submit
                      </Button>
                    </Box>

                    <Grid item xs={12}></Grid>
                  </Box>

                  {/* Image Section - 4 columns */}
                  <Grid item xs={12} md={6}>
                    <Box sx={{ display: "flex", justifyContent: "center" }}>
                      <img
                        src={Ninefe}
                        alt="Contact"
                        style={{
                          width: "100%",
                          height: "auto",
                          objectFit: "cover",
                          borderRadius: "8px",
                        }}
                      />
                    </Box>
                  </Grid>
                </Grid>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </form>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbarSeverity}
          sx={{ width: "100%" }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default Contact;