  // import React from "react";
  // import { useNavigate } from "react-router-dom";
  // import {
  //   Container,
  //   Typography,
  //   Card,
  //   CardActionArea,
  //   CardMedia,
  //   CardContent,
  //   Box,
  // } from "@mui/material";

  // // Import images
  // import oip from "../Category/oip.jpeg";
  // import OP from "../Category/OP.jpeg";
  // import f3 from "../Category/f3.jpeg";
  // import Cfurniture from "../Category/Cfurniture.jpeg";
  // import t2 from "../Category/t2.jpeg";

  // function ListItem() {
  //   const navigate = useNavigate();

  //   return (
  //     <Container sx={{ mt: 13 }}>
  //       <Typography
  //         variant="h3"
  //         align="center"
  //         gutterBottom
  //         sx={{ fontWeight: "bold", mb: 4 }}
  //       >
  //         Categories
  //       </Typography>

  //       <Box
  //         sx={{
  //           display: "flex",
  //           justifyContent: "center",
  //           flexWrap: "wrap",
  //           gap: 2,
  //         }}
  //       >
  //         {/* Electronics */}
  //         <Card
  //           sx={{
  //             width: { xs: "100%", sm: "47%", md: "18%" },
  //             height: 260,
  //             transition: "transform 0.3s ease, box-shadow 0.3s ease",
  //             "&:hover": {
  //               transform: "translateY(-5px)",
  //               boxShadow: 6,
  //             },
  //             flexShrink: 0,
  //           }}
  //         >
  //           <CardActionArea onClick={() => navigate("/electrronicform")}>
  //             <CardMedia component="img" height="160" image={OP} />
  //             <CardContent sx={{ textAlign: "center" }}>
  //               <Typography variant="h6" sx={{ fontWeight: 600 }}>
  //                 Electronics
  //               </Typography>
  //             </CardContent>
  //           </CardActionArea>
  //         </Card>

  //         {/* Clothes */}
  //         <Card
  //           sx={{
  //             width: { xs: "100%", sm: "47%", md: "18%" },
  //             height: 260,
  //             transition: "transform 0.3s ease, box-shadow 0.3s ease",
  //             "&:hover": {
  //               transform: "translateY(-5px)",
  //               boxShadow: 6,
  //             },
  //             flexShrink: 0,
  //           }}
  //         >
  //           <CardActionArea onClick={() => navigate("/clothesform")}>
  //             <CardMedia component="img" height="160" image={f3} />
  //             <CardContent sx={{ textAlign: "center" }}>
  //               <Typography variant="h6" sx={{ fontWeight: 600 }}>
  //                 Clothes
  //               </Typography>
  //             </CardContent>
  //           </CardActionArea>
  //         </Card>

  //         {/* Vehicles */}
  //         <Card
  //           sx={{
  //             width: { xs: "100%", sm: "47%", md: "18%" },
  //             height: 260,
  //             transition: "transform 0.3s ease, box-shadow 0.3s ease",
  //             "&:hover": {
  //               transform: "translateY(-5px)",
  //               boxShadow: 6,
  //             },
  //             flexShrink: 0,
  //           }}
  //         >
  //           <CardActionArea onClick={() => navigate("/vehicalesfrom")}>
  //             <CardMedia component="img" height="160" image={oip} />
  //             <CardContent sx={{ textAlign: "center" }}>
  //               <Typography variant="h6" sx={{ fontWeight: 600 }}>
  //                 Vehicles
  //               </Typography>
  //             </CardContent>
  //           </CardActionArea>
  //         </Card>

  //         {/* Tools */}
  //         <Card
  //           sx={{
  //             width: { xs: "100%", sm: "47%", md: "18%" },
  //             height: 260,
  //             transition: "transform 0.3s ease, box-shadow 0.3s ease",
  //             "&:hover": {
  //               transform: "translateY(-5px)",
  //               boxShadow: 6,
  //             },
  //             flexShrink: 0,
  //           }}
  //         >
  //           <CardActionArea onClick={() => navigate("/toolform")}>
  //             <CardMedia component="img" height="160" image={t2} />
  //             <CardContent sx={{ textAlign: "center" }}>
  //               <Typography variant="h6" sx={{ fontWeight: 600 }}>
  //                 Tools
  //               </Typography>
  //             </CardContent>
  //           </CardActionArea>
  //         </Card>

  //         {/* Furniture */}
  //         <Card
  //           sx={{
  //             width: { xs: "100%", sm: "47%", md: "18%" },
  //             height: 260,
  //             transition: "transform 0.3s ease, box-shadow 0.3s ease",
  //             "&:hover": {
  //               transform: "translateY(-5px)",
  //               boxShadow: 6,
  //             },
  //             flexShrink: 0,
  //           }}
  //         >
  //           <CardActionArea onClick={() => navigate("/furniturefrom")}>
  //             <CardMedia component="img" height="160" image={Cfurniture} />
  //             <CardContent sx={{ textAlign: "center" }}>
  //               <Typography variant="h6" sx={{ fontWeight: 600 }}>
  //                 Furniture
  //               </Typography>
  //             </CardContent>
  //           </CardActionArea>
  //         </Card>
  //       </Box>
  //     </Container>
  //   );
  // }

  // export default ListItem;


  import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Typography,
  Card,
  CardActionArea,
  CardMedia,
  CardContent,
  Box,
  Snackbar,
  Alert,
  Button,
} from "@mui/material";
import { auth } from "../Config/Firebase-config";

// Import images
import oip from "../Category/oip.jpeg";
import OP from "../Category/OP.jpeg";
import f3 from "../Category/f3.jpeg";
import Cfurniture from "../Category/Cfurniture.jpeg";
import t2 from "../Category/t2.jpeg";

function ListItem() {
  const navigate = useNavigate();
  const [userLoggedIn, setUserLoggedIn] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setUserLoggedIn(!!user);
    });
    return () => unsubscribe();
  }, []);

  const handleCardClick = (route) => {
    navigate(route);
  };

  const handleLoginRedirect = () => {
    setSnackbarOpen(true);
    setTimeout(() => navigate("/login"), 1500);
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  if (!userLoggedIn) {
    return (
      <Container sx={{ mt: 13, textAlign: "center" }}>
        <Typography variant="h4" gutterBottom>
          Please Login to View Categories
        </Typography>
        <Button
          variant="contained"
          color="primary"
          onClick={handleLoginRedirect}
          sx={{ mt: 2 }}
        >
          Login Now
        </Button>
        <Snackbar
          open={snackbarOpen}
          autoHideDuration={3000}
          onClose={handleCloseSnackbar}
          anchorOrigin={{ vertical: "top", horizontal: "center" }}
        >
          <Alert severity="info" onClose={handleCloseSnackbar}>
            Redirecting to login page...
          </Alert>
        </Snackbar>
      </Container>
    );
  }

  return (
    <Container sx={{ mt:2}}>
      <Typography
        variant="h3"
        align="center"
        gutterBottom
        sx={{ fontWeight: "bold", mb: 4 }}
      >
        Categories
      </Typography>

      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        {/* Electronics */}
        <Card
          sx={{
            width: { xs: "100%", sm: "47%", md: "18%" },
            height: 260,
            transition: "transform 0.3s ease, box-shadow 0.3s ease",
            "&:hover": {
              transform: "translateY(-5px)",
              boxShadow: 6,
            },
            flexShrink: 0,
          }}
        >
          <CardActionArea onClick={() => handleCardClick("/electrronicform")}>
            <CardMedia component="img" height="160" image={OP} />
            <CardContent sx={{ textAlign: "center" }}>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Electronics
              </Typography>
            </CardContent>
          </CardActionArea>
        </Card>

        {/* Clothes */}
        <Card
          sx={{
            width: { xs: "100%", sm: "47%", md: "18%" },
            height: 260,
            transition: "transform 0.3s ease, box-shadow 0.3s ease",
            "&:hover": {
              transform: "translateY(-5px)",
              boxShadow: 6,
            },
            flexShrink: 0,
          }}
        >
          <CardActionArea onClick={() => handleCardClick("/clothesform")}>
            <CardMedia component="img" height="160" image={f3} />
            <CardContent sx={{ textAlign: "center" }}>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Clothes
              </Typography>
            </CardContent>
          </CardActionArea>
        </Card>

        {/* Vehicles */}
        <Card
          sx={{
            width: { xs: "100%", sm: "47%", md: "18%" },
            height: 260,
            transition: "transform 0.3s ease, box-shadow 0.3s ease",
            "&:hover": {
              transform: "translateY(-5px)",
              boxShadow: 6,
            },
            flexShrink: 0,
          }}
        >
          <CardActionArea onClick={() => handleCardClick("/vehicalesfrom")}>
            <CardMedia component="img" height="160" image={oip} />
            <CardContent sx={{ textAlign: "center" }}>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Vehicles
              </Typography>
            </CardContent>
          </CardActionArea>
        </Card>

        {/* Tools */}
        <Card
          sx={{
            width: { xs: "100%", sm: "47%", md: "18%" },
            height: 260,
            transition: "transform 0.3s ease, box-shadow 0.3s ease",
            "&:hover": {
              transform: "translateY(-5px)",
              boxShadow: 6,
            },
            flexShrink: 0,
          }}
        >
          <CardActionArea onClick={() => handleCardClick("/toolform")}>
            <CardMedia component="img" height="160" image={t2} />
            <CardContent sx={{ textAlign: "center" }}>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Tools
              </Typography>
            </CardContent>
          </CardActionArea>
        </Card>

        {/* Furniture */}
        <Card
          sx={{
            width: { xs: "100%", sm: "47%", md: "18%" },
            height: 260,
            transition: "transform 0.3s ease, box-shadow 0.3s ease",
            "&:hover": {
              transform: "translateY(-5px)",
              boxShadow: 6,
            },
            flexShrink: 0,
          }}
        >
          <CardActionArea onClick={() => handleCardClick("/furniturefrom")}>
            <CardMedia component="img" height="160" image={Cfurniture} />
            <CardContent sx={{ textAlign: "center" }}>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Furniture
              </Typography>
            </CardContent>
          </CardActionArea>
        </Card>
      </Box>
    </Container>
  );
}

export default ListItem;