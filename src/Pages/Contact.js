import React, { useState } from "react";
import {
  Box,
  TextField,
  Typography,
  Button,
  Grid,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { Snackbar, Alert } from "@mui/material";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [errors, setErrors] = useState({});

  // State to control which FAQ panel is expanded
  const [expanded, setExpanded] = useState(false);

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  const validateForm = () => {
    let newErrors = {};

    if (!form.name.trim()) newErrors.name = "Full Name is required";

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(form.phone)) {
      newErrors.phone = "Enter 10 digit phone number";
    }

    if (!form.message.trim()) newErrors.message = "Message is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setOpenSnackbar(true);

    setForm({
      name: "",
      email: "",
      phone: "",
      message: "",
    });

    setErrors({});
  };

  const handleFormChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <Box sx={{ px: { md: 4 }, paddingTop: { md: "80px", xs: "100px" } }}>
      {/* FAQ + Form side by side */}
      <Grid container spacing={4} sx={{ m: { xs: 1.2 } }}>
        {/* FAQ */}
        <Grid item xs={12} md={6}>
          <Typography variant="h5" sx={{ mb: 2, fontWeight: "bold" }}>
            Frequently Asked Questions
          </Typography>

          <Accordion
            expanded={expanded === "panel1"}
            onChange={handleChange("panel1")}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography>How can I apply for admission?</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography>
                You can apply online through the college admission portal or
                visit the campus directly.
              </Typography>
            </AccordionDetails>
          </Accordion>

          <Accordion
            expanded={expanded === "panel2"}
            onChange={handleChange("panel2")}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography>Do you offer placement support?</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography>
                Yes, top companies visit the campus every year for placements.
              </Typography>
            </AccordionDetails>
          </Accordion>

          <Accordion
            expanded={expanded === "panel3"}
            onChange={handleChange("panel3")}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography>What are the hostel facilities?</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography>
                We provide separate hostels for boys and girls with food and
                Wi-Fi.
              </Typography>
            </AccordionDetails>
          </Accordion>
          <Accordion
            expanded={expanded === "panel4"}
            onChange={handleChange("panel4")}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography>
                What documents are required for admission?
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography>
                You need academic mark sheets, transfer certificate, ID proof,
                and passport-size photographs.
              </Typography>
            </AccordionDetails>
          </Accordion>

          <Accordion
            expanded={expanded === "panel5"}
            onChange={handleChange("panel5")}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography>Is there any entrance exam for admission?</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography>
                Some courses require an entrance test, while others are based on
                merit.
              </Typography>
            </AccordionDetails>
          </Accordion>

          <Accordion
            expanded={expanded === "panel6"}
            onChange={handleChange("panel6")}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography>Are scholarships available for students?</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography>
                Yes, merit-based and government scholarships are available for
                eligible students.
              </Typography>
            </AccordionDetails>
          </Accordion>
        </Grid>

        {/* Contact Form */}
        <Grid item xs={12} md={6}>
          <Typography
            variant="h5"
            sx={{ mb: 2, fontWeight: "bold", textAlign: "center" }}
          >
            Send Us a Message
          </Typography>

          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
              width: { md: "90%", xs: "80vw", sm: "90vw" },
              paddingLeft: { xs: "30px", sm: 2 },
            }}
          >
            <TextField
              label="Full Name"
              name="name"
              value={form.name}
              onChange={handleFormChange}
              fullWidth
              error={Boolean(errors.name)}
              helperText={errors.name}
            />
            <TextField
              label="Email Address"
              name="email"
              value={form.email}
              onChange={handleFormChange}
              fullWidth
              error={Boolean(errors.email)}
              helperText={errors.email}
            />
            <TextField
              label="Phone Number"
              name="phone"
              value={form.phone}
              onChange={handleFormChange}
              fullWidth
              error={Boolean(errors.phone)}
              helperText={errors.phone}
            />
            <TextField
              label="Message"
              name="message"
              value={form.message}
              onChange={handleFormChange}
              fullWidth
              multiline
              rows={4}
              error={Boolean(errors.message)}
              helperText={errors.message}
            />

            <Button
              variant="contained"
              sx={{ mt: 2, padding: "10px 20px", fontWeight: "bold" }}
              type="submit"
            >
              Submit
            </Button>
          </Box>
        </Grid>
      </Grid>
      <Snackbar
        open={openSnackbar}
        autoHideDuration={3000}
        onClose={() => setOpenSnackbar(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          severity="success"
          sx={{
            width: { xs: "90vw", sm: "400px", md: "50px" },
            fontSize: "16px",
            padding: "16px 24px",
          }}
        >
          Message sent successfully!
        </Alert>
      </Snackbar>
      <Box sx={{ mt: 6, width: "100%" }}>
        <iframe
          title="College Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3245.3977000068135!2d77.56768787411993!3d12.946133515438031!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae15eb1e779041%3A0xeaf1f608433aec66!2sGetMyCollege!5e1!3m2!1sen!2sin!4v1766144866877!5m2!1sen!2sin"
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </Box>
    </Box>
  );
}