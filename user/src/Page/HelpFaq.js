// import React from "react";
// import { motion } from "framer-motion";

// function HelpFaq() {
//   return (
//     <div>
//       <div style={{  marginTop: "100px" }}>
//         <div
//           style={{
//             background: "#ebf7fa",
//             height: "250px",
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",
//             textAlign: "center",
//           }}
//         >
//           <motion.div
//             className="container"
//             style={{
//               display: "flex",
//               flexDirection: "column",
//               justifyContent: "center",
//               alignItems: "center",
//               textAlign: "center",
//               border: "1px solid #e0e0e0",
//               padding: "40px 20px",
//               background: "linear-gradient(135deg, #f0f4ff, #d9e4ff)",
//               borderRadius: "12px",
//               boxShadow: "0 8px 24px rgba(0, 0, 0, 0.08)",
//               margin: "30px auto",
//               maxWidth: "900px",
//             }}
//             initial={{ opacity: 0, y: 20 }} // Start position (invisible and slightly lower)
//             animate={{ opacity: 1, y: 0 }} // Final position (fully visible and centered)
//             transition={{ duration: 1, ease: "easeOut" }} // Duration and easing function
//           >
//             <motion.h2
//               style={{
//                 fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
//                 marginBottom: "10px",
//                 fontWeight: "bold",
//                 fontSize: "2.2rem",
//                 color: "#2c3e50",
//               }}
//               initial={{ opacity: 0, y: -10 }} // Fade in from top
//               animate={{ opacity: 1, y: 0 }} // Fade in to original position
//               transition={{ duration: 1, delay: 0.2, ease: "easeOut" }} // Slight delay for staggered effect
//             >
//               Trust Rent – Help & FAQs
//             </motion.h2>
//             <motion.p
//               style={{
//                 fontSize: "1.1rem",
//                 color: "#555",
//                 marginBottom: "20px",
//                 maxWidth: "700px",
//               }}
//               initial={{ opacity: 0, y: 10 }} // Fade in from bottom
//               animate={{ opacity: 1, y: 0 }} // Fade in to original position
//               transition={{ duration: 1, delay: 0.4, ease: "easeOut" }} // Delay for staggered effect
//             >
//               Welcome to our Help & FAQ page! Find answers to common questions
//               about using our Trust rental platform.{" "}
//             </motion.p>
//           </motion.div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default HelpFaq;

import React, { useState } from "react";
import Contact from "../Category/contact.png";
import tran from "../Category/tran.png";
import Faqback from "../Category/Faqback.png";

const faqs = [
  {
    category: "General Questions",
    icon: "📌",
    items: [
      {
        question: "What is [Your Website Name]?",
        answer:
          "[Your Website Name] is a peer-to-peer rental marketplace where you can rent items like furniture, vehicles, tools, and fashion directly from people in your community.",
      },
      {
        question: "How does renting work?",
        answer:
          "Simply browse listings, request the item you want, and coordinate pick-up or delivery with the owner. After use, return the item in its original condition.",
      },
      {
        question: "Who can use the platform?",
        answer:
          "Anyone over the age of 18 with a verified account can list or rent items.",
      },
    ],
  },
  {
    category: "Furniture Rentals",
    icon: "🪑",
    items: [
      {
        question: "What types of furniture can I rent?",
        answer:
          "You can find everything from sofas and dining sets to work-from-home desks and decor.",
      },
      {
        question: "How is furniture delivered and returned?",
        answer:
          "You and the owner can arrange pick-up or delivery. Some listings offer local delivery for convenience.",
      },
    ],
  },
  {
    category: "Vehicle Rentals",
    icon: "🚗",
    items: [
      {
        question: "Do I need a driver's license to rent a vehicle?",
        answer:
          "Yes, a valid driver's license and verified profile are required to rent any vehicle.",
      },
      {
        question: "Is insurance included?",
        answer:
          "We partner with third-party insurers to offer optional coverage. Owners may also provide their own coverage terms.",
      },
    ],
  },
  {
    category: "Tool Rentals",
    icon: "🛠️",
    items: [
      {
        question: "Can I rent power tools and equipment?",
        answer:
          "Yes! From drills to lawnmowers, you’ll find a wide range of tools available for short-term use.",
      },
      {
        question: "What if the tool breaks during my rental?",
        answer:
          "Report any issues immediately. If the damage was due to normal use, we’ll help resolve it fairly between both parties.",
      },
    ],
  },
  {
    category: "Fashion Rentals",
    icon: "👗",
    items: [
      {
        question: "How clean are the clothes?",
        answer:
          "All fashion items must be cleaned before and after each rental. Users rate cleanliness, and repeated violations lead to removal.",
      },
      {
        question: "What if the item doesn’t fit?",
        answer:
          "We recommend reviewing size charts and messaging the owner with questions before renting.",
      },
    ],
  },
  {
    category: "Payments & Security",
    icon: "💳",
    items: [
      {
        question: "How are payments handled?",
        answer:
          "All transactions go through our secure payment system. Funds are held until the rental period ends and both parties confirm completion.",
      },
      {
        question: "Is it safe to rent from strangers?",
        answer:
          "Yes. We verify user identities, offer secure messaging, and include a rating/review system for every transaction.",
      },
    ],
  },
];

function HelpFaq() {
  const [openIndex, setOpenIndex] = useState(null);
  const toggle = (index) => setOpenIndex(index === openIndex ? null : index);
  let count = 0;

  return (
    <div style={{  width: "100%" }}>
      {/* Hero Banner */}
      <div
        style={{
          height: "auto",
          padding: "40px 20px",
          marginBottom: "40px",
          backgroundImage: `linear-gradient(rgba(6, 155, 170, 0.6), rgba(6, 155, 170, 0.6)), url(${tran})`,
          backgroundPosition: "center",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "12px",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.2)",
          color: "white",
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            width: "100%",
            maxWidth: "1000px",
            gap: "60px",
          }}
        >
          <div
            style={{ flex: "1 1 300px", minWidth: "260px", textAlign: "left" }}
          >
            <h2
              style={{
                fontSize: "2.5rem",
                fontWeight: "bold",
                marginBottom: "15px",
              }}
            >
              How can we help you?
            </h2>
            <p style={{ fontSize: "1.1rem", maxWidth: "400px" }}>
              Rent furniture, vehicles, tools, and fashion from people near
              you—simple, flexible, and on your terms.
            </p>
          </div>
          <div style={{ flex: "1 1 300px", minWidth: "260px" }}>
            <img
              src={Faqback}
              alt="FAQ Illustration"
              style={{
                width: "100%",
                maxWidth: "420px",
                height: "auto",
                borderRadius: "8px",
              }}
            />
          </div>
        </div>
      </div>
      <div
        className="container"
        style={{
          backgroundColor: "#e6f6fb",
          width: "100%",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
          
        }}
      >
        {/* FAQ Section */}
        <div
          style={{
            // marginTop:"30px",
            // marginTop:"40px",
            margin: "60px auto",
            maxWidth: "800px",
            padding: "30px 20px",
            // backgroundColor: "#ffffff",
            borderRadius: "12px",
            boxShadow: "0 6px 20px rgba(0, 0, 0, 0.06)",
          }}
        >
          <h1
            style={{
              fontSize: "2rem",
              color: "#069BAA",
              marginBottom: "30px",
              textAlign: "center",
              fontWeight: "700",
            }}
          >
            Help & FAQ
          </h1>

          {faqs.map((section, i) => (
            <div key={i}>
              <h2
                style={{
                  marginTop: "30px",
                  fontSize: "1.5rem",
                  color: "#222",
                  borderBottom: "2px solid #e1e1e1",
                  paddingBottom: "10px",
                  fontWeight: "600",
                }}
              >
                {section.category}
              </h2>

              {section.items.map((faq, j) => {
                const index = count++;
                const isOpen = index === openIndex;

                return (
                  <div key={index}>
                    <button
                      onClick={() => toggle(index)}
                      style={{
                        width: "100%",
                        padding: "14px 18px",
                        margin: "12px 0",
                        backgroundColor: isOpen ? "#e8f8f9" : "#f9f9f9",
                        border: "1px solid #ccc",
                        borderRadius: "8px",
                        textAlign: "left",
                        fontWeight: "600",
                        fontSize: "1rem",
                        color: "#333",
                        cursor: "pointer",
                        outline: "none",
                        transition:
                          "background-color 0.25s, border-color 0.25s",
                      }}
                    >
                      {faq.question}
                    </button>

                    {isOpen && (
                      <div
                        style={{
                          padding: "12px 18px",
                          marginBottom: "12px",
                          backgroundColor: "#fff",
                          border: "1px solid #ddd",
                          borderLeft: "4px solid #069BAA",
                          borderRadius: "6px",
                          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
                          lineHeight: "1.7",
                          color: "#444",
                          fontSize: "0.97rem",
                        }}
                      >
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        {/* Contact Section */}
        <div
          style={{
            width: "100%",
            margin: "50px auto",
            padding: "40px 20px",
            borderRadius: "12px",
            // boxShadow: "0 4px 15px rgba(0, 0, 0, 0.08)",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              maxWidth: "1150px",
              margin: "0 auto",
              gap: "40px",
              background: "white",
              boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
            }}
          >
            {/* Text Section */}
            <div
              style={{
                flex: "1 1 300px",
                minWidth: "260px",
                textAlign: "left",
              }}
            >
              <h2
                style={{
                  fontSize: "2.25rem",
                  fontWeight: "700",
                  color: "#069BAA",
                  marginBottom: "20px",
                  marginLeft: "10px",
                }}
              >
                Still Have Questions?
              </h2>
              <p
                style={{
                  fontSize: "1.1rem",
                  lineHeight: "1.6",
                  color: "#555",
                  maxWidth: "400px",
                  marginLeft: "10px",
                }}
              >
                Our customer care team is here for you! Call us at{" "}
                <strong>(080)-46467373</strong>
              </p>
            </div>

            {/* Image Section */}
            <div
              style={{
                flex: "1 1 300px",
                minWidth: "260px",
                textAlign: "center",
                padding: "10px",
                borderRadius: "12px",
              }}
            >
              <img
                src={Contact}
                alt="FAQ Illustration"
                style={{
                  width: "100%",
                  maxWidth: "360px",
                  height: "auto",
                  borderRadius: "8px",
                  backgroundColor: "white",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HelpFaq;
