import React from "react";
import { Accordion, AccordionSummary, AccordionDetails, Typography, Container, Box, Button } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const termsSections = [
  { title: "1. User Agreement", content: "By using our platform, you agree to comply with our terms and policies." },
  { title: "2. Listing Requirements", content: "All listings must be accurate, legal, and comply with our quality standards." },
  { title: "3. Rental Responsibilities", content: "Renters and owners are responsible for keeping items safe, clean, and returned on time." },
  { title: "4. Payment Terms", content: "Payments must be made through our secure system before the rental period begins." },
  { title: "5. Cancellations & Refunds", content: "Bookings can be cancelled 24 hours before start for a full refund, subject to our policy." },
  { title: "6. Liability & Insurance", content: "Owners and renters are responsible for damages unless covered by optional insurance." },
  { title: "7. Account Termination", content: "We reserve the right to suspend or terminate accounts that violate our terms." },
  { title: "8. Contact Information", content: "For questions, contact us at pkashish818@gmail.com or call (080)-46467373." },
];

 function TermsAndConditions() {
  return (
    <Container maxWidth="md" sx={{ fontFamily: 'Arial, sans-serif', padding: '20px 0' }}>
      {/* Hero Header */}
      <Box
        sx={{
          background: 'linear-gradient(to right, #e0f7fa, #ffffff)',
          padding: '60px 20px',
          textAlign: 'center',
          borderRadius: '12px',
          marginBottom: '40px',
        }}
      >
        <Typography variant="h3" component="h1" sx={{ color: '#069BAA', fontWeight: 'bold' }}>
          Terms & Conditions
        </Typography>
        <Typography variant="body1" sx={{ color: '#555', marginTop: '10px' }}>
          Please read these terms carefully before using our platform.
        </Typography>
      </Box>

      {/* Accordion Sections */}
      {termsSections.map((section, index) => (
        <Accordion key={index} sx={{ marginBottom: '15px' }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="h6" sx={{ color: '#069BAA' }}>{section.title}</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography sx={{ color: '#444' }}>{section.content}</Typography>
          </AccordionDetails>
        </Accordion>
      ))}

      {/* Bottom CTA */}
      <Box
        sx={{
          backgroundColor: '#f1f1f1',
          padding: '30px',
          borderRadius: '12px',
          textAlign: 'center',
          marginTop: '40px',
        }}
      >
        <Typography variant="body1" sx={{ marginBottom: '20px' }}>
          By using this site, you agree to these terms.
        </Typography>
        <Button variant="contained" sx={{ backgroundColor: '#069BAA' }}>
          I Agree
        </Button>
      </Box>
    </Container>
  );
}
export default TermsAndConditions