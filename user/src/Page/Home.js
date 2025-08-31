


import React, { useEffect } from "react";
import Lastone from "../Page/Lastone";
import sFur from "../Category/sFur.jpeg";
import sdree from "../Category/sdree.jpeg";
import Scar1 from "../Category/Scar1.jpeg";
import Stool from "../Category/Stool.jpg";
import { Container, Box, Typography, Button, Paper, useMediaQuery } from "@mui/material";
import oip from "../Category/oip.jpeg";
import OP from "../Category/OP.jpeg";
import f3 from "../Category/f3.jpeg";
import Cfurniture from "../Category/Cfurniture.jpeg";
import t2 from "../Category/t2.jpeg";
import { useNavigate } from "react-router-dom";
import { Grid } from "@mui/material";
import Deleverd from '../Category/Deleverd.avif';
import Happay from "../Category/Happay.avif";

function Home() {
  const navigate = useNavigate();
  const isMobile = useMediaQuery('(max-width:600px)');
  const isTablet = useMediaQuery('(max-width:960px)');

  // Initialize carousel when component mounts
  useEffect(() => {
    // Dynamically import Bootstrap JS
    import('bootstrap/dist/js/bootstrap.bundle.min.js').then(() => {
      // Initialize carousel after Bootstrap is loaded
      const carouselElement = document.getElementById('carouselExampleCaptions');
      if (carouselElement) {
        new window.bootstrap.Carousel(carouselElement, {
          interval: 4000,
          ride: 'carousel'
        });
      }
    });

    return () => {
      // Cleanup
      const carouselElement = document.getElementById('carouselExampleCaptions');
      if (carouselElement && window.bootstrap?.Carousel) {
        const carousel = window.bootstrap.Carousel.getInstance(carouselElement);
        if (carousel) {
          carousel.dispose();
        }
      }
    };
  }, []);

  const slideContainer = {
    display: "flex",
    justifyContent: "space-around",
    padding: isMobile ? "10px" : "15px",
    borderRadius: "10px",
    boxShadow: "0 6px 12px rgba(0, 0, 0, 0.1)",
    overflow: "hidden",
    flexDirection: isMobile ? "column" : "row",
  };

  const imageStyle = {
    height: isMobile ? "200px" : isTablet ? "250px" : "290px",
    objectFit: "cover",
    borderRadius: "10px",
    width: "100%",
  };

  const textBoxStyle = {
    padding: isMobile ? "10px" : "15px",
    borderRadius: "10px",
    textAlign: "center",
  };

  const headingStyle = {
    color: "#333",
    marginBottom: isMobile ? "12px" : "18px",
    fontFamily: "sans-serif",
    fontWeight: "bold",
    fontSize: isMobile ? "1.3rem" : "1.8rem",
  };

  const paragraphStyle = {
    fontSize: isMobile ? "14px" : "16px",
    textAlign: "justify",
    marginBottom: "10px",
    fontFamily: "Times New Roman",
  };

  return (
    <div>
      {/* Carousel Section */}
      <Box
        sx={{
          // marginTop: isMobile ? "80px" : "120px",
          backgroundColor: "#f1f1f1",
          height: isMobile ? "auto" : "400px",
          marginBottom: "10px",
          display: "flex",
          
        }}
      >
        <Container>
          <div
            id="carouselExampleCaptions"
            className="carousel slide"
            data-bs-ride="carousel"
          >
            <div className="carousel-indicators">
              {[0, 1, 2, 3].map((idx) => (
                <button
                  key={idx}
                  type="button"
                  data-bs-target="#carouselExampleCaptions"
                  data-bs-slide-to={idx}
                  className={idx === 0 ? "active" : ""}
                  aria-current={idx === 0 ? "true" : undefined}
                  aria-label={`Slide ${idx + 1}`}
                />
              ))}
            </div>

            <div className="carousel-inner" style={{ padding: isMobile ? "5px" : "15px" }}>
              {/* Slide 1: Furniture */}
              <div className="carousel-item active">
                <div className="row align-items-center" style={slideContainer}>
                  <div className={isMobile ? "col-12" : "col-md-5"} style={{ padding: 0 }}>
                    <img src={sFur} alt="Furniture" style={imageStyle} />
                  </div>
                  <div className={isMobile ? "col-12" : "col-md-7"} style={textBoxStyle}>
                    <h2 style={headingStyle}>Furniture on Rent</h2>
                    <p style={paragraphStyle}>
                      Furnish your home with stylish and comfortable furniture
                      without the commitment of ownership. With a wide range of
                      options, you can select from modern, classic, or
                      contemporary styles to perfectly match your space.
                    </p>
                    <Button 
                      variant="contained" 
                      onClick={() => navigate("/furniture")}
                      sx={{ mt: 1 }}
                    >
                      Show Page
                    </Button>
                  </div>
                </div>
              </div>

              {/* Slide 2: Fashion */}
              <div className="carousel-item">
                <div className="row align-items-center" style={slideContainer}>
                  <div className={isMobile ? "col-12" : "col-md-5"} style={{ padding: 0 }}>
                    <img src={sdree} alt="Fashion Dress" style={imageStyle} />
                  </div>
                  <div className={isMobile ? "col-12" : "col-md-7"} style={textBoxStyle}>
                    <h2 style={headingStyle}>Fashion Dresses on Rent</h2>
                    <p style={paragraphStyle}>
                      Stay trendy with our wide range of fashionable dresses
                      available for rent. Whether it's for a wedding, party, or
                      casual outing, we have something for every occasion.
                    </p>
                    <Button 
                      variant="contained" 
                      onClick={() => navigate("/clothes")}
                      sx={{ mt: 1 }}
                    >
                      Show Page
                    </Button>
                  </div>
                </div>
              </div>

              {/* Slide 3: Car */}
              <div className="carousel-item">
                <div className="row align-items-center" style={slideContainer}>
                  <div className={isMobile ? "col-12" : "col-md-5"} style={{ padding: 0 }}>
                    <img src={Scar1} alt="Car Rental" style={imageStyle} />
                  </div>
                  <div className={isMobile ? "col-12" : "col-md-7"} style={textBoxStyle}>
                    <h2 style={headingStyle}>Car Rentals</h2>
                    <p style={paragraphStyle}>
                      Choose from a variety of cars for your travel needs. From
                      luxury vehicles to family cars, we make renting simple and
                      affordable.
                    </p>
                    <Button 
                      variant="contained" 
                      onClick={() => navigate("/vehicales")}
                      sx={{ mt: 1 }}
                    >
                      Show Page
                    </Button>
                  </div>
                </div>
              </div>

              {/* Slide 4: Tools */}
              <div className="carousel-item">
                <div className="row align-items-center" style={slideContainer}>
                  <div className={isMobile ? "col-12" : "col-md-5"} style={{ padding: 0 }}>
                    <img src={Stool} alt="Tool Rental" style={imageStyle} />
                  </div>
                  <div className={isMobile ? "col-12" : "col-md-7"} style={textBoxStyle}>
                    <h2 style={headingStyle}>Tools on Rent</h2>
                    <p style={paragraphStyle}>
                      Access a wide range of tools for your DIY or professional
                      projects—without the cost of ownership.
                    </p>
                    <Button 
                      variant="contained" 
                      onClick={() => navigate("/tools")}
                      sx={{ mt: 1 }}
                    >
                      Show Page
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#carouselExampleCaptions"
              data-bs-slide="prev"
            >
              <span className="carousel-control-prev-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Previous</span>
            </button>
            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#carouselExampleCaptions"
              data-bs-slide="next"
            >
              <span className="carousel-control-next-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Next</span>
            </button>
          </div>
        </Container>
      </Box>

      {/* Products Categories Section */}
      <Box sx={{ p: 2 }}>
       

        <Container>
           <Typography
          variant="h4"
          sx={{
            fontSize: isMobile ? "1.5rem" : "2rem",
            justifyContent: "left",
            display: "flex",
            ml: 2,
            mb:3,
            fontFamily: "Times New Roman, serif",
            fontWeight: "bold"
          }}
        >
          Products Categories
        </Typography>
          <Grid container spacing={2}  justifyContent="center" >
            {[
               { img: f3, title: "Clothes", path: "/Clothes" },
              { img: OP, title: "Electronics", path: "/Electronic" },
             { img: Cfurniture, title: "Furniture", path: "/Furniture" },
              { img: t2, title: "Tools", path: "/Tools" },
            { img: oip, title: "Vehicles", path: "/Vehicales" },
              
            ].map((item, index) => (
              <Grid item xs={6} sm={4} md={3} lg={2.4} key={index}>
                <Paper
                  elevation={3}
                  sx={{
                    height: 220,
                    width: "190px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    p: 1,
                    cursor: "pointer",
                  }}
                  onClick={() => navigate(item.path)}
                >
                  <Box
                    component="img"
                    src={item.img}
                    alt={item.title}
                    sx={{ 
                      width: "100%", 
                      height: 150,
                      objectFit: "cover"
                    }}
                  />
                  <Button
                    variant="contained"
                    color="primary"
                    sx={{ mt: 1, width:150 }}
                  >
                    {item.title}
                  </Button>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Banner Section */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          width: "100%",
          backgroundColor: "#fff3ee",
          padding: { xs: "20px", md: "40px 20px" },
          gap: 2,
        }}
      >
        <Box 
          onClick={() => navigate('/furniture')}
          component="img"
          src={Happay}
          alt="Left"
          sx={{
            width: { xs: "100%", md: "calc(50% - 8px)" },
            borderRadius: "12px",
            objectFit: "cover",
            height: { xs: "200px", md: "auto" },
            cursor: "pointer"
          }}
        />
        <Box 
          onClick={() => navigate('/rent')}
          component="img"
          src={Deleverd}
          alt="Right"
          sx={{
            width: { xs: "100%", md: "calc(50% - 8px)" },
            borderRadius: "12px",
            objectFit: "cover",
            height: { xs: "200px", md: "auto" },
            cursor: "pointer",
            mb:2
          }}
        />
      </Box>

      <Lastone />
    </div>
  );
}

export default Home;
// import React from "react";
// import { motion } from "framer-motion";
// import Lastone from "../Page/Lastone";
// import sFur from "../Category/sFur.jpeg";
// import sdree from "../Category/sdree.jpeg";
// import Scar1 from "../Category/Scar1.jpeg";
// import Stool from "../Category/Stool.jpg";
// import { Container, Box, Typography, Button, Paper, useMediaQuery, useTheme } from "@mui/material";
// import oip from "../Category/oip.jpeg";
// import OP from "../Category/OP.jpeg";
// import f3 from "../Category/f3.jpeg";
// import Cfurniture from "../Category/Cfurniture.jpeg";
// import t2 from "../Category/t2.jpeg";
// import { useNavigate } from "react-router-dom";
// import { Grid } from "@mui/material";
// import Deleverd from '../Category/Deleverd.avif';
// import Happay from "../Category/Happay.avif";

// // Animation variants
// const containerVariants = {
//   hidden: { opacity: 0 },
//   visible: {
//     opacity: 1,
//     transition: {
//       staggerChildren: 0.2,
//       when: "beforeChildren"
//     }
//   }
// };

// const itemVariants = {
//   hidden: { y: 20, opacity: 0 },
//   visible: {
//     y: 0,
//     opacity: 1,
//     transition: {
//       duration: 0.6,
//       ease: "easeOut"
//     }
//   }
// };

// const fadeInUp = {
//   hidden: { y: 30, opacity: 0 },
//   visible: {
//     y: 0,
//     opacity: 1,
//     transition: {
//       duration: 0.6,
//       ease: "easeOut"
//     }
//   }
// };

// const scaleUp = {
//   hidden: { scale: 0.95, opacity: 0 },
//   visible: {
//     scale: 1,
//     opacity: 1,
//     transition: {
//       duration: 0.5,
//       ease: "easeOut"
//     }
//   }
// };

// function Home() {
//   const theme = useTheme();
//   const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
//   const navigate = useNavigate();

//   const slideContainer = {
//     display: "flex",
//     justifyContent: "space-around",
//     padding: "15px",
//     borderRadius: "10px",
//     boxShadow: "0 6px 12px rgba(0, 0, 0, 0.1)",
//     overflow: "hidden",
//     backgroundColor: theme.palette.background.paper,
//   };

//   const imageStyle = {
//     height: isMobile ? "200px" : "290px",
//     objectFit: "cover",
//     borderRadius: "10px",
//     width: "100%",
//   };

//   const textBoxStyle = {
//     padding: "15px",
//     borderRadius: "10px",
//     textAlign: "center",
//   };

//   const headingStyle = {
//     color: theme.palette.text.primary,
//     marginBottom: "18px",
//     fontFamily: "sans-serif",
//     fontWeight: "bold",
//     fontSize: isMobile ? "1.5rem" : "2rem",
//   };

//   const paragraphStyle = {
//     fontSize: isMobile ? "14px" : "16px",
//     textAlign: "justify",
//     marginBottom: "10px",
//     fontFamily: "Times New Roman",
//     color: theme.palette.text.secondary,
//   };

//   return (
//     <motion.div
//       initial="hidden"
//       animate="visible"
//       variants={containerVariants}
//     >
//       {/* Hero Carousel Section */}
//       <motion.div
//         style={{
//           marginTop: "120px",
//           backgroundColor: theme.palette.grey[100],
//           height: isMobile ? "auto" : "400px",
//           marginBottom: "10px",
//           display: "flex",
//           padding: isMobile ? "10px 0" : 0,
//         }}
//         variants={itemVariants}
//       >
//         <Container>
//           <div
//             id="carouselExampleCaptions"
//             className="carousel slide"
//             data-bs-ride="carousel"
//             data-bs-interval="3000"
//           >
//             <div className="carousel-indicators">
//               {[...Array(4)].map((_, idx) => (
//                 <button
//                   key={idx}
//                   type="button"
//                   data-bs-target="#carouselExampleCaptions"
//                   data-bs-slide-to={idx}
//                   className={idx === 0 ? "active" : ""}
//                   aria-current={idx === 0 ? "true" : undefined}
//                   aria-label={`Slide ${idx + 1}`}
//                 ></button>
//               ))}
//             </div>

//             <div className="carousel-inner" style={{ padding: "15px" }}>
//               {/* Slide 1: Furniture */}
//               <div className="carousel-item active">
//                 <motion.div 
//                   className="row align-items-center" 
//                   style={slideContainer}
//                   whileHover={{ scale: 1.01 }}
//                 >
//                   <div className="col-md-5" style={{ padding: 0 }}>
//                     <motion.img 
//                       src={sFur} 
//                       alt="Furniture" 
//                       style={imageStyle}
//                       variants={scaleUp}
//                     />
//                   </div>
//                   <div className="col-md-7" style={textBoxStyle}>
//                     <motion.h2 style={headingStyle} variants={fadeInUp}>
//                       Furniture on Rent
//                     </motion.h2>
//                     <motion.p style={paragraphStyle} variants={fadeInUp}>
//                       Furnish your home with stylish and comfortable furniture
//                       without the commitment of ownership. With a wide range of
//                       options, you can select from modern, classic, or
//                       contemporary styles to perfectly match your space.
//                     </motion.p>
//                     <motion.div variants={fadeInUp}>
//                       <Button 
//                         variant="contained" 
//                         color="primary"
//                         onClick={() => navigate("/furniture")}
//                         sx={{ mt: 1 }}
//                       >
//                         Show Page
//                       </Button>
//                     </motion.div>
//                   </div>
//                 </motion.div>
//               </div>

//               {/* Slide 2: Fashion */}
//               <div className="carousel-item">
//                 <motion.div 
//                   className="row align-items-center" 
//                   style={slideContainer}
//                   whileHover={{ scale: 1.01 }}
//                 >
//                   <div className="col-md-5" style={{ padding: 0 }}>
//                     <motion.img 
//                       src={sdree} 
//                       alt="Fashion Dress" 
//                       style={imageStyle}
//                       variants={scaleUp}
//                     />
//                   </div>
//                   <div className="col-md-7" style={textBoxStyle}>
//                     <motion.h2 style={headingStyle} variants={fadeInUp}>
//                       Fashion Dresses on Rent
//                     </motion.h2>
//                     <motion.p style={paragraphStyle} variants={fadeInUp}>
//                       Stay trendy with our wide range of fashionable dresses
//                       available for rent. Whether it's for a wedding, party, or
//                       casual outing, we have something for every occasion.
//                     </motion.p>
//                     <motion.div variants={fadeInUp}>
//                       <Button 
//                         variant="contained" 
//                         color="primary"
//                         onClick={() => navigate("/clothes")}
//                         sx={{ mt: 1 }}
//                       >
//                         Show Page
//                       </Button>
//                     </motion.div>
//                   </div>
//                 </motion.div>
//               </div>

//               {/* Slide 3: Car */}
//               <div className="carousel-item">
//                 <motion.div 
//                   className="row align-items-center" 
//                   style={slideContainer}
//                   whileHover={{ scale: 1.01 }}
//                 >
//                   <div className="col-md-5" style={{ padding: 0 }}>
//                     <motion.img 
//                       src={Scar1} 
//                       alt="Car Rental" 
//                       style={imageStyle}
//                       variants={scaleUp}
//                     />
//                   </div>
//                   <div className="col-md-7" style={textBoxStyle}>
//                     <motion.h2 style={headingStyle} variants={fadeInUp}>
//                       Car Rentals
//                     </motion.h2>
//                     <motion.p style={paragraphStyle} variants={fadeInUp}>
//                       Choose from a variety of cars for your travel needs. From
//                       luxury vehicles to family cars, we make renting simple and
//                       affordable.
//                     </motion.p>
//                     <motion.div variants={fadeInUp}>
//                       <Button 
//                         variant="contained" 
//                         color="primary"
//                         onClick={() => navigate("/vehicales")}
//                         sx={{ mt: 1 }}
//                       >
//                         Show Page
//                       </Button>
//                     </motion.div>
//                   </div>
//                 </motion.div>
//               </div>

//               {/* Slide 4: Tools */}
//               <div className="carousel-item">
//                 <motion.div 
//                   className="row align-items-center" 
//                   style={slideContainer}
//                   whileHover={{ scale: 1.01 }}
//                 >
//                   <div className="col-md-5" style={{ padding: 0 }}>
//                     <motion.img 
//                       src={Stool} 
//                       alt="Tool Rental" 
//                       style={imageStyle}
//                       variants={scaleUp}
//                     />
//                   </div>
//                   <div className="col-md-7" style={textBoxStyle}>
//                     <motion.h2 style={headingStyle} variants={fadeInUp}>
//                       Tools on Rent
//                     </motion.h2>
//                     <motion.p style={paragraphStyle} variants={fadeInUp}>
//                       Access a wide range of tools for your DIY or professional
//                       projects—without the cost of ownership. Rent what you
//                       need, when you need it.
//                     </motion.p>
//                     <motion.div variants={fadeInUp}>
//                       <Button 
//                         variant="contained" 
//                         color="primary"
//                         onClick={() => navigate("/tools")}
//                         sx={{ mt: 1 }}
//                       >
//                         Show Page
//                       </Button>
//                     </motion.div>
//                   </div>
//                 </motion.div>
//               </div>
//             </div>

//             {/* Carousel Controls */}
//             <button
//               className="carousel-control-prev"
//               type="button"
//               data-bs-target="#carouselExampleCaptions"
//               data-bs-slide="prev"
//             >
//               <span className="carousel-control-prev-icon" aria-hidden="true"></span>
//               <span className="visually-hidden">Previous</span>
//             </button>
//             <button
//               className="carousel-control-next"
//               type="button"
//               data-bs-target="#carouselExampleCaptions"
//               data-bs-slide="next"
//             >
//               <span className="carousel-control-next-icon" aria-hidden="true"></span>
//               <span className="visually-hidden">Next</span>
//             </button>
//           </div>
//         </Container>
//       </motion.div>

//       {/* Products Category Section */}
//       <motion.div variants={itemVariants}>
//        {/* Products Category Section */}
// <motion.div variants={itemVariants}>
//   <Typography
//     variant="h4"
//     sx={{
//       fontSize: isMobile ? "1.8rem" : "2.5rem",
//       justifyContent: "left",
//       display: "flex",
//       ml: 2,
//       fontFamily: "Times New Roman",
//       fontWeight: "bold",
//       mt: 4,
//       mb: 2,
//       color: theme.palette.primary.main
//     }}
//   >
//     Products Categories
//   </Typography>

//   <Container>
//     <Grid container spacing={2} justifyContent="center">
//       {[
//         { img: OP, title: "Electronics", path: "/Electronic" },
//         { img: f3, title: "Clothes", path: "/Clothes" },
//         { img: oip, title: "Vehicles", path: "/Vehicales" },
//         { img: t2, title: "Tools", path: "/Tools" },
//         { img: Cfurniture, title: "Furniture", path: "/Furniture" },
//       ].map((item, index) => (
//         <Grid item xs={6} sm={4} md={3} lg={2.4} key={index}>
//           <motion.div
//             variants={itemVariants}
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//           >
//             <Paper
//               elevation={3}
//               sx={{
//                 height: 250, // Fixed height for all cards
//                 display: "flex",
//                 flexDirection: "column",
//                 alignItems: "center",
//                 p: 1,
//                 cursor: "pointer",
//               }}
//               onClick={() => navigate(item.path)}
//             >
//               <Box sx={{
//                 width: "190px",
//                 height: 180, // Fixed height for image container
//                 overflow: "hidden",
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "center",
//                 backgroundColor: theme.palette.grey[100], // Fallback background
//               }}>
//                 <motion.img 
//                   src={item.img} 
//                   alt={item.title} 
//                   style={{ 
//                     width: "100%",
//                     height: "100%",
//                     objectFit: "cover",
//                     borderRadius: "4px"
//                   }}
//                   whileHover={{ scale: 1.03 }}
//                 />
//               </Box>
//               <Button
//                 variant="contained"
//                 color="primary"
//                 sx={{ 
//                   mt: 2, 
//                   width: "100%",
//                   height: 40, // Fixed button height
//                 }}
//               >
//                 {item.title}
//               </Button>
//             </Paper>
//           </motion.div>
//         </Grid>
//       ))}
//     </Grid>
//   </Container>
// </motion.div>
//       </motion.div>

//       {/* Banner Section */}
//       {/* Banner Section */}
// <motion.div variants={itemVariants}>
//   <Grid
//     container
//     spacing={2}
//     sx={{ mt: 4, mb: 4, px: 2 }}
//     alignItems="center"
//     justifyContent="center"
//   >
//     <Grid item xs={6}>
//       <motion.div
//         whileHover={{ scale: 1.02 }}
//         whileTap={{ scale: 0.98 }}
//         onClick={() => navigate('furniture/flivingroom')}
//       >
//         <Box
//           component="img"
//           src={Happay}
//           alt="Happy Customer"
//           sx={{
//             width: "520px",
//             borderRadius: "12px",
//             objectFit: "cover",
//             height: "250px",
//             boxShadow: theme.shadows[3],
//           }}
//         />
//       </motion.div>
//     </Grid>
//     <Grid item xs={6}>
//       <motion.div
//         whileHover={{ scale: 1.02 }}
//         whileTap={{ scale: 0.98 }}
//         onClick={() => navigate('/rent')}
//       >
//         <Box
//           component="img"
//           src={Deleverd}
//           alt="Delivery"
//           sx={{
//             width:"520px",
//             borderRadius: "12px",
//             objectFit: "cover",
//             height: "250px",
//             boxShadow: theme.shadows[3],
//           }}
//         />
//       </motion.div>
//     </Grid>
//   </Grid>
// </motion.div>

//       <Lastone />
//     </motion.div>
//   );
// }

// export default Home;