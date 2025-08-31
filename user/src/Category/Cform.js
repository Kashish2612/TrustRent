// import React from 'react';
// import oip from "../Category/oip.jpeg";
// import OP from "../Category/OP.jpeg";
// import f3 from "../Category/f3.jpeg";
// import Cfurniture from "../Category/Cfurniture.jpeg";
// import t2 from "../Category/t2.jpeg";
// import { useNavigate } from "react-router-dom";
// import {
//   Container,
//   Typography,
//   Card,
//   CardActionArea,
//   CardMedia,
//   CardContent,
//   Box
// } from "@mui/material";

// function ListItem() {
//   const navigate = useNavigate();

//   return (
//     <Container sx={{ mt: 10 }}>
//       <Typography
//         variant="h3"
//         align="center"
//         gutterBottom
//         sx={{ fontWeight: "bold", mb: 4 }}
//       >
//         Categories
//       </Typography>

//       <Box
//         display="flex"
//         justifyContent="space-between"
//         flexWrap="nowrap"
//         overflow="hidden"
//       >
//         {/* Electronics */}
//         <Card
//           sx={{
//             width: 200,
//             height: 260,
//             mx: 1,
//             flexShrink: 0,
//             transition: "transform 0.3s ease, box-shadow 0.3s ease",
//             "&:hover": {
//               transform: "translateY(-5px)",
//               boxShadow: 6,
//             },
//           }}
//         >
//           <CardActionArea onClick={() => navigate("/electrronicform")}>
//             <CardMedia
//               component="img"
//               height="160"
//               image={OP}
//               alt="Electronics"
//             />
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
//             width: 200,
//             height: 260,
//             mx: 1,
//             flexShrink: 0,
//             transition: "transform 0.3s ease, box-shadow 0.3s ease",
//             "&:hover": {
//               transform: "translateY(-5px)",
//               boxShadow: 6,
//             },
//           }}
//         >
//           <CardActionArea onClick={() => navigate("/clothesform")}>
//             <CardMedia
//               component="img"
//               height="160"
//               image={f3}
//               alt="Clothes"
//             />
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
//             width: 200,
//             height: 260,
//             mx: 1,
//             flexShrink: 0,
//             transition: "transform 0.3s ease, box-shadow 0.3s ease",
//             "&:hover": {
//               transform: "translateY(-5px)",
//               boxShadow: 6,
//             },
//           }}
//         >
//           <CardActionArea onClick={() => navigate("/vehicalesfrom")}>
//             <CardMedia
//               component="img"
//               height="160"
//               image={oip}
//               alt="Vehicles"
//             />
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
//             width: 200,
//             height: 260,
//             mx: 1,
//             flexShrink: 0,
//             transition: "transform 0.3s ease, box-shadow 0.3s ease",
//             "&:hover": {
//               transform: "translateY(-5px)",
//               boxShadow: 6,
//             },
//           }}
//         >
//           <CardActionArea onClick={() => navigate("/toolform")}>
//             <CardMedia
//               component="img"
//               height="160"
//               image={t2}
//               alt="Tools"
//             />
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
//             width: 200,
//             height: 260,
//             mx: 1,
//             flexShrink: 0,
//             transition: "transform 0.3s ease, box-shadow 0.3s ease",
//             "&:hover": {
//               transform: "translateY(-5px)",
//               boxShadow: 6,
//             },
//           }}
//         >
//           <CardActionArea onClick={() => navigate("/furniturefrom")}>
//             <CardMedia
//               component="img"
//               height="160"
//               image={Cfurniture}
//               alt="Furniture"
//             />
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


import React from 'react';
import oip from "../Category/oip.jpeg";
import OP from "../Category/OP.jpeg";
import f3 from "../Category/f3.jpeg";
import Cfurniture from "../Category/Cfurniture.jpeg";
import t2 from "../Category/t2.jpeg";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Typography,
  Card,
  CardActionArea,
  CardMedia,
  CardContent,
  Box,
  Grid,
  useMediaQuery,
  useTheme
} from "@mui/material";

function ListItem() {
  const navigate = useNavigate();
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const isMediumScreen = useMediaQuery(theme.breakpoints.between('sm', 'md'));

  return (
    <Container sx={{}}>
      <Typography
        variant="h3"
        align="center"
        gutterBottom
        sx={{ fontWeight: "bold", mb: 4 }}
      >
        Categories
      </Typography>

      <Grid container spacing={2} justifyContent="center">
        {/* Electronics */}
        <Grid item xs={6} sm={4} md={3} lg={2.4} display="flex" justifyContent="center">
          <Card
            sx={{
              width: 200,
              height: 260,
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              "&:hover": {
                transform: "translateY(-5px)",
                boxShadow: 6,
              },
            }}
          >
            <CardActionArea onClick={() => navigate("/electrronicform")}>
              <CardMedia
                component="img"
                height="160"
                image={OP}
                alt="Electronics"
              />
              <CardContent sx={{ textAlign: "center" }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Electronics
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        </Grid>

        {/* Clothes */}
        <Grid item xs={6} sm={4} md={3} lg={2.4} display="flex" justifyContent="center">
          <Card
            sx={{
              width: 200,
              height: 260,
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              "&:hover": {
                transform: "translateY(-5px)",
                boxShadow: 6,
              },
            }}
          >
            <CardActionArea onClick={() => navigate("/clothesform")}>
              <CardMedia
                component="img"
                height="160"
                image={f3}
                alt="Clothes"
              />
              <CardContent sx={{ textAlign: "center" }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Clothes
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        </Grid>

        {/* Vehicles */}
        <Grid item xs={6} sm={4} md={3} lg={2.4} display="flex" justifyContent="center">
          <Card
            sx={{
              width: 200,
              height: 260,
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              "&:hover": {
                transform: "translateY(-5px)",
                boxShadow: 6,
              },
            }}
          >
            <CardActionArea onClick={() => navigate("/vehicalesfrom")}>
              <CardMedia
                component="img"
                height="160"
                image={oip}
                alt="Vehicles"
              />
              <CardContent sx={{ textAlign: "center" }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Vehicles
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        </Grid>

        {/* Tools */}
        <Grid item xs={6} sm={4} md={3} lg={2.4} display="flex" justifyContent="center">
          <Card
            sx={{
              width: 200,
              height: 260,
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              "&:hover": {
                transform: "translateY(-5px)",
                boxShadow: 6,
              },
            }}
          >
            <CardActionArea onClick={() => navigate("/toolform")}>
              <CardMedia
                component="img"
                height="160"
                image={t2}
                alt="Tools"
              />
              <CardContent sx={{ textAlign: "center" }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Tools
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        </Grid>

        {/* Furniture */}
        <Grid item xs={6} sm={4} md={3} lg={2.4} display="flex" justifyContent="center">
          <Card
            sx={{
              width: 200,
              height: 260,
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              "&:hover": {
                transform: "translateY(-5px)",
                boxShadow: 6,
              },
            }}
          >
            <CardActionArea onClick={() => navigate("/furniturefrom")}>
              <CardMedia
                component="img"
                height="160"
                image={Cfurniture}
                alt="Furniture"
              />
              <CardContent sx={{ textAlign: "center" }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Furniture
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
}

export default ListItem;