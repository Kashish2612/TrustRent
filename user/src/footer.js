// import React from "react";
// import TextField from "@mui/material/TextField";
// import './Footer.css'

// export default function footer() {
//   return (
//     <div>
//       <div className="" style={{ background: "#ebf7fa", }}>
//         <div
//           className="container d-flex flex-column flex-md-row justify-content-between align-items-start px-3"
//           style={{
//             display: "flex",
//             flexDirection: "row",

//             justifyContent: "space-around",
//             marginTop: "20px",
//             padding: "10px",
//           }}
//         >
//           <div
//             className=""
//             style={{
//               flexDirection: "column",

//               padding: "10px",
//               width:"380px"
//             }}
//           >
//             {/* <h4 style={{marginBottom:"10px"}}>Trust Rent</h4>
//             <h6 style={{marginBottom:"10px"}}>Phone No:</h6><a>8866362165</a>
//             <h6 style={{marginBottom:"10px"}}>Email:pkashish818@gmail.com</h6>
//             <h6 style={{marginBottom:"10px"}}>Address:Karbatiya, Ta-Vadnagar, Dist:Mehsana, Ahmedabad, Pin:384245, gujrat,  </h6> */}
//              <h4 style={{marginBottom:"10px"}}>Trust Rent</h4>

//             <ul>
//                 <strong class=" "> Phone No:</strong>
//                 <a className="text-dark ">8866362168</a>
//             </ul>
//             <ul>
//                 <strong> Email:</strong>
//                 <a>pkashish818@gmail.com</a>
//             </ul>
//             <ul>
//                 <strong> Address:</strong>
//                 <a>Karbatiya, Ta-Vadnagar, Dist:Mehsana, Ahmedabad, Pin:384245, Gujrat, </a>
//             </ul>
//             <div className="d-flex gap-2 mt-3">
//               <a href="#" className="text-dark fs-5 hover-blue">
//                 <i className="bx bxl-facebook-square"></i>
//               </a>
//               <a href="#" className="text-dark fs-5 hover-blue">
//                 <i className="bx bxl-twitter"></i>
//               </a>
//               <a href="#" className="text-dark fs-5 hover-blue">
//                 <i className="bx bxl-instagram-alt"></i>
//               </a>
//               <a href="#" className="text-dark fs-5 hover-blue">
//                 <i className="bx bxl-linkedin-square"></i>
//               </a>
//               <a href="#" className="text-dark fs-5 hover-blue">
//                 <i className="bx bxl-pinterest"></i>
//               </a>
//             </div>
//           </div>
//           <div
//             className=""
//             style={{
//               flexDirection: "column",

//               padding: "10px",
//             }}
//           >
//             <h4>Information</h4>
//               {/* <a class="nav-link " href="/rent">
//               <p class="hover-blue" >Rent </p>
//             </a> */}

//             <a class="nav-link " href="/AboutUs">
//               <p class="hover-blue">About Us </p>
//             </a>
//             <a class="nav-link " href="/Contact">
//               <p className="hover-blue">Contact Us</p>
//             </a>
//             <a class="nav-link " href="/privacyPolicy">
//               <p className="hover-blue">Privacy Policy</p>
//             </a>
//             <a class="nav-link " href="/termsAndConditions">
//               <p className="hover-blue"> Terms & Conditions</p>
//             </a>
//             <a class="nav-link " href="/deliveryInfo">
//               <p className="hover-blue"> Delivery info</p>
//             </a>
//           </div>

//           <div
//             className=""
//             style={{
//               flexDirection: "column",

//               padding: "10px",
//             }}
//           >
//             <h4>Customer Care </h4>
//             <a class="nav-link " href="/HelpFaq">
//               <p className="hover-blue">Help & FAQs</p>
//             </a>

//             <a class="nav-link " href="/MyProfile">
//               <p className="hover-blue">My Account</p>
//             </a>
//             <a  class="nav-link " href="/Login">
//               <p className="hover-blue">Login </p>
//             </a>
//             <a class="nav-link "  href="/orderHistory">
//               <p className="hover-blue">Order History</p>
//             </a>
//             <a class="nav-link " href="/wishlist">
//               <p className="hover-blue">Wishlist</p>
//             </a>
//           </div>

//           <div
//             className=""
//             style={{
//               flexDirection: "column",

//               padding: "10px",
//             }}
//           >
//             <h4>Newslettrt</h4>
//             <h6>Sign Up our mailing list to get the latest update.</h6>
//             <div style={{ display: "flex", flexDirection: "column" }}>
//               <TextField
//                 id="outlined-basic"
//                 label="Enter Your email address"
//                 variant="outlined"
//               />
//               <br/>
//               <button type="button" class="btn btn-primary W-30"  style={{width:"150px"}}>
//                 Submit
//               </button>
//             </div>
//           </div>
//         </div>
//         <hr/>
//         <div className="container" style={{display:"flex", justifyContent:"space-between"}} >
//             <div>

//             <div style={{display:"flex",flexDirection:"row"}}>
//                 <span>&copy; 2025.    </span>
//                 <p style={{marginLeft:"5px", color:"blue"}} className="style">trustrent@style</p>
//                 </div>
//                 <p> Real people, real items, real rentals — turning idle into income33.!</p>
//                 </div>
//                 <div>
//                  <span>We Accept payment via:</span>
//                 </div>
//         </div>
//       </div>
//     </div>
//   );
// }


import React, { useState } from "react";
import TextField from "@mui/material/TextField";
import { db } from "./Config/Firebase-config";
import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
} from "firebase/firestore";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState("success");

  const handleSubscribe = async (e) => {
    e.preventDefault();

    if (!email) {
      setSnackbarMessage("Please enter an email address");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
      return;
    }

    try {
      const q = query(
        collection(db, "newsletterSubscriptions"),
        where("email", "==", email)
      );
      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        setSnackbarMessage("You are already subscribed!");
        setSnackbarSeverity("info");
        setSnackbarOpen(true);
        return;
      }

      await addDoc(collection(db, "newsletterSubscriptions"), {
        email: email,
        timestamp: new Date(),
      });

      setSnackbarMessage("Thank you for subscribing!");
      setSnackbarSeverity("success");
      setSnackbarOpen(true);
      setEmail("");
    } catch (error) {
      console.error("Error adding document: ", error);
      setSnackbarMessage("Failed to subscribe. Please try again.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  return (
    <div style={{ marginTop: 14 }}>
      <div
        style={{
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
          backgroundColor: "#f8f9fa",
        }}
      >
        {/* Top Footer Section */}
        <div
          style={{
            backgroundColor: "#ebf7fa",
            padding: "20px 0",
            borderBottom: "1px solid #dee2e6",
          }}
        >
          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              padding: "0 20px",
              gap: "30px",
            }}
          >
            {/* Company Info */}
            <div style={{ minWidth: "250px", maxWidth: "350px" }}>
              <h4
                style={{
                  color: "#2c3e50",
                  fontSize: "1.5rem",
                  marginBottom: "20px",
                  fontWeight: "600",
                }}
              >
                Trust Rent
              </h4>
              <div style={{ marginBottom: "15px", display: "flex" }}>
                <strong style={{ minWidth: "80px", color: "#2c3e50" }}>
                  Phone:
                </strong>
                <span style={{ color: "#34495e" }}>8866362168</span>
              </div>
              <div style={{ marginBottom: "15px", display: "flex" }}>
                <strong style={{ minWidth: "80px", color: "#2c3e50" }}>
                  Email:
                </strong>
                <span style={{ color: "#34495e" }}>pkashish818@gmail.com</span>
              </div>
              <div style={{ marginBottom: "20px", display: "flex" }}>
                <strong style={{ minWidth: "80px", color: "#2c3e50" }}>
                  Address:
                </strong>
                <span style={{ color: "#34495e" }}>
                  Karbatiya, Ta-Vadnagar, Dist:Mehsana, Ahmedabad, Pin:384245,
                  Gujrat
                </span>
              </div>
              <div style={{ display: "flex", gap: "15px" }}>
                {["facebook-square", "twitter", "instagram-alt", "linkedin-square", "pinterest"].map((icon) => (
                  <a
                    key={icon}
                    href="#"
                    style={{
                      color: "#2c3e50",
                      fontSize: "1.5rem",
                      transition: "color 0.3s",
                      textDecoration: "none",
                    }}
                    onMouseOver={(e) => (e.currentTarget.style.color = "#3498db")}
                    onMouseOut={(e) => (e.currentTarget.style.color = "#2c3e50")}
                  >
                    <i className={`bx bxl-${icon}`}></i>
                  </a>
                ))}
              </div>
            </div>

            {/* Information Links */}
            <div style={{ minWidth: "150px" }}>
              <h4 style={sectionTitle}>Information</h4>
              {["AboutUs", "Contact", "privacyPolicy", "termsAndConditions", "deliveryInfo"].map((link) => (
                <div key={link} style={{ marginBottom: "12px" }}>
                  <a href={`/${link}`} style={footerLink}>{
                    link.replace(/([A-Z])/g, " $1").trim()
                  }</a>
                </div>
              ))}
            </div>

            {/* Customer Care */}
            <div style={{ minWidth: "150px" }}>
              <h4 style={sectionTitle}>Customer Care</h4>
              {["HelpFaq", "MyProfile", "Login", "OrderHistory", "Wishlist"].map((link) => (
                <div key={link} style={{ marginBottom: "12px" }}>
                  <a href={`/${link}`} style={footerLink}>{
                    link.replace(/([A-Z])/g, " $1").trim()
                  }</a>
                </div>
              ))}
            </div>

            {/* Newsletter */}
            <div style={{ minWidth: "250px", maxWidth: "300px" }}>
              <h4 style={sectionTitle}>Newsletter</h4>
              <p style={{ color: "#34495e", marginBottom: "20px", lineHeight: "1.5" }}>
                Sign up for our mailing list to get the latest updates.
              </p>
              <form onSubmit={handleSubscribe}>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  <TextField
                    label="Enter Your email address"
                    variant="outlined"
                    size="small"
                    fullWidth
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    required
                  />
                  <button
                    type="submit"
                    style={subscribeButton}
                    onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#2980b9")}
                    onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#3498db")}
                  >
                    Subscribe
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Footer Section */}
        <div style={{ backgroundColor: "#d6eaf0", padding: "10px 0" }}>
          <div style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 20px",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
          }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", marginBottom: "8px", flexWrap: "wrap" }}>
                <span style={{ color: "#7f8c8d", marginRight: "5px" }}>&copy; 2025</span>
                <span style={{ color: "#3498db", fontWeight: "500", marginRight: "5px" }}>trustrent@style</span>
              </div>
              <p style={{ color: "#7f8c8d", margin: 0, fontSize: "0.9rem" }}>
                Real people, real items, real rentals — turning idle into income!
              </p>
            </div>
            <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
              <span style={{ color: "#7f8c8d", fontSize: "0.9rem" }}>We accept payment via:</span>
              <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
                <i className="bx bxl-visa" style={{ color: "#1a1f71", fontSize: "1.8rem" }}></i>
                <i className="bx bxl-mastercard" style={{ color: "#eb001b", fontSize: "1.8rem" }}></i>
                <i className="bx bxl-paypal" style={{ color: "#003087", fontSize: "1.8rem" }}></i>
              </div>
            </div>
          </div>
        </div>
      </div>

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
    </div>
  );
}

// 💅 Reusable style objects
const sectionTitle = {
  color: "#2c3e50",
  fontSize: "1.5rem",
  marginBottom: "20px",
  fontWeight: "600",
};

const footerLink = {
  color: "#34495e",
  textDecoration: "none",
  transition: "color 0.3s",
  display: "block",
  cursor: "pointer",
};

const subscribeButton = {
  width: "150px",
  backgroundColor: "#3498db",
  border: "none",
  padding: "10px 15px",
  borderRadius: "4px",
  color: "white",
  cursor: "pointer",
  transition: "background-color 0.3s",
  fontWeight: "500",
  fontSize: "0.9rem",
};
