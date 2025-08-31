// import React, { useState } from "react";
// import reg from "../Category/reg.jpeg";
// import { useNavigate } from "react-router-dom";
// import { auth, db } from "../Config/Firebase-config";
// import { createUserWithEmailAndPassword } from "firebase/auth";
// import { doc, setDoc } from "firebase/firestore";
// import {
//   Container, Grid, TextField, RadioGroup, FormControlLabel,
//   Button, Typography, Box, Paper, Radio as MuiRadio, Snackbar, Alert
// } from "@mui/material";

// function Registratione() {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({
//     username: "", password: "", email: "", mobile: "", gender: ""
//   });
//   const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

//   const handleSubmit = async () => {
//     try {
//       const userCredential = await createUserWithEmailAndPassword(auth, form.email, form.password);
//       const user = userCredential.user;
//       await setDoc(doc(db, "registeruser", user.uid), {
//         username: form.username,
//         email: form.email,
//         mobile: form.mobile,
//         gender: form.gender,
//       });
//       setSnackbar({ open: true, message: "You are registered", severity: "success" });
//     } catch (error) {
//       setSnackbar({ open: true, message: error.message, severity: "error" });
//     }
//   };

//   return (
//     <Container maxWidth="lg" sx={{ py: 10, mt: 5 }}>
//       <Paper elevation={5} sx={{ padding: { xs: 3, sm: 5 }, borderRadius: 4, maxWidth: "850px", margin: "auto", backgroundColor: "#fefefe", boxShadow: "0px 0px 20px rgba(0,0,0,0.1)" }}>
//         <Grid container spacing={4} alignItems="center">
//           <Grid item xs={12} md={6}>
//             <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
//               <Typography variant="h4" align="center" gutterBottom sx={{ mb: 2, fontWeight: 700, color: "#34495e", fontFamily: "Poppins, sans-serif", display: "flex", justifyContent: "left" }}>
//                 Registration
//               </Typography>

//               <TextField label="Username" fullWidth size="small" margin="normal" variant="outlined"
//                 onChange={(e) => setForm({ ...form, username: e.target.value })} />
//               <TextField label="Password" type="password" fullWidth size="small" margin="normal" variant="outlined"
//                 onChange={(e) => setForm({ ...form, password: e.target.value })} />
//               <TextField label="Email" type="email" fullWidth size="small" margin="normal" variant="outlined"
//                 onChange={(e) => setForm({ ...form, email: e.target.value })} />
//               <TextField label="Mobile No" type="text" fullWidth size="small" margin="normal" variant="outlined"
//                 onChange={(e) => setForm({ ...form, mobile: e.target.value })} />

//               <Typography variant="body1" sx={{ mt: 3, mb: 1, fontWeight: 500, color: "#555" }}>
//                 Gender:
//               </Typography>
//               <RadioGroup row sx={{ display: "flex", justifyContent: "center", gap: 3, flexWrap: "wrap" }}
//                 onChange={(e) => setForm({ ...form, gender: e.target.value })}>
//                 <FormControlLabel value="male" control={<MuiRadio color="primary" />} label="Male" />
//                 <FormControlLabel value="female" control={<MuiRadio color="primary" />} label="Female" />
//                 <FormControlLabel value="other" control={<MuiRadio color="primary" />} label="Other" />
//               </RadioGroup>

//               <Box sx={{ display: "flex", justifyContent: "center", gap: 2, mt: 4, flexWrap: "wrap" }}>
//                 <Button variant="contained" sx={{ backgroundColor: "#007bff", ":hover": { backgroundColor: "#0056b3" }, px: 4 }} onClick={handleSubmit}>
//                   Submit
//                 </Button>
//                 <Button variant="outlined" onClick={() => navigate("/Login")} sx={{ borderColor: "#007bff", color: "#007bff", ":hover": { backgroundColor: "#007bff", color: "#fff" }, px: 4 }}>
//                   Login
//                 </Button>
//               </Box>
//             </Box>
//           </Grid>

//           <Grid item xs={12} md={6} sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
//             <Box sx={{ width: "100%", maxWidth: "400px" }}>
//               <img src={reg} alt="Registration" style={{ width: "100%", height: "auto", borderRadius: "12px", boxShadow: "0px 4px 20px rgba(0,0,0,0.1)" }} />
//             </Box>
//           </Grid>
//         </Grid>
//       </Paper>

//       <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={() => setSnackbar({ ...snackbar, open: false })}>
//         <Alert onClose={() => setSnackbar({ ...snackbar, open: false })} severity={snackbar.severity} sx={{ width: '100%' }}>
//           {snackbar.message}
//         </Alert>
//       </Snackbar>
//     </Container>
//   );
// }

// export default Registratione;


import React, { useState } from "react";
import regist from "../Category/regist.jpg";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../Config/Firebase-config";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import {
  Container, Grid, TextField, RadioGroup, FormControlLabel,
  Button, Typography, Box, Paper, Radio as MuiRadio, Snackbar, Alert
} from "@mui/material";

function Registratione() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "", 
    password: "", 
    email: "", 
    mobile: "", 
    gender: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [snackbar, setSnackbar] = useState({ 
    open: false, 
    message: "", 
    severity: "success" 
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Validate all fields are filled
      if (!form.username || !form.password || !form.email || !form.mobile || !form.gender) {
        throw new Error("Please fill all fields");
      }

      // Validate email format
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        throw new Error("Please enter a valid email address");
      }

      // Validate password length
      if (form.password.length < 6) {
        throw new Error("Password should be at least 6 characters");
      }

      const userCredential = await createUserWithEmailAndPassword(
        auth, 
        form.email, 
        form.password
      );
      
      const user = userCredential.user;
      
      await setDoc(doc(db, "registeruser", user.uid), {
        username: form.username,
        email: form.email,
        mobile: form.mobile,
        gender: form.gender,
      });
      
      setSnackbar({ 
        open: true, 
        message: "Registration successful! Redirecting to login...", 
        severity: "success" 
      });
      
      // Redirect to login after 2 seconds
      setTimeout(() => navigate("/Login"), 2000);
      
    } catch (error) {
      console.error("Registration error:", error);
      setSnackbar({ 
        open: true, 
        message: error.message, 
        severity: "error" 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ 
      py: { xs: 3, md: 10 }, 
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }}>
      <Paper 
        component="form"
        onSubmit={handleSubmit}
        elevation={5} 
        sx={{ 
          padding: { xs: 3, sm: 5 }, 
          borderRadius: 4, 
          width: "100%", 
          maxWidth: "1000px",
          margin: "auto", 
          backgroundColor: "#ffffff", 
          boxShadow: "0px 10px 30px rgba(0,0,0,0.08)",
          overflow: "hidden"
        }}
      >
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={6} order={{ xs: 2, md: 1 }}>
            <Box sx={{ 
              display: "flex", 
              flexDirection: "column",
              height: "100%",
              justifyContent: "center"
            }}>
              <Typography 
                variant="h4" 
                gutterBottom 
                sx={{ 
                  mb: 3, 
                  fontWeight: 700, 
                  color: "#2c3e50",
                  fontFamily: "'Montserrat', sans-serif",
                  textAlign: { xs: "center", md: "left" }
                }}
              >
                Create Account
              </Typography>

              <TextField 
                name="username"
                label="Username" 
                fullWidth 
                size="small" 
                margin="normal" 
                variant="outlined"
                sx={{ mb: 2 }}
                value={form.username}
                onChange={handleChange}
                required
              />
              
              <TextField 
                name="password"
                label="Password" 
                type="password" 
                fullWidth 
                size="small" 
                margin="normal" 
                variant="outlined"
                sx={{ mb: 2 }}
                value={form.password}
                onChange={handleChange}
                required
                inputProps={{ minLength: 6 }}
              />
              
              <TextField 
                name="email"
                label="Email" 
                type="email" 
                fullWidth 
                size="small" 
                margin="normal" 
                variant="outlined"
                sx={{ mb: 2 }}
                value={form.email}
                onChange={handleChange}
                required
              />
              
              <TextField 
                name="mobile"
                label="Mobile No" 
                type="tel" 
                fullWidth 
                size="small" 
                margin="normal" 
                variant="outlined"
                sx={{ mb: 2 }}
                value={form.mobile}
                onChange={handleChange}
                required
              />

              <Typography variant="subtitle1" sx={{ mt: 2, mb: 1, fontWeight: 500, color: "#555" }}>
                Gender:
              </Typography>
              
              <RadioGroup 
                row 
                name="gender"
                sx={{ 
                  display: "flex", 
                  justifyContent: { xs: "center", md: "flex-start" }, 
                  // gap: 2, 
                  mb: 3 
                }}
                value={form.gender}
                onChange={handleChange}
                required
              >
                <FormControlLabel 
                  value="male" 
                  control={<MuiRadio color="primary" />} 
                  label="Male" 
                />
                <FormControlLabel 
                  value="female" 
                  control={<MuiRadio color="primary" />} 
                  label="Female" 
                />
                <FormControlLabel 
                  value="other" 
                  control={<MuiRadio color="primary" />} 
                  label="Other" 
                />
              </RadioGroup>

              <Box sx={{ 
                display: "flex", 
                justifyContent: { xs: "center", md: "flex-start" }, 
                gap: 2, 
                mt: 3, 
                flexWrap: "wrap" 
              }}>
                <Button 
                  type="submit"
                  variant="contained" 
                  disabled={isSubmitting}
                  sx={{ 
                    backgroundColor: "#3498db", 
                    ":hover": { backgroundColor: "#2980b9" }, 
                    px: 4,
                    py: 1,
                    borderRadius: "8px",
                    textTransform: "none",
                    fontSize: "1rem"
                  }}
                >
                  {isSubmitting ? "Processing..." : "Register Now"}
                </Button>
                
                <Button 
                  type="button"
                  variant="outlined" 
                  onClick={() => navigate("/Login")} 
                  sx={{ 
                    borderColor: "#3498db", 
                    color: "#3498db", 
                    ":hover": { backgroundColor: "#3498db", color: "#fff" }, 
                    px: 4,
                    py: 1,
                    borderRadius: "8px",
                    textTransform: "none",
                    fontSize: "1rem"
                  }}
                >
                  Already have an account?
                </Button>
              </Box>
            </Box>
          </Grid>

          <Grid item xs={12} md={6} order={{ xs: 1, md: 2 }}>
            <Box sx={{ 
              width: "100%", 
              height: "100%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              position: "relative",
              borderRadius: "12px",
              overflow: "hidden"
            }}>
              <img 
                src={regist} 
                alt="Registration" 
                style={{ 
                  width: "100%", 
                  height: "auto", 
                  borderRadius: "12px", 
                  boxShadow: "0px 4px 20px rgba(0,0,0,0.1)",
                  maxHeight: "500px",
                  objectFit: "cover"
                }} 
              />
              <Box sx={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                background: "linear-gradient(to right, rgba(52, 152, 219, 0.2), rgba(52, 152, 219, 0.1))"
              }} />
            </Box>
          </Grid>
        </Grid>
      </Paper>

      <Snackbar 
        open={snackbar.open} 
        autoHideDuration={6000} 
        onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert 
          onClose={() => setSnackbar(prev => ({ ...prev, open: false }))} 
          severity={snackbar.severity} 
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}

export default Registratione;




