import React, { useEffect, useState } from "react";
import { auth, db } from "../Config/Firebase-config";
import { doc, getDoc } from "firebase/firestore";
import {
  Typography,
  Box,
  Paper,
  Avatar,
  Divider,
  CircularProgress,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import { useNavigate } from "react-router-dom";

function Profile() {
  const [userData, setUserData] = useState(null);
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const loadUserData = async () => {
      const user = auth.currentUser;
      if (user) {
        const docRef = doc(db, "registeruser", user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setUserData(docSnap.data());
        }
      }
    };
    loadUserData();
  }, []);

  const handleLogout = () => {
    auth.signOut().then(() => {
      navigate("/Login"); // Redirect to login page after logout
    });
  };

  return (
    <Box
      sx={{
        // mt: 8,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "60vh",
        px: 2,
      }}
    >
      <Paper
        elevation={4}
        sx={{
          p: 5,
          width: "100%",
          maxWidth: 500,
          borderRadius: 4,
          backgroundColor: "#fefefe",
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
        }}
      >
        <Box sx={{ textAlign: "center", mb: 3 }}>
          <Avatar sx={{ bgcolor: "#1976d2", width: 64, height: 64, mx: "auto" }}>
            <PersonIcon fontSize="large" />
          </Avatar>
          <Typography
            variant="h5"
            fontWeight={600}
            sx={{ mt: 2, color: "#34495e", fontFamily: "Poppins, sans-serif" }}
          >
            Profile Information
          </Typography>
        </Box>

        <Divider sx={{ mb: 3 }} />

        {userData ? (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <Typography variant="body1">
              <strong>Username:</strong> {userData.username}
            </Typography>
            <Typography variant="body1">
              <strong>Email:</strong> {userData.email}
            </Typography>
            <Typography variant="body1">
              <strong>Mobile:</strong> {userData.mobile}
            </Typography>
            <Typography variant="body1">
              <strong>Gender:</strong> {userData.gender}
            </Typography>
          </Box>
        ) : (
          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <CircularProgress />
          </Box>
        )}

        <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
          <Button
            variant="contained"
            color="error"
            onClick={() => setLogoutDialogOpen(true)}
            sx={{ px: 4 }}
          >
            Logout
          </Button>
        </Box>

        <Dialog
          open={logoutDialogOpen}
          onClose={() => setLogoutDialogOpen(false)}
        >
          <DialogTitle>Confirm Logout</DialogTitle>
          <DialogContent>
            <Typography>Are you sure you want to log out?</Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setLogoutDialogOpen(false)} color="primary">
              Cancel
            </Button>
            <Button onClick={handleLogout} color="error" variant="contained">
              Logout
            </Button>
          </DialogActions>
        </Dialog>
      </Paper>
    </Box>
  );
}

export default Profile;
