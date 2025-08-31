import React, { useState } from "react";
import Catecar from "../Category/Catecar.webp";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  TextField,
  Typography,
  Grid,
  Container,
  Paper,
  Snackbar,
  Alert,
} from "@mui/material";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../Config/Firebase-config"; // ✅ Make sure path is correct

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarError, setSnackbarError] = useState("");

  const handleLogin = async () => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      console.log("Logged in user:", userCredential.user);
      setSnackbarOpen(true);
      setSnackbarError(""); // Clear any previous error
      setTimeout(() => navigate("/MyProfile"), 1500); // Navigate after short delay
    } catch (error) {
      console.error("Login error:", error);
      setSnackbarError(error.message);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 10,  }}>
      <Paper>
        <Grid container spacing={4} alignItems="center" justifyContent="center">

   {/* Image Section */}
          <Grid
            item
            xs={12}
            md={6}
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <img
              src={Catecar}
              alt="Login Visual"
              style={{
                width: "100%",
                maxWidth: "500px",
                height: "auto",
                borderRadius: "8px",
                transition: "transform 0.3s ease-in-out",
              }}
            />
          </Grid>


          {/* Form Section */}
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                padding: "20px",
                borderRadius: "10px",
                backgroundColor: "#fff",
                // boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.1)",
              }}
            >
              <Typography
                variant="h4"
                align="center"
                sx={{
                  marginBottom: "30px",
                  fontWeight: "700",
                  color: "#2c3e50",
                }}
              >
                Login
              </Typography>

              <TextField
                label="Email"
                type="email"
                fullWidth
                margin="normal"
                variant="outlined"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <TextField
                label="Password"
                type="password"
                required
                fullWidth
                margin="normal"
                variant="outlined"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-around",
                  mt: 3,
                }}
              >
                {/* Login Button */}
                <Button
                  variant="contained"
                  onClick={handleLogin}
                  sx={{
                    padding: "10px 25px",
                    backgroundColor: "#007bff",
                    "&:hover": {
                      backgroundColor: "#0056b3",
                      transform: "scale(1.05)",
                      transition: "transform 0.3s ease-in-out",
                    },
                  }}
                >
                  Login
                </Button>

                {/* Registration Button */}
                <Button
                  variant="contained"
                  onClick={() => navigate("/Registratione")}
                  sx={{
                    padding: "10px 25px",
                    backgroundColor: "#007bff",
                    "&:hover": {
                      backgroundColor: "#0056b3",
                      transform: "scale(1.05)",
                      transition: "transform 0.3s ease-in-out",
                    },
                  }}
                >
                  Registration
                </Button>
              </Box>
            </Box>
          </Grid>

          
        </Grid>
      </Paper>

      {/* Snackbar for login success */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert onClose={() => setSnackbarOpen(false)} severity="success" sx={{ width: "100%" }}>
          You are logged in!
        </Alert>
      </Snackbar>

      {/* Snackbar for login error */}
      <Snackbar
        open={!!snackbarError}
        autoHideDuration={4000}
        onClose={() => setSnackbarError("")}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert onClose={() => setSnackbarError("")} severity="error" sx={{ width: "100%" }}>
          {snackbarError}
        </Alert>
      </Snackbar>
    </Container>
  );
}

export default Login;
