import React from "react";
import Catecar from "../Category/Catecar.webp";
import oip from "../Category/oip.jpeg";
import OP from "../Category/OP.jpeg";
import f3 from "../Category/f3.jpeg";
import Cfurniture from "../Category/Cfurniture.jpeg";
import t2 from "../Category/t2.jpeg";
import { useNavigate } from "react-router-dom";
import { Container, Box,  Button, Paper,
  Typography,
  Card,
  CardActionArea,
  CardMedia,
  CardContent,
   } from "@mui/material";
import { motion } from "framer-motion";

function Category() {
  const navigate = useNavigate();

  return (
    <div>
      <div >
        {/* Hero Section */}
        <div
          style={{
            background: "#ebf7fa",
            height: "250px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <motion.div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
              border: "1px solid #e0e0e0",
              padding: "40px 20px",
              background: "linear-gradient(135deg, #f0f4ff, #d9e4ff)",
              borderRadius: "12px",
              boxShadow: "0 8px 24px rgba(0, 0, 0, 0.08)",
              margin: "30px auto",
              maxWidth: "900px",
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <motion.h2
              style={{
                fontFamily:
                  "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
                marginBottom: "10px",
                fontWeight: "bold",
                fontSize: "2.2rem",
                color: "#2c3e50",
              }}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            >
              Trust Rent – Categories
            </motion.h2>
            <motion.p
              style={{
                fontSize: "1.1rem",
                color: "#555",
                marginBottom: "20px",
                maxWidth: "700px",
              }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
            >
              Find what you need, right from your neighbors. Whether it’s a comfy couch, a car for the weekend, or the latest gadgets, renting has never been easier. Need a stunning outfit for an event or just the right tool for a quick fix? Skip the store and borrow it nearby. Explore furniture, vehicles, electronics, fashion, and tools—affordable, local, and on your terms.
            </motion.p>
          </motion.div>
        </div>

        {/* Category Cards */}
  <Container sx={{ mt: 5 }}>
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
          <CardActionArea onClick={() => navigate("/electronic")}>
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
          <CardActionArea onClick={() => navigate("/clothes")}>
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
          <CardActionArea onClick={() => navigate("/vehicales")}>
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
          <CardActionArea onClick={() => navigate("/tools")}>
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
          <CardActionArea onClick={() => navigate("/furniture")}>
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

       
      </div>
    </div>
  );
}

export default Category;










// import React from "react";
// import carr from '../Category/carrr.jpg'

// export default function CategoryPage() {
//   const cardStyle = {
//     border: "3px solid",
//     borderRadius: "12px",
//     padding: "20px",
//     background: "#fff",
//     textAlign: "center",
//     boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
//     width: "220px",
//     minHeight: "260px",
//     flex: "0 0 auto",
//     display: "flex",
//     flexDirection: "column",
//     justifyContent: "flex-start",
//   };

//   const iconStyle = (bgColor) => ({
//     backgroundColor: bgColor,
//     width: "60px",
//     height: "60px",
//     borderRadius: "50%",
//     margin: "0 auto 15px",
//     color: "white",
//     fontSize: "30px",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//   });

//   const linkStyle = { textDecoration: "none", color: "inherit" };

//   return (
//     <div style={{ fontFamily: "Montserrat, sans-serif" }}>
//       {/* Hero */}
//       <div
//         style={{
//           backgroundImage: `url(${carr})`,
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           height: "300px",
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "center",
//           color: "white",
//         }}
//       >
//         <div
//           style={{
//             backgroundColor: "rgba(0, 0, 0, 0.4)",
//             padding: "20px 40px",
//             borderRadius: "8px",
//             textAlign: "center",
//           }}
//         >
//           <h1 style={{ fontSize: "2.5rem", marginBottom: "10px" }}>
//             Explore by Category
//           </h1>
//           <p>Find the perfect items to rent, from tools to fashion and more.</p>
//         </div>
//       </div>

//       {/* Horizontal Scroll Row */}
//       <div
//         style={{
//           display: "flex",
//           flexDirection: "row",
//           justifyContent:"center",
//           overflowX: "auto",
//           gap: "20px",
//           padding: "40px 20px",
//           maxWidth: "100%",
//           margin: "0 auto",
//           // marginLeft:"15px"
//         }}
//       >
//         <a href="/category/tools" style={linkStyle}>
//           <div style={{ ...cardStyle, borderColor: "#FF7F50" }}>
//             <div style={iconStyle("#FF7F50")}>🛠️</div>
//             <h3>Tools</h3>
//             <p>Power tools, hand tools & more</p>
//           </div>
//         </a>

//         <a href="/category/furniture" style={linkStyle}>
//           <div style={{ ...cardStyle, borderColor: "#8FBC8F" }}>
//             <div style={iconStyle("#8FBC8F")}>🛋️</div>
//             <h3>Furniture</h3>
//             <p>Stylish chairs, tables & decor</p>
//           </div>
//         </a>

//         <a href="/category/clothes" style={linkStyle}>
//           <div style={{ ...cardStyle, borderColor: "#DDA0DD" }}>
//             <div style={iconStyle("#DDA0DD")}>👗</div>
//             <h3>Fashion</h3>
//             <p>Clothing, shoes & accessories</p>
//           </div>
//         </a>

//         <a href="/category/electronic" style={linkStyle}>
//           <div style={{ ...cardStyle, borderColor: "#6495ED" }}>
//             <div style={iconStyle("#6495ED")}>📱</div>
//             <h3>Electronics</h3>
//             <p>Gadgets, phones & devices</p>
//           </div>
//         </a>

//         <a href="/category/vehicales" style={linkStyle}>
//           <div style={{ ...cardStyle, borderColor: "#F4A460" }}>
//             <div style={iconStyle("#F4A460")}>🚗</div>
//             <h3>Vehicles</h3>
//             <p>Cars, bikes & more</p>
//           </div>
//         </a>
//       </div>
//     </div>
//   );
// }

