import React from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
  Container,
  Paper,
  Divider,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";

function PrivacyPolicy() {
  return (
    <Container maxWidth="md" sx={{ py: 6, }}>
      {/* Hero Section */}
      <Box
        sx={{
          textAlign: "center",
          mb: 4,
          p: 3,
          background: "linear-gradient(to right, #e0f7fa, #ffffff)",
          borderRadius: 2,
        }}
      >
        <LockOutlinedIcon sx={{ fontSize: 50, color: "#069BAA" }} />
        <Typography variant="h3" gutterBottom>
          Privacy Policy
        </Typography>
        <Typography variant="subtitle1">
          Your privacy matters. Learn how we protect and handle your personal data.
        </Typography>
      </Box>

      {/* Accordions */}
      <Paper elevation={3} sx={{ p: 2 }}>
        {[
          {
            title: "1. Information We Collect",
            content:
              "We collect personal information such as your name, email, phone number, and address. We also gather location data and transaction details to facilitate rentals.",
          },
          {
            title: "2. How We Use Your Information",
            content:
              "Your data is used to process bookings, manage your account, improve our services, and ensure security.",
          },
          {
            title: "3. Sharing of Data",
            content:
              "We only share your data with trusted partners for payment processing and delivery services. We do not sell your data.",
          },
          {
            title: "4. Cookies & Tracking",
            content:
              "We use cookies to enhance your experience, understand usage patterns, and deliver relevant content. You can manage your cookie settings.",
          },
          {
            title: "5. Your Rights & Choices",
            content:
              "You have the right to access, edit, or delete your data. You can also opt-out of promotional communications.",
          },
          {
            title: "6. Data Retention",
            content:
              "We retain your data as long as your account is active. Upon request, we securely delete your data.",
          },
          {
            title: "7. Policy Updates",
            content:
              "We may update this policy occasionally. Any major changes will be communicated via email. Last updated: May 2025.",
          },
        ].map((section, index) => (
          <Accordion key={index}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="h6">{section.title}</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography variant="body2" color="text.secondary">
                {section.content}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Paper>

      {/* Contact Section */}
      <Box textAlign="center" mt={5}>
        <Divider sx={{ my: 3 }} />
        <Typography variant="h6" gutterBottom>
          Questions or Concerns?
        </Typography>
        <Typography variant="body2">
          Email us at <strong>pkashish818@gmail.com</strong> or call <strong>8866362168</strong>
        </Typography>
      </Box>
    </Container>
  );
}

export default PrivacyPolicy;
