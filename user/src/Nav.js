// import React, { useState, useRef } from "react";
// import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
// import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
// import Avatar from "@mui/material/Avatar";
// import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
// import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
// import { useNavigate } from "react-router-dom";
// import HandshakeIcon from "@mui/icons-material/Handshake";
// import { Typography, Badge, IconButton, Menu, MenuItem, Box } from "@mui/material";
// import avtar from "./Category/avtar.png";
// import { useWishlist } from "./WishlistContext";
// import { useCart } from "./CartContext";
// import "./Navbar.css"; // ← Make sure this file is created and imported

// export default function ButtonAppBar() {
//   const navigate = useNavigate();
//   const [anchorEl, setAnchorEl] = useState(null);
//   const { wishlistCount } = useWishlist();
//   const { cartCount } = useCart();

//   const handleMenuClose = () => setAnchorEl(null);
//   const handleProfileMenuOpen = (event) => setAnchorEl(event.currentTarget);

//   const iconStyle = {
//     fontSize: "28px",
//     color: "#2c3e50",
//     cursor: "pointer",
//     position: "relative",
//   };

//   return (
//     <div>
//       {/* Top Contact Bar - hidden on mobile */}
//       <div
//         className="d-none d-md-block"
//         style={{
//           backgroundColor: "#f9f9f9",
//           color: "#333",
//           borderBottom: "1px solid #eee",
//           fontSize: "14px",
//           padding: "8px 0",
//           position: "fixed",
//           top: 0,
//           width: "100%",
//           zIndex: 9999,
//         }}
//       >
//         <div
//           className="d-flex justify-content-around align-items-center flex-wrap px-2"
//           style={{ height: "auto" }}
//         >
//           <div className="d-flex align-items-center gap-2" style={{ fontSize: "14px" }}>
//             <PhoneOutlinedIcon color="primary" />
//             74102 58963
//             <LocationOnOutlinedIcon color="primary" style={{ marginLeft: 10 }} />
//             Ahmedabad, India
//           </div>
//           <div className="d-flex align-items-center gap-3">
//             <span className="text-dark" style={{ fontSize: "14px" }}>
//               <HandshakeIcon /> "Why buy when you can rent from your neighbors?"
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* Navbar */}
//       <nav
//         className="navbar navbar-expand-lg navbar-light bg-white shadow-sm navbar-fixed"
//         style={{
//           backgroundColor: "#e0f7fa",
//           borderBottom: "1px solid #b2ebf2",
//           fontWeight: "bold",
//           fontSize: "18px",
//           fontFamily: "times new roman",
//           display: "flex",
//           alignItems: "center",
//           marginBottom:"10px",
//         }}
//       >
//         <div
//           className="container-fluid"
//           style={{
//             maxWidth: "1200px",
//             margin: "0 auto",
//             display: "flex",
//             justifyContent: "space-around",
//             alignItems: "center",
//             flexWrap: "wrap",
//           }}
//         >
//           <div style={{ display: "flex", alignItems: "center" }}>
//             <a className="navbar-brand" href="/" style={{ fontWeight: "bold", fontSize: "1.2rem" }}>
//               <h3 style={{ fontFamily: "times new roman", margin: 0 }}>Trust Rent</h3>
//             </a>
//             <button
//               className="navbar-toggler"
//               type="button"
//               data-bs-toggle="collapse"
//               data-bs-target="#navbarSupportedContent"
//               aria-controls="navbarSupportedContent"
//               aria-expanded="false"
//               aria-label="Toggle navigation"
//             >
//               <span className="navbar-toggler-icon"></span>
//             </button>
//           </div>

//           <div className="collapse navbar-collapse" id="navbarSupportedContent">
//             <ul className="navbar-nav me-auto mb-2 mb-lg-0" style={{ margin: "0 auto", textAlign: "center" }}>
//               {[
//                 ["Home", "/"],
//                 ["About Us", "/aboutUs"],
//                 ["Add Your Item", "/listitem"],
//                 ["All Product", "/myproduct"],
//                 ["Contact", "/Contact"],
//                 ["Rent", "/rent"],
//               ].map(([label, path]) => (
//                 <li className="nav-item" key={label}>
//                   <a className="nav-link" href={path}>
//                     {label}
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
//             <IconButton onClick={() => navigate("/wishlist")} style={iconStyle}>
//               <Badge badgeContent={wishlistCount} color="primary">
//                 <FavoriteBorderIcon />
//               </Badge>
//             </IconButton>

//             <IconButton onClick={() => navigate("/addToCart")} style={iconStyle}>
//               <Badge badgeContent={cartCount} color="primary">
//                 <ShoppingCartOutlinedIcon />
//               </Badge>
//             </IconButton>

//             <Box display="flex" alignItems="center" gap={1}>
//               <IconButton onClick={handleProfileMenuOpen}>
//                 <img src={avtar} alt="Trust Rent" width="40" height="40" style={{ borderRadius: "50%" }} />
//               </IconButton>
//               <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
//                 <MenuItem onClick={() => navigate("/MyProfile")}>
//                   <Avatar src={avtar} sx={{ mr: 1 }} /> My Profile
//                 </MenuItem>
//                 <MenuItem onClick={handleMenuClose}>Sign Out</MenuItem>
//               </Menu>
//             </Box>
//           </div>
//         </div>
//       </nav>
//     </div>
//   );
// }





import React, {  useState } from "react";
import { useNavigate } from "react-router-dom";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Avatar from "@mui/material/Avatar";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import { Box, Badge, IconButton } from "@mui/material";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PhoneInTalkOutlinedIcon from "@mui/icons-material/PhoneInTalkOutlined";
import avtar from "./Category/avtar.png";
import { useWishlist } from "./WishlistContext";
import { useCart } from "./CartContext";
function MainPage() {
  const [anchorEl, setAnchorEl] = useState(null);
  const { wishlistCount } = useWishlist();
   const { cartCount } = useCart();
  const navigate = useNavigate();



  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  
  const iconStyle = {
    fontSize: "28px",
    color: "#2c3e50",
    cursor: "pointer",
    position: "relative",
  };


  return (
    <div style={{ fontFamily: "Open Sans, sans-serif" }}>
      {/* Topbar */}
      <div
        className="d-none d-md-block"
        style={{
          backgroundColor: "#f8f9fc",
          fontSize: "14px",
          padding: "5px 0",  
          position: "fixed",
          top: 0,
          width: "100%",
          zIndex: 9999,
        }}
      >
        <div className="d-flex justify-content-around align-items-center flex-wrap px-2">
          <div
            className="d-flex align-items-center gap-2"
            style={{ fontSize: "14px" }}
          >
            <PhoneInTalkOutlinedIcon fontSize="small" color="primary" />
            <span>8128703121</span>
            <LocationOnOutlinedIcon
              fontSize="small"
              color="primary"
              className="ms-3"
            />
            <span>Ahmedabad-380013, India</span>
          </div>
          <div className="d-flex align-items-center gap-3">
            <span className="text-dark" style={{ fontSize: "14px" }}>
              "Why buy when you can rent from your neighbors?"
            </span>
          </div>
        </div>
      </div>

      {/* Navbar */}
      <nav
        className="navbar navbar-expand-lg navbar-light bg-white shadow-sm responsive-navbar"
        style={{
          position: "fixed",
          top: "30px", 
          width: "100%",
          zIndex: 9999,
        }}
      >
      
        <div
          className="container-fluid"
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-around",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <a className="navbar-brand" href="/" style={{ fontWeight: "bold", fontSize: "1.2rem" }}>
              <h3 style={{ fontFamily: "times new roman", margin: 0 }}>Trust Rent</h3>
            </a>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
          </div>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0" style={{ margin: "0 auto", textAlign: "center" }}>
              {[
                ["Home", "/"],
                ["About Us", "/aboutUs"],
                ["Add Your Item", "/listitem"],
                ["All Product", "/myproduct"],
                ["Contact", "/Contact"],
                ["Rent", "/rent"],
              ].map(([label, path]) => (
                <li className="nav-item" key={label}>
                  <a className="nav-link" href={path}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
             <IconButton onClick={() => navigate("/wishlist")} style={iconStyle}>
               <Badge badgeContent={wishlistCount} color="primary">
                 <FavoriteBorderIcon />
               </Badge>
          </IconButton>


            <IconButton onClick={() => navigate("/addToCart")} style={iconStyle}>
              <Badge badgeContent={cartCount} color="primary">
                <ShoppingCartOutlinedIcon />
              </Badge>
            </IconButton>

            <Box display="flex" alignItems="center" gap={1}>
              <IconButton onClick={handleProfileMenuOpen}>
                <img src={avtar} alt="Trust Rent" width="40" height="40" style={{ borderRadius: "50%" }} />
              </IconButton>
              <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
                <MenuItem onClick={() => navigate("/MyProfile")}>
                  <Avatar src={avtar} sx={{ mr: 1 }} /> My Profile
                </MenuItem>
                <MenuItem onClick={handleMenuClose}>Sign Out</MenuItem>
              </Menu>
            </Box>
          </div>
          </div>

      </nav>

     
     

      {/* Responsive padding styles */}
      <style>{`
        .main-content-wrapper {
          padding-top: 100px; /* for desktop screens */
        }

        @media (max-width: 767px) {
          .main-content-wrapper {
            padding-top: 60px; /* Adjusted for smaller screen height */
          }

          .navbar {
            top: 0 !important; /* No extra spacing on mobile */
          }
        }
      `}</style>
    </div>
  );
}

export default MainPage;