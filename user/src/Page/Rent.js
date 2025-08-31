

import React, { useRef, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ff1 from "../Category/ff1.avif";
import ee1 from "../Category/ee1.jpg";
import catefahi from "../Category/catefahi.jpg";
import toolsss from "../Category/toolsss.jpeg";
import carcate from "../Category/carcate.jpeg";
import arrival from "../Category/arrival.webp";
import cleo from "../Category/cleo.avif";
import laptoprent from "../Category/laptoprent.avif";
import mencloth from "../Category/mencloth.webp";
import New from "../Category/New.avif";
import Sofa from "../Category/Sofa.jpeg";
import Smarttv from "../Category/Smarttv.jpeg";
import Mountainbike from "../Category/Mountainbike.jpeg";
import Officechair from "../Category/Officechair.jpg";
import Gamingconsole from "../Category/Gamingconsole.jpeg";
import Dunebox from "../Category/Dunebox.avif";
import creta from "../Category/creta.jpg";
import { Typography } from "@mui/material";
// import Washingmachine from "../Category/Washingmachine.avif";

import Mahindrascorpio from "../Category/Mahindrascorpio.jpg";
import Greenembroidi from "../Category/Greenembroidi.png";
import Lehengas from "../Category/Lehengas.jpg";
import mrg from "../Category/mrg.jpg";

// import Deleverd from "../Category/Deleverd.avif";

export default function Rent() {
  const navigate = useNavigate();
  const sliderRef = useRef(null);
  const scrollRef = useRef(null);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const scrollSlider = (scrollOffset) => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: scrollOffset, behavior: "smooth" });
    }
  };

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = windowWidth > 768 ? 300 : 200;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  // Responsive styles
  const categoryCardStyle = {
    minWidth: windowWidth > 768 ? "190px" : "150px",
    background: "#fff",
    borderRadius: "16px",
    padding: "16px",
    boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
    flex: "0 0 auto",
    textAlign: "center",
    cursor: "pointer",
  };

  const categoryImageStyle = {
    width: windowWidth > 768 ? "140px" : "100px",
    height: windowWidth > 768 ? "140px" : "100px",
    objectFit: "cover",
    margin: "0 auto 12px",
    borderRadius: "12px",
  };

  const productCardStyle = {
    backgroundColor: "#fff",
    borderRadius: "16px",
    width: windowWidth > 768 ? "250px" : "180px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    paddingBottom: "16px",
    flex: "0 0 auto",
  };

  const spotlightCardStyle = {
    flex: "0 0 auto",
    width: windowWidth > 768 ? "350px" : "280px",
    height: windowWidth > 768 ? "350px" : "380px",
    backgroundColor: "#fff",
    borderRadius: "16px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    overflow: "hidden",
  };

  return (
    <div
      style={{
        // marginTop: windowWidth > 768 ? "100px" : "80px",
        backgroundColor: "#f9f9f9",
        padding: windowWidth > 768 ? "40px 20px" : "20px 10px",
      }}
    >
      {/* Categories Section */}
      <div
        style={{
          display: "flex",
          justifyContent: windowWidth > 768 ? "center" : "flex-start",
          alignItems: "center",
          marginBottom: "30px",
          padding: windowWidth > 768 ? "0" : "0 10px",
        }}
      >
        <h2
          style={{
            fontSize: windowWidth > 768 ? "2rem" : "1.5rem",
            fontWeight: "500",
            color: "#1f1f1f",
            textAlign: "left",
            fontFamily: "Times New Roman, serif",
          }}
        >
          RENT PRODUCT
        </h2>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          overflowX: "auto",
          paddingBottom: "10px",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          "&::-webkit-scrollbar": {
            display: "none",
          },
        }}
      >
        <div
          style={{
            display: "flex",
            gap: windowWidth > 768 ? "20px" : "15px",
            padding: windowWidth > 768 ? "0 20px" : "0 10px",
            fontFamily: "Times New Roman, serif",
          }}
        >
          {/* Tools */}
          <div onClick={() => navigate("/tools")} style={categoryCardStyle}>
            <img src={toolsss} alt="Tools" style={categoryImageStyle} />
            <p style={{ fontSize: "1rem", fontWeight: "600", color: "#333" }}>
              Tools
            </p>
          </div>

          {/* Furniture */}
          <div onClick={() => navigate("/furniture")} style={categoryCardStyle}>
            <img src={ff1} alt="Furniture" style={categoryImageStyle} />
            <p style={{ fontSize: "1rem", fontWeight: "600", color: "#333" }}>
              Furniture
            </p>
          </div>

          {/* Fashion */}
          <div onClick={() => navigate("/clothes")} style={categoryCardStyle}>
            <img src={catefahi} alt="Fashion" style={categoryImageStyle} />
            <p style={{ fontSize: "1rem", fontWeight: "600", color: "#333" }}>
              Fashion
            </p>
          </div>

          {/* Electronics */}
          <div
            onClick={() => navigate("/electronic")}
            style={categoryCardStyle}
          >
            <img src={ee1} alt="Electronics" style={categoryImageStyle} />
            <p style={{ fontSize: "1rem", fontWeight: "600", color: "#333" }}>
              Electronics
            </p>
          </div>

          {/* Vehicles */}
          <div onClick={() => navigate("/vehicales")} style={categoryCardStyle}>
            <img src={carcate} alt="Vehicles" style={categoryImageStyle} />
            <p style={{ fontSize: "1rem", fontWeight: "600", color: "#333" }}>
              Vehicles
            </p>
          </div>
        </div>
      </div>

      {/* New Arrivals */}
      <div
        style={{
          padding: windowWidth > 768 ? "40px 20px" : "20px 10px",
          backgroundColor: "#f9f9f9",
          fontFamily: "Times New Roman, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "20px",
            padding: windowWidth > 768 ? "0" : "0 10px",
          }}
        >
          <img
            src={New}
            alt="New Icon"
            style={{
              height: "50px",
              objectFit: "cover",
              borderRadius: "12px",
            }}
          />
          <div>
            <h2
              style={{
                fontSize: windowWidth > 768 ? "1.8rem" : "1.4rem",
                fontWeight: "500",
                color: "#222",
                margin: 0,
              }}
            >
              New Arrivals
            </h2>
            <h4
              style={{
                fontWeight: "500",
                color: "#222",
                margin: 0,
                fontSize: windowWidth > 768 ? "1rem" : "0.9rem",
              }}
            >
              Rent
            </h4>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: windowWidth > 768 ? "wrap" : "nowrap",
            justifyContent: "center",
            gap: windowWidth > 768 ? "24px" : "15px",
            padding: windowWidth > 768 ? "20px" : "10px",
            backgroundColor: "#f9f9f9",
            overflowX: windowWidth > 768 ? "hidden" : "auto",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            "&::-webkit-scrollbar": {
              display: "none",
            },
          }}
        >
          <div style={productCardStyle}>
            <img
              src={arrival}
              alt="Product Title"
              style={{
                width: "100%",
                height: windowWidth > 768 ? "180px" : "140px",
                objectFit: "cover",
                borderTopLeftRadius: "16px",
                borderTopRightRadius: "16px",
              }}
            />
            <div style={{ padding: "12px 16px" }}>
              <h3
                style={{
                  fontSize: windowWidth > 768 ? "1rem" : "0.9rem",
                  fontWeight: "600",
                  marginBottom: "8px",
                  color: "#333",
                }}
              >
                Recliner Three Seater - Leatherette
              </h3>
              <div
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              ></div>
              <button
                style={{
                  marginTop: "12px",
                  padding: "6px 12px",
                  border: "none",
                  backgroundColor: "#e0f2f1",
                  color: "#00796b",
                  fontWeight: "600",
                  fontSize: windowWidth > 768 ? "0.9rem" : "0.8rem",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
                onClick={() => navigate("/furniture/flivingroom")}
              >
                Rent
              </button>
            </div>
          </div>

          <div style={productCardStyle}>
            <img
              src={creta}
              alt="Product Title"
              style={{
                width: "100%",
                height: windowWidth > 668 ? "180px" : "140px",
                objectFit: "cover",
                borderTopLeftRadius: "16px",
                borderTopRightRadius: "16px",
              }}
            />
            <div style={{ padding: "12px 16px" }}>
              <h3
                style={{
                  fontSize: windowWidth > 768 ? "1rem" : "0.9rem",
                  fontWeight: "600",
                  marginBottom: "8px",
                  color: "#333",
                }}
              >
                Cleo 3 Seater Leatherette Sofa in Irish Green Color
              </h3>
              <div
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              ></div>
              <button
                style={{
                  marginTop: "12px",
                  padding: "6px 12px",
                  border: "none",
                  backgroundColor: "#e0f2f1",
                  color: "#00796b",
                  fontWeight: "600",
                  fontSize: windowWidth > 768 ? "0.9rem" : "0.8rem",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
                onClick={() => navigate("/vehicales/vcar")}
              >
                Rent
              </button>
            </div>
          </div>

          <div style={productCardStyle}>
            <img
              src={laptoprent}
              alt="Product Title"
              style={{
                width: "100%",
                height: windowWidth > 768 ? "180px" : "140px",
                objectFit: "cover",
                borderTopLeftRadius: "16px",
                borderTopRightRadius: "16px",
              }}
            />
            <div style={{ padding: "12px 16px" }}>
              <h3
                style={{
                  fontSize: windowWidth > 768 ? "1rem" : "0.9rem",
                  fontWeight: "600",
                  marginBottom: "8px",
                  color: "#333",
                }}
              >
                ThinkBook 14 2-in-1 Gen 5
              </h3>
              <div
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              ></div>
              <button
                style={{
                  marginTop: "12px",
                  padding: "6px 12px",
                  border: "none",
                  backgroundColor: "#e0f2f1",
                  color: "#00796b",
                  fontWeight: "600",
                  fontSize: windowWidth > 768 ? "0.9rem" : "0.8rem",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
                onClick={() => navigate("/electronic/elaptop")}
              >
                Rent
              </button>
            </div>
          </div>

          <div style={productCardStyle}>
            <img
              src={mencloth}
              alt="Product Title"
              style={{
                width: "220px",
                height: windowWidth > 668 ? "170px" : "140px",
                objectFit: "cover",
                borderTopLeftRadius: "16px",
                borderTopRightRadius: "16px",
              }}
            />
            <div style={{ padding: "12px 16px" }}>
              <h3
                style={{
                  fontSize: windowWidth > 768 ? "1rem" : "0.9rem",
                  fontWeight: "600",
                  marginBottom: "8px",
                  color: "#333",
                }}
              >
                Elvis 3 Seater Leatherette Sofa in Sage Green Color
              </h3>
              <div
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              ></div>
              <button
                style={{
                  marginTop: "12px",
                  padding: "6px 12px",
                  border: "none",
                  backgroundColor: "#e0f2f1",
                  color: "#00796b",
                  fontWeight: "600",
                  fontSize: windowWidth > 768 ? "0.9rem" : "0.8rem",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
                onClick={() => navigate("/clothes/cmenwear")}
              >
                Rent
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Why rent from Trust Rent? */}
      <div style={{ position: "relative", padding: "20px", width: "100%" }}>
        <div style={{ padding: windowWidth > 768 ? "0" : "0 10px" }}>
          <h4
            style={{
              fontFamily: "Times New Roman, serif",
              fontWeight: "500",
              fontSize: windowWidth > 768 ? "1.2rem" : "1rem",
            }}
          >
            Why rent from Trust Rent?
          </h4>
        </div>

        {windowWidth > 768 && (
          <>
            <button
              onClick={() => scrollSlider(-520)}
              style={{
                position: "absolute",
                left: "10px",
                top: "50%",
                transform: "translateY(-50%)",
                zIndex: 2,
                backgroundColor: "#fff",
                border: "1px solid #ccc",
                borderRadius: "50%",
                width: "40px",
                height: "40px",
                cursor: "pointer",
              }}
            >
              ◀
            </button>
            <button
              onClick={() => scrollSlider(520)}
              style={{
                position: "absolute",
                right: "10px",
                top: "50%",
                transform: "translateY(-50%)",
                zIndex: 2,
                backgroundColor: "#fff",
                border: "1px solid #ccc",
                borderRadius: "50%",
                width: "40px",
                height: "40px",
                cursor: "pointer",
              }}
            >
              ▶
            </button>
          </>
        )}

        <div
          ref={sliderRef}
          style={{
            display: "flex",
            overflowX: "auto",
            gap: "16px",
            padding: windowWidth > 768 ? "0 60px" : "0 20px",
            scrollBehavior: "smooth",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            "&::-webkit-scrollbar": {
              display: "none",
            },
          }}
        >
          <div
            style={{
              minWidth: windowWidth > 768 ? "500px" : "300px",
              height: windowWidth > 768 ? "250px" : "200px",
              display: "flex",
              backgroundColor: "#e0f2f1",
              borderRadius: "16px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              overflow: "hidden",
              flex: "0 0 auto",
            }}
          >
            <div style={{ padding: "20px", flex: 1 }}>
              <h3
                style={{
                  color: "#00796b",
                  fontSize: windowWidth > 768 ? "1.2rem" : "1rem",
                  fontWeight: "700",
                }}
              >
                <strong>Always on your terms</strong> <br />
                Gaming Console
              </h3>
              <h6
                style={{
                  color: "#00796b",
                  fontWeight: "500",
                  fontSize: windowWidth > 768 ? "0.9rem" : "0.8rem",
                }}
              >
                Rent short-term or long-term, rent a few <br /> pieces or
                furnish your entire home.
                <br /> Stay spoilt for choice!
              </h6>
              <p
                style={{
                  color: "#004d40",
                  fontSize: windowWidth > 768 ? "0.9rem" : "0.8rem",
                }}
              >
                Fun without buying.
              </p>
            </div>
            <img
              src={Gamingconsole}
              alt="Console"
              style={{
                width: windowWidth > 768 ? "200px" : "150px",
                objectFit: "cover",
              }}
            />
          </div>

          <div
            style={{
              minWidth: windowWidth > 768 ? "500px" : "300px",
              height: windowWidth > 768 ? "250px" : "200px",
              display: "flex",
              backgroundColor: "#ede7f6",
              borderRadius: "16px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              overflow: "hidden",
              flex: "0 0 auto",
            }}
          >
            <div style={{ padding: "20px", flex: 1 }}>
              <h3
                style={{
                  color: "#4527a0",
                  fontSize: windowWidth > 768 ? "1.2rem" : "1rem",
                  fontWeight: "700",
                }}
              >
                <strong>Bring home value.</strong> <br /> Office Chair
              </h3>
              <h6
                style={{
                  color: "#4527a0",
                  fontWeight: "500",
                  fontSize: windowWidth > 768 ? "0.9rem" : "0.8rem",
                }}
              >
                Enjoy pocket-friendly rentals with amazing discounts and <br />{" "}
                zero deposits.
              </h6>
              <p
                style={{
                  color: "#311b92",
                  fontSize: windowWidth > 768 ? "0.9rem" : "0.8rem",
                }}
              >
                Ergonomic & affordable.
              </p>
            </div>
            <img
              src={Officechair}
              alt="Chair"
              style={{
                width: windowWidth > 768 ? "200px" : "150px",
                objectFit: "cover",
              }}
            />
          </div>

          <div
            style={{
              minWidth: windowWidth > 768 ? "500px" : "300px",
              height: windowWidth > 768 ? "250px" : "200px",
              display: "flex",
              backgroundColor: "#e0f7fa",
              borderRadius: "16px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              overflow: "hidden",
              flex: "0 0 auto",
            }}
          >
            <div style={{ padding: "20px", flex: 1 }}>
              <h3
                style={{
                  color: "#00796b",
                  fontSize: windowWidth > 768 ? "1.2rem" : "1rem",
                  fontWeight: "700",
                }}
              >
                <strong>Stay spoilt for choice</strong>
                <br /> Designer Sofa
              </h3>
              <h6
                style={{
                  color: "#00796b",
                  fontWeight: "500",
                  fontSize: windowWidth > 768 ? "0.9rem" : "0.8rem",
                }}
              >
                Rent one item or furnish your entire <br /> space.
              </h6>
              <p
                style={{
                  color: "#004d40",
                  fontSize: windowWidth > 768 ? "0.9rem" : "0.8rem",
                }}
              >
                Luxury at low rental cost.
              </p>
            </div>
            <img
              src={Sofa}
              alt="Sofa"
              style={{
                width: windowWidth > 768 ? "200px" : "150px",
                objectFit: "cover",
              }}
            />
          </div>

          <div
            style={{
              minWidth: windowWidth > 768 ? "500px" : "300px",
              height: windowWidth > 768 ? "250px" : "200px",
              display: "flex",
              backgroundColor: "#fff8e1",
              borderRadius: "16px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              overflow: "hidden",
              flex: "0 0 auto",
            }}
          >
            <div style={{ padding: "20px", flex: 1 }}>
              <h3
                style={{
                  color: "#ef6c00",
                  fontSize: windowWidth > 768 ? "1.2rem" : "1rem",
                  fontWeight: "700",
                }}
              >
                <strong>No strings attached</strong> <br /> Mountain Bike
              </h3>
              <h6
                style={{
                  color: "#ef6c00",
                  fontWeight: "500",
                  fontSize: windowWidth > 768 ? "0.9rem" : "0.8rem",
                }}
              >
                Own your rented products at special discounts <br />
                with rent-to-own, and always keep your options open.
              </h6>
              <p
                style={{
                  color: "#e65100",
                  fontSize: windowWidth > 768 ? "0.9rem" : "0.8rem",
                }}
              >
                Adventure rentals ready.
              </p>
            </div>
            <img
              src={Mountainbike}
              alt="Bike"
              style={{
                width: windowWidth > 768 ? "200px" : "150px",
                objectFit: "cover",
              }}
            />
          </div>

          <div
            style={{
              minWidth: windowWidth > 768 ? "500px" : "300px",
              height: windowWidth > 768 ? "250px" : "200px",
              display: "flex",
              backgroundColor: "#f3e5f5",
              borderRadius: "16px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              overflow: "hidden",
              flex: "0 0 auto",
            }}
          >
            <div style={{ padding: "20px", flex: 1 }}>
              <h3
                style={{
                  color: "#6a1b9a",
                  fontSize: windowWidth > 768 ? "1.2rem" : "1rem",
                  fontWeight: "700",
                }}
              >
                <strong>Smart, sustainable choice</strong> <br /> Smart TV
              </h3>
              <h6
                style={{
                  color: "#6a1b9a",
                  fontWeight: "500",
                  fontSize: windowWidth > 768 ? "0.9rem" : "0.8rem",
                }}
              >
                Save money and the planet while you <br /> rent.
              </h6>
              <p
                style={{
                  color: "#4a148c",
                  fontSize: windowWidth > 768 ? "0.9rem" : "0.8rem",
                }}
              >
                Cinematic experience at home.
              </p>
            </div>
            <img
              src={Smarttv}
              alt="TV"
              style={{
                width: windowWidth > 768 ? "250px" : "180px",
                objectFit: "cover",
              }}
            />
          </div>
        </div>
      </div>

     

      {/* In the Spotlight */}
      <div
        style={{
          position: "relative",
          background: "linear-gradient(to right, #d1f1f4, #e0f7fa)",
          padding: windowWidth > 768 ? "40px 20px" : "20px 10px",
          marginTop: "15px",
        }}
      >
        <div style={{ padding: windowWidth > 768 ? "0" : "0 10px" }}>
          <h6
            style={{
              fontWeight: "500",
              marginBottom: "5px",
              color: "#222",
              fontFamily: "Times New Roman, serif",
              fontSize: windowWidth > 768 ? "1rem" : "0.9rem",
            }}
          >
            In the
          </h6>
          <h2
            style={{
              fontSize: windowWidth > 768 ? "2.8rem" : "2rem",
              fontWeight: "500",
              marginBottom: "20px",
              color: "#222",
              fontFamily: "Times New Roman, serif",
            }}
          >
            Spotlight
          </h2>
        </div>

        {windowWidth > 768 && (
          <>
            <button
              onClick={() => scroll("left")}
              style={{
                position: "absolute",
                left: "10px",
                top: "50%",
                transform: "translateY(-50%)",
                zIndex: 1,
                background: "#ffffff",
                border: "none",
                borderRadius: "50%",
                boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
                width: "40px",
                height: "40px",
                cursor: "pointer",
              }}
            >
              ‹
            </button>
            <button
              onClick={() => scroll("right")}
              style={{
                position: "absolute",
                right: "10px",
                top: "50%",
                transform: "translateY(-50%)",
                zIndex: 1,
                background: "#ffffff",
                border: "none",
                borderRadius: "50%",
                boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
                width: "40px",
                height: "40px",
                cursor: "pointer",
              }}
            >
              ›
            </button>
          </>
        )}

        <div
          ref={scrollRef}
          style={{
            display: "flex",

            overflowX: "auto",
            gap: "16px",
            paddingBottom: "10px",
            scrollBehavior: "smooth",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            "&::-webkit-scrollbar": {
              display: "none",
            },
            padding: windowWidth > 768 ? "0" : "0 10px",
          }}
        >
          <div style={spotlightCardStyle}>
            <img
              src={Dunebox}
              alt="Product 1"
              style={{
                width: "100%",
                height: windowWidth > 768 ? "230px" : "180px",
                objectFit: "cover",
              }}
            />
            <div style={{ padding: "12px" }}>
              <h4
                style={{
                  fontSize: windowWidth > 768 ? "1rem" : "0.9rem",
                  fontWeight: "600",
                  marginBottom: "8px",
                  color: "#333",
                }}
              >
                Dune Upholstered Box Storage Queen Bed in Lyon Walnut Finish 1
              </h4>
              <Typography
                style={{
                  color: "#555555",
                  fontSize: "12px",
                  fontFamily: "work sans",
                  background: "#CEEDF0",
                  margin: "0px 0px 10px",
                  padding: "6px 24px",
                  width: "70px",
                  cursor: "pointer",
                }}
                onClick={() => navigate("/furniture/fbedroom")}
              >
                Rent
              </Typography>
              
            </div>
          </div>
          <div
            style={{
              flex: "0 0 auto",
              width: windowWidth > 768 ? "350px" : "280px",
              height: windowWidth > 768 ? "350px" : "380px",
              backgroundColor: "#fff",
              borderRadius: "16px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              overflow: "hidden",
            }}
          >
            <img
              src={Mahindrascorpio}
              alt="Product 4"
              style={{ width: "100%", height: "230px", objectFit: "cover" }}
            />
            <div style={{ padding: "12px" }}>
              <h4
                style={{
                  fontSize: "1rem",
                  fontWeight: "600",
                  marginBottom: "8px",
                  color: "#333",
                }}
              >
                Mahindra Scorpio N 2018
              </h4>
              <Typography
                style={{
                  color: "#555555",
                  fontSize: "12px",
                  fontFamily: "work sans",
                  background: "#CEEDF0",
                  margin: "0px 0px 10px",
                  padding: "6px 24px",
                  width: "70px",
                }}
                onClick={() => navigate("/vehicales/vcar")}
              >
                Rent
              </Typography>
              
            </div>
          </div>

          <div
            style={{
              flex: "0 0 auto",
              width: windowWidth > 768 ? "350px" : "280px",
              height: windowWidth > 768 ? "350px" : "380px",
              backgroundColor: "#fff",
              borderRadius: "16px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              overflow: "hidden",
            }}
          >
            <img
              src={Greenembroidi}
              alt="Product 5"
              style={{ width: "100%", height: "230px", objectFit: "cover" }}
            />
            <div style={{ padding: "12px" }}>
              <h4
                style={{
                  fontSize: "1rem",
                  fontWeight: "600",
                  marginBottom: "8px",
                  color: "#333",
                }}
              >
                Indian Green Embroidered Banarasi Lehenga Set
              </h4>
              <Typography
                style={{
                  color: "#555555",
                  fontSize: "12px",
                  fontFamily: "work sans",
                  background: "#CEEDF0",
                  // margin: "0px 0px 10px",
                  padding: "6px 24px",
                  width: "70px",
                }}
                onClick={() => navigate("/clothes/cwomen")}
              >
                Rent
              </Typography>
              
            </div>
          </div>

          <div
            style={{
              flex: "0 0 auto",
              width: windowWidth > 768 ? "350px" : "280px",
              height: windowWidth > 768 ? "350px" : "380px",
              backgroundColor: "#fff",
              borderRadius: "16px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              overflow: "hidden",
            }}
          >
            <img
              src={mrg}
              alt="Product 5"
              style={{ width: "350px", height: "230px", objectFit: "cover" }}
            />
            <div style={{ padding: "12px" }}>
              <h4
                style={{
                  fontSize: "1rem",
                  fontWeight: "600",
                  marginBottom: "8px",
                  color: "#333",
                }}
              >
                Grey textured Indo Western
              </h4>
              <Typography
                style={{
                  color: "#555555",
                  fontSize: "12px",
                  fontFamily: "work sans",
                  background: "#CEEDF0",
                  margin: "0px 0px 10px",
                  padding: "6px 24px",
                  width: "70px",
                }}
                onClick={() => navigate("/clothes/cmenwear")}
              >
                Rent
              </Typography>
            </div>
          </div>

          <div
            style={{
              flex: "0 0 auto",
              width: windowWidth > 768 ? "350px" : "280px",
              height: windowWidth > 768 ? "350px" : "380px",
              backgroundColor: "#fff",
              borderRadius: "16px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              overflow: "hidden",
            }}
          >
            <img
              src={Lehengas}
              alt="Product 5"
              style={{ width: "100%", height: "230px", objectFit: "cover" }}
            />
            <div style={{ padding: "12px" }}>
              <h4
                style={{
                  fontSize: "1rem",
                  fontWeight: "600",
                  marginBottom: "8px",
                  color: "#333",
                }}
              >
                Indian Green Embroidered Banarasi Lehenga Set
              </h4>
              <Typography
                style={{
                  color: "#555555",
                  fontSize: "12px",
                  fontFamily: "work sans",
                  background: "#CEEDF0",
                  margin: "0px 0px 10px",
                  padding: "6px 24px",
                  width: "70px",
                }}
                onClick={() => navigate("/clothes/cwomen")}
              >
                Rent
              </Typography>
              {/* <div
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <span style={{ fontWeight: "600", color: "#222" }}>
                  ₹4950/-
                </span>
                <span
                  style={{
                    // textDecoration: "line-through",
                    color: "#888",
                    fontSize: "0.85rem",
                  }}
                >
                  Security Deposit: ₹6500/-
                </span>
                
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

