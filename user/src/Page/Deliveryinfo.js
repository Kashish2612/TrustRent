// import React from "react";
// // import deliveryImg from "../Category/delivery.png"; // replace with actual image path
// import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
// import LocalShippingIcon from "@mui/icons-material/LocalShipping";
// import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
// import AutorenewIcon from "@mui/icons-material/Autorenew";
// function DeliveryInfo() {
//     const icons = [
//     <ShoppingCartIcon fontSize="large" style={{ color: "#069BAA" }} />,
//     <LocalShippingIcon fontSize="large" style={{ color: "#069BAA" }} />,
//     <CheckCircleOutlineIcon fontSize="large" style={{ color: "#069BAA" }} />,
//     <AutorenewIcon fontSize="large" style={{ color: "#069BAA" }} />,
//   ];

//   return (
//     <div style={{ fontFamily: "sans-serif", padding: "20px" }}>
//       {/* Hero Section */}
//       <div
//         style={{
//           background: "linear-gradient(to right, #e0f7fa, #ffffff)",
//           padding: "60px 20px",
//           textAlign: "center",
//           borderRadius: "12px",
//           marginBottom: "40px",
//         }}
//       >
//         <h1 style={{ fontSize: "2.5rem", marginBottom: "10px" }}>
//           Flexible Delivery & Pickup Made Easy
//         </h1>
//         <p style={{ fontSize: "1.1rem", color: "#555" }}>
//           Coordinate directly with owners for a smooth rental experience.
//         </p>
//       </div>

//       {/* Info Cards */}
//       <div
//         style={{
//           display: "flex",
//           flexWrap: "wrap",
//           gap: "20px",
//           justifyContent: "center",
//           marginBottom: "40px",
//         }}
//       >
//         {[
//           {
//             title: "Delivery Options",
//             desc: "Choose local delivery or pick-up based on your convenience.",
//           },
//           {
//             title: "Pickup & Return Process",
//             desc: "Meet the owner to collect or return the item at an agreed location.",
//           },
//           {
//             title: "Safety & Support",
//             desc: "We ensure secure transactions and helpful customer care.",
//           },
//         ].map((card, index) => (
//           <div
//             key={index}
//             style={{
//               backgroundColor: "#ffffff",
//               borderRadius: "10px",
//               boxShadow: "0 4px 15px rgba(0, 0, 0, 0.05)",
//               padding: "20px",
//               maxWidth: "300px",
//               textAlign: "left",
//               flex: "1 1 300px",
//             }}
//           >
//             <h3 style={{ fontSize: "1.25rem", color: "#069BAA" }}>{card.title}</h3>
//             <p style={{ color: "#555", marginTop: "10px" }}>{card.desc}</p>
//           </div>
//         ))}
//       </div>

//       {/* Timeline Section */}
//       <div
//         style={{
//           backgroundColor: "#f9f9f9",
//           padding: "40px 20px",
//           borderRadius: "12px",
//           marginBottom: "40px",
//         }}
//       >
//         <h2 style={{ textAlign: "center", marginBottom: "30px", color: "#069BAA" }}>
//           How Delivery Works
//         </h2>
//         <div
//           style={{
//             display: "flex",
//             justifyContent: "space-around",
//             flexWrap: "wrap",
//             gap: "20px",
//           }}
//         >
//           {["Browse & Book", "Arrange Delivery", "Use & Enjoy", "Return Item"].map(
//             (step, i) => (
//               <div
//                 key={i}
//                style={{
//                 background: "white",
//                 padding: "20px",
//                 borderRadius: "10px",
//                 textAlign: "center",
//                 boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
//                 width: "200px",
//                 transition: "transform 0.3s, background-color 0.3s",
//               }}
//               >
//                 <div
//                   style={{
//                     fontSize: "2rem",
//                     color: "#069BAA",
//                     marginBottom: "10px",
//                   }}
//                 >
//     {icons[i]}

//                 </div>
//                 <strong>{step}</strong>
//               </div>
//             )
//           )}
//         </div>
//       </div>

//       {/* Support Card */}
//       <div
//         style={{
//           backgroundColor: "#e6f6fb",
//           padding: "30px",
//           textAlign: "center",
//           borderRadius: "12px",
//         }}
//       >
//         <h2 style={{ marginBottom: "10px", fontSize: "1.8rem", color: "#333" }}>
//           Need Help with Delivery?
//         </h2>
//         <p style={{ color: "#555" }}>
//           Reach out to our customer support at <strong>(080)-46467373</strong> or
//           email us at <strong>support@yourapp.com</strong>
//         </p>
//       </div>
//     </div>
//   );
// }

// export default DeliveryInfo;










import React from "react";
import { Box, Typography, Grid, Paper, Container } from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import AutorenewIcon from "@mui/icons-material/Autorenew";

function DeliveryInfo() {
  const icons = [
    <ShoppingCartIcon fontSize="large" sx={{ color: "#069BAA" }} />,
    <LocalShippingIcon fontSize="large" sx={{ color: "#069BAA" }} />,
    <CheckCircleOutlineIcon fontSize="large" sx={{ color: "#069BAA" }} />,
    <AutorenewIcon fontSize="large" sx={{ color: "#069BAA" }} />,
  ];

  return (
    <Box sx={{ fontFamily: "sans-serif", p: 2, }}>
      {/* Hero Section */}
      <Box
        sx={{
          background: "linear-gradient(to right, #e0f7fa, #ffffff)",
          p: 6,
          textAlign: "center",
          borderRadius: 3,
          mb: 5,
        }}
      >
        <Typography variant="h3" mb={1}>
          Flexible Delivery & Pickup Made Easy
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Coordinate directly with owners for a smooth rental experience.
        </Typography>
      </Box>

      {/* Info Cards */}
      <Grid container spacing={3} justifyContent="center" mb={5}>
        {[{
          title: "Delivery Options",
          desc: "Choose local delivery or pick-up based on your convenience."
        },
        {
          title: "Pickup & Return Process",
          desc: "Meet the owner to collect or return the item at an agreed location."
        },
        {
          title: "Safety & Support",
          desc: "We ensure secure transactions and helpful customer care."
        }].map((card, index) => (
          <Grid item key={index} xs={12} sm={6} md={4}>
            <Paper elevation={2} sx={{ p: 3, borderRadius: 2, maxWidth: 300, mx: "auto" }}>
              <Typography variant="h6" sx={{ color: "#069BAA" }}>{card.title}</Typography>
              <Typography variant="body2" mt={1} color="text.secondary">{card.desc}</Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>

      {/* Timeline Section */}
      <Box
        sx={{
          backgroundColor: "#f9f9f9",
          p: 5,
          borderRadius: 3,
          mb: 5,
        }}
      >
        <Typography variant="h4" align="center" color="#069BAA" mb={4}>
          How Delivery Works
        </Typography>
        <Grid container spacing={3} justifyContent="center">
          {["Browse & Book", "Arrange Delivery", "Use & Enjoy", "Return Item"].map((step, i) => (
            <Grid item key={i} xs={12} sm={6} md={3}>
              <Paper
                elevation={1}
                sx={{
                  p: 7,
                  borderRadius: 2,
                  textAlign: "center",
                  transition: "transform 0.3s, background-color 0.3s",
                  '&:hover': {
                    transform: "translateY(-5px)",
                    backgroundColor: "#e6f7f9",
                    // display:"flex",
                    // justifyContent:"space-around"
                  },
                }}
              >
                <Box mb={1} fontSize="2rem" color="#069BAA">
                  {icons[i]}
                </Box>
                <Typography variant="subtitle1" fontWeight="bold">
                  {step}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Support Card */}
      <Box
        sx={{
          backgroundColor: "#e6f6fb",
          p: 4,
          borderRadius: 3,
          textAlign: "center",
        }}
      >
        <Typography variant="h5" mb={1}>
          Need Help with Delivery?
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Reach out to our customer support at <strong>8866362168</strong> or
          email us at <strong>pkashish818@gmail.com</strong>
        </Typography>
      </Box>
    </Box>
  );
}

export default DeliveryInfo;

