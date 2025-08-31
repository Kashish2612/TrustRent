// import React from "react";
// import backAb from "../Category/backAb.webp";
// import au1 from "../Category/au1.jpg";
// import Scar from "../Category/Scar.jpg";
// import imresizer from "../Category/imresizer.jpg";

// export default function AboutUs() {
//   return (
//     <div style={{ marginTop: "100px" }}>
//       {/* Banner Section */}
//       <div style={{ display: "flex", flexDirection: "row" }}></div>
//       <div
//         style={{
//           height: "280px",
//           padding: "30px 20px",
//           marginBottom: "20px",
//           backgroundImage: `url(${backAb})`,
//           backgroundPosition: "center",
//           backgroundSize: "cover",
//           display: "flex",
//           flexWrap: "wrap",
//           justifyContent: "center",
//           boxShadow: "0px 2px 5px rgba(0, 0, 0, 0.1)",
//         }}
//       >
//         <div
//           className="col-md-6"
//           style={{
//             flex: "1 1 300px",
//             maxWidth: "600px",
//             padding: "15px",
//             display: "flex",
//             flexDirection: "left",
//             textalign: "left",
//             flexDirection: "column",
//             // justifyContent: "space-around",
//           }}
//         >
//           <h1
//             style={{
//               color: "orange",
//               display: "flex",
//               justifyContent: "center",
//               flexDirection: "column",
//             }}
//           >
//             About Us
//           </h1>
//           <span style={{ color: "white", fontSize: "16px" }}>
//             We connect people who need things with those who have them to rent—
//             safe, simple, and local. Our platform empowers communities to share
//             resources and earn extra income effortlessly.
//           </span>
//         </div>
//         <div className="col-md-6"></div>
//       </div>

//       {/* Mission Section */}
//       <div
//         style={{
//           display: "flex",
//           flexWrap: "wrap",
//           flexDirection: "row",
//           justifyContent: "center",
//           alignItems: "center",
//           marginBottom: "20px",
//           padding: "20px",
//           boxShadow: "0px 2px 5px rgba(0, 0, 0, 0.1)",
//         }}
//       >
//         <div
//           style={{
//             flex: "1 1 300px",
//             maxWidth: "500px",
//             padding: "20px",
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",
//           }}
//         >
//           <img
//             src={Scar}
//             alt="Mission"
//             style={{ width: "100%", maxWidth: "420px", height: "auto" }}
//           />
//         </div>
//         <div
//           style={{
//             flex: "1 1 300px",
//             maxWidth: "500px",
//             padding: "20px",
//           }}
//         >
//           <h2>Our Mission</h2>
//           <p>
//             Our mission is to make renting simple, affordable, and accessible
//             for everyone. We aim to connect people who need items with those who
//             have them to share. By promoting reuse, we help reduce waste and
//             support a sustainable lifestyle. We empower users to earn by renting
//             out unused belongings. Trust, transparency, and community are at the
//             core of our platform.
//           </p>
//         </div>
//       </div>

//       {/* Story Section */}
//       <div
//         style={{
//           display: "flex",
//           flexWrap: "wrap",
//           flexDirection: "row",
//           justifyContent: "center",
//           alignItems: "center",
//           marginBottom: "20px",
//           padding: "20px",
//           boxShadow: "0px 2px 5px rgba(0, 0, 0, 0.1)",
//         }}
//       >
//         <div
//           style={{
//             flex: "1 1 300px",
//             maxWidth: "500px",
//             padding: "20px",
//           }}
//         >
//           <h2>Our Story</h2>
//           <p>
//             The idea began with a simple question: why buy when you can borrow?
//             We noticed how many valuable items go unused in homes and saw an
//             opportunity. Our platform was created to help people rent items
//             easily and safely. From tools to furniture and fashion, we enable
//             smarter living through sharing. What started as a vision is now a
//             growing community of renters and lenders.
//           </p>
//         </div>
//         <div
//           style={{
//             flex: "1 1 300px",
//             maxWidth: "500px",
//             padding: "20px",
//             display: "flex",
//             justifyContent: "center",
//           }}
//         >
//           <img
//             src={au1}
//             alt="Story"
//             style={{ width: "100%", maxWidth: "550px", height: "auto" }}
//           />
//         </div>
//       </div>

//       {/* Footer Banner */}
//       <div
//         style={{
//           height: "300px",
//           backgroundImage: `url(${imresizer})`,
//           backgroundPosition: "center",
//           backgroundSize: "cover",
//           marginBottom: "10px",
//         }}
//       ></div>
//     </div>
//   );
// }


// import React from "react";
// import { motion } from "framer-motion";
// import backAb from "../Category/backAb.webp";
// import au1 from "../Category/au1.jpg";
// import Scar from "../Category/Scar.jpg";
// import imresizer from "../Category/imresizer.jpg";

// export default function AboutUs() {
//   return (
//     <div style={{ marginTop: "100px" }}>
//       {/* Banner Section */}
//       <motion.div
//         initial={{ opacity: 0, y: -30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1 }}
//         style={{
//           height: "280px",
//           padding: "30px 20px",
//           marginBottom: "20px",
//           backgroundImage: `url(${backAb})`,
//           backgroundPosition: "center",
//           backgroundSize: "cover",
//           display: "flex",
//           flexWrap: "wrap",
//           justifyContent: "center",
//           boxShadow: "0px 2px 5px rgba(0, 0, 0, 0.1)",
//         }}
//       >
//         <div
//           className="col-md-6"
//           style={{
//             flex: "1 1 300px",
//             maxWidth: "600px",
//             padding: "15px",
//             display: "flex",
//             flexDirection: "column",
//             textAlign: "left",
//           }}
//         >
//           <motion.h1
//             initial={{ scale: 0.8, opacity: 0 }}
//             animate={{ scale: 1, opacity: 1 }}
//             transition={{ delay: 0.3 }}
//             style={{
//               color: "orange",
//               display: "flex",
//               justifyContent: "center",
//               marginBottom: "10px",
//             }}
//           >
//             About Us
//           </motion.h1>
//           <motion.span
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.6 }}
//             style={{ color: "white", fontSize: "16px", }}
//           >
//             We connect people who need things with those who have them to rent—
//             safe, simple, and local. Our platform empowers communities to share
//             resources and earn extra income effortlessly.
//           </motion.span>
//         </div>
//       </motion.div>

//       {/* Mission Section */}
//       <motion.div
//         initial={{ opacity: 0, x: -50 }}
//         whileInView={{ opacity: 1, x: 0 }}
//         transition={{ duration: 0.8 }}
//         viewport={{ once: true }}
//         style={{
//           display: "flex",
//           flexWrap: "wrap",
//           flexDirection: "row",
//           justifyContent: "center",
//           alignItems: "center",
//           marginBottom: "20px",
//           padding: "20px",
//           boxShadow: "0px 2px 5px rgba(0, 0, 0, 0.1)",
//         }}
//       >
//         <motion.div
//           style={{
//             flex: "1 1 300px",
//             maxWidth: "500px",
//             padding: "20px",
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",
//           }}
//         >
//           <motion.img
//             src={Scar}
//             alt="Mission"
//             initial={{ opacity: 0, scale: 0.9 }}
//             whileInView={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 0.8 }}
//             style={{ width: "100%", maxWidth: "420px", height: "auto" }}
//           />
//         </motion.div>
//         <motion.div
//           style={{
//             flex: "1 1 300px",
//             maxWidth: "500px",
//             padding: "20px",
//           }}
//         >
//           <h2>Our Mission</h2>
//           <p>
//             Our mission is to make renting simple, affordable, and accessible
//             for everyone. We aim to connect people who need items with those who
//             have them to share. By promoting reuse, we help reduce waste and
//             support a sustainable lifestyle. We empower users to earn by renting
//             out unused belongings. Trust, transparency, and community are at the
//             core of our platform.
//           </p>
//         </motion.div>
//       </motion.div>

//       {/* Story Section */}
//       <motion.div
//         initial={{ opacity: 0, x: 50 }}
//         whileInView={{ opacity: 1, x: 0 }}
//         transition={{ duration: 0.8 }}
//         viewport={{ once: true }}
//         style={{
//           display: "flex",
//           flexWrap: "wrap",
//           flexDirection: "row",
//           justifyContent: "center",
//           alignItems: "center",
//           marginBottom: "20px",
//           padding: "20px",
//           boxShadow: "0px 2px 5px rgba(0, 0, 0, 0.1)",
//         }}
//       >
//         <div
//           style={{
//             flex: "1 1 300px",
//             maxWidth: "500px",
//             padding: "20px",
//           }}
//         >
//           <h2>Our Story</h2>
//           <p>
//             The idea began with a simple question: why buy when you can borrow?
//             We noticed how many valuable items go unused in homes and saw an
//             opportunity. Our platform was created to help people rent items
//             easily and safely. From tools to furniture and fashion, we enable
//             smarter living through sharing. What started as a vision is now a
//             growing community of renters and lenders.
//           </p>
//         </div>
//         <motion.div
//           initial={{ opacity: 0, scale: 0.8 }}
//           whileInView={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.8 }}
//           style={{
//             flex: "1 1 300px",
//             maxWidth: "500px",
//             padding: "20px",
//             display: "flex",
//             justifyContent: "center",
//           }}
//         >
//           <img
//             src={au1}
//             alt="Story"
//             style={{ width: "100%", maxWidth: "550px", height: "auto" }}
//           />
//         </motion.div>
//       </motion.div>

//       {/* Footer Banner */}
//       <motion.div
//         initial={{ opacity: 0 }}
//         whileInView={{ opacity: 1 }}
//         transition={{ duration: 1.2 }}
//         viewport={{ once: true }}
//         style={{
//           height: "300px",
//           backgroundImage: `url(${imresizer})`,
//           backgroundPosition: "center",
//           backgroundSize: "cover",
//           marginBottom: "10px",
//         }}
//       ></motion.div>
//     </div>
//   );
// }



import React from "react";
import { motion } from "framer-motion";
import backAb from "../Category/backAb.webp";
import au1 from "../Category/au1.jpg";
import Scar from "../Category/Scar.jpg";
import imresizer from "../Category/imresizer.jpg";

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
      when: "beforeChildren"
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  }
};

const imageVariants = {
  hidden: { scale: 0.9, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

const fadeInUp = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

export default function AboutUs() {
  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      // style={{ marginTop: "100px" }}
    >
      {/* Banner Section */}
      <motion.div
        style={{
          height: "280px",
          padding: "30px 20px",
          marginBottom: "20px",
          backgroundImage: `url(${backAb})`,
          backgroundPosition: "center",
          backgroundSize: "cover",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          boxShadow: "0px 2px 5px rgba(0, 0, 0, 0.1)",
        }}
        variants={containerVariants}
      >
        <motion.div
          className="col-md-6"
          style={{
            flex: "1 1 300px",
            maxWidth: "600px",
            padding: "15px",
            display: "flex",
            flexDirection: "column",
            textAlign: "left",
          }}
          variants={itemVariants}
        >
          <motion.h1
            style={{
              color: "orange",
              display: "flex",
              justifyContent: "center",
              flexDirection: "column",
            }}
            variants={fadeInUp}
          >
            About Us
          </motion.h1>
          <motion.span 
            style={{ color: "white", fontSize: "16px" }}
            variants={fadeInUp}
          >
            We connect people who need things with those who have them to rent—
            safe, simple, and local. Our platform empowers communities to share
            resources and earn extra income effortlessly.
          </motion.span>
        </motion.div>
        <div className="col-md-6"></div>
      </motion.div>

      {/* Mission Section */}
      <motion.div
        style={{
          display: "flex",
          flexWrap: "wrap",
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          marginBottom: "20px",
          padding: "20px",
          boxShadow: "0px 2px 5px rgba(0, 0, 0, 0.1)",
        }}
        variants={containerVariants}
      >
        <motion.div
          style={{
            flex: "1 1 300px",
            maxWidth: "500px",
            padding: "20px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
          variants={imageVariants}
        >
          <motion.img
            src={Scar}
            alt="Mission"
            style={{ width: "100%", maxWidth: "420px", height: "auto" }}
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.3 }}
          />
        </motion.div>
        <motion.div
          style={{
            flex: "1 1 300px",
            maxWidth: "500px",
            padding: "20px",
          }}
          variants={itemVariants}
        >
          <motion.h2 variants={fadeInUp}>Our Mission</motion.h2>
          <motion.p variants={fadeInUp}>
            Our mission is to make renting simple, affordable, and accessible
            for everyone. We aim to connect people who need items with those who
            have them to share. By promoting reuse, we help reduce waste and
            support a sustainable lifestyle. We empower users to earn by renting
            out unused belongings. Trust, transparency, and community are at the
            core of our platform.
          </motion.p>
        </motion.div>
      </motion.div>

      {/* Story Section */}
      <motion.div
        style={{
          display: "flex",
          flexWrap: "wrap",
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          marginBottom: "20px",
          padding: "20px",
          boxShadow: "0px 2px 5px rgba(0, 0, 0, 0.1)",
        }}
        variants={containerVariants}
      >
        <motion.div
          style={{
            flex: "1 1 300px",
            maxWidth: "500px",
            padding: "20px",
          }}
          variants={itemVariants}
        >
          <motion.h2 variants={fadeInUp}>Our Story</motion.h2>
          <motion.p variants={fadeInUp}>
            The idea began with a simple question: why buy when you can borrow?
            We noticed how many valuable items go unused in homes and saw an
            opportunity. Our platform was created to help people rent items
            easily and safely. From tools to furniture and fashion, we enable
            smarter living through sharing. What started as a vision is now a
            growing community of renters and lenders.
          </motion.p>
        </motion.div>
        <motion.div
          style={{
            flex: "1 1 300px",
            maxWidth: "500px",
            padding: "20px",
            display: "flex",
            justifyContent: "center",
          }}
          variants={imageVariants}
        >
          <motion.img
            src={au1}
            alt="Story"
            style={{ width: "100%", maxWidth: "550px", height: "auto" }}
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.3 }}
          />
        </motion.div>
      </motion.div>

      {/* Footer Banner */}
      <motion.div
        style={{
          height: "300px",
          backgroundImage: `url(${imresizer})`,
          backgroundPosition: "center",
          backgroundSize: "cover",
          marginBottom: "10px",
        }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      />
    </motion.div>
  );
}                             