// src/components/GardeningDetail.js
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { db } from "../Config/Firebase-config";
import { doc, getDoc } from "firebase/firestore";
import { Container, Typography } from "@mui/material";

const GardeningDetail = () => {
  const { id } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    const fetchItem = async () => {
      const ref = doc(db, "gardening", id);
      const docSnap = await getDoc(ref);
      if (docSnap.exists()) {
        setItem(docSnap.data());
      }
    };
    fetchItem();
  }, [id]);

  if (!item)
    return (
      <Typography sx={{ mt: 10, textAlign: "center" }}>Loading...</Typography>
    );

  const chipStyle = {
    display: "inline-block",
    padding: "6px 14px",
    backgroundColor: "#f0f0f0",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: "500",
  };

  return (
    <Container sx={{ mt: 10 }}>
      <div className="responsive-detail-container">
        {/* Left Image Section */}
        <div className="left-section">
          {item.image && (
            <img
              src={item.image}
              alt={item.brandModel || "Tool"}
              className="detail-image"
            />
          )}
          <div>
            <h3 className="tool-type-heading">{item.tooltype || "Tool"}</h3>
            <p className="tool-type-desc">{item.itemdescription}</p>
          </div>
        </div>

        {/* Right Details Section */}
        <div className="right-section">
          <div>
            <h2 className="detail-title">{item.brandModel || "Gardening Tool"}</h2>
            <p className="detail-desc">{item.description}</p>

            <div className="detail-info">
              <p>
                <strong>Power Source:</strong> {item.powersource || "N/A"}
              </p>
              <p>
                <strong>Voltage & Amps:</strong> {item.voltageAmps || "N/A"}
              </p>
              <p>
                <strong>Battery Health:</strong> {item.batteryHealth || "N/A"}
              </p>
              <p>
                <strong>Accessories:</strong> {item.accessories || "N/A"}
              </p>
              <p>
                <strong>Location:</strong> {item.location || "N/A"}
              </p>
              <p>
                <strong>Rent:</strong> ₹{item.rent || "N/A"} / day
              </p>
            </div>

            <div className="chip-wrapper">
              {item.deliveryOptions?.pickup && <span style={chipStyle}>Pickup</span>}
              {item.deliveryOptions?.courier && <span style={chipStyle}>Courier</span>}
              {item.deliveryOptions?.ownerDelivery && (
                <span style={chipStyle}>Owner Delivery</span>
              )}
              {item.securityDeposit && (
                <span
                  style={{
                    ...chipStyle,
                    backgroundColor: "#f0ad4e",
                    color: "white",
                  }}
                >
                  Security Deposit Required
                </span>
              )}
            </div>
          </div>

          {/* Add to Cart Button */}
          <div style={{ marginTop: "30px" }}>
            <button className="add-to-cart-btn">Add to Cart</button>
          </div>
        </div>
      </div>

      {/* Embedded Responsive CSS */}
      <style>{`
        .responsive-detail-container {
          display: flex;
          flex-direction: row;
          gap: 40px;
          max-width: 1100px;
          margin: 0 auto;
          background-color: #ffffff;
          border-radius: 16px;
          padding: 30px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
        }

        .left-section {
          flex: 1;
        }

        .detail-image {
          height: 320px;
          width: 100%;
          object-fit: cover;
          border-radius: 12px;
          margin-bottom: 16px;
        }

        .tool-type-heading {
          margin: 0 0 8px;
          font-size: 18px;
          font-weight: 600;
        }

        .tool-type-desc {
          font-size: 14px;
          color: #555;
        }

        .right-section {
          flex: 1.2;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .detail-title {
          margin-bottom: 12px;
          font-size: 24px;
        }

        .detail-desc {
          font-size: 15px;
          color: #666;
          line-height: 1.6;
        }

        .detail-info {
          margin-top: 20px;
          font-size: 14px;
          line-height: 1.8;
          color: #444;
        }

        .chip-wrapper {
          margin-top: 25px;
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }

        .add-to-cart-btn {
          background-color: #008cba;
          color: white;
          padding: 14px 28px;
          border: none;
          border-radius: 8px;
          font-size: 16px;
          font-weight: bold;
          cursor: pointer;
          width: 100%;
          transition: all 0.3s ease;
        }

        .add-to-cart-btn:hover {
          background-color: white;
          color: #008cba;
          border: 2px solid #008cba;
        }

        @media (max-width: 900px) {
          .responsive-detail-container {
            flex-direction: column;
            padding: 20px;
          }

          .right-section {
            margin-top: 20px;
          }

          .detail-image {
            height: auto;
          }
        }
      `}</style>
    </Container>
  );
};

export default GardeningDetail;
