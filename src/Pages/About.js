import { Grid, Button, Dialog, Box } from "@mui/material";
import { useState } from "react";
import aboutImg from "../Assets/about.png";
import aboutImg1 from "../Assets/about1.png";


const About = () => {
  const [open, setOpen] = useState(false);

  return (
    <Grid container spacing={6} sx={{ padding: "60px" }}>

      {/* ===== TOP SECTION (TEXT LEFT, IMAGE RIGHT) ===== */}
      <Grid container spacing={4} alignItems="center">
        <Grid item xs={12} md={6}>
          <h1>About Us</h1>
          <p>
            Our institution is dedicated to helping students achieve their
            academic and career goals through quality education. We focus on
            experienced faculty, modern infrastructure, and practical learning.
          </p>

          <Button
            variant="contained"
            sx={{ mt: 2 }}
            onClick={() => setOpen(true)}
          >
            Read More
          </Button>
        </Grid>

        <Grid item xs={12} md={6}>
          <img
            src={aboutImg}
            alt="About"
            style={{ width: "100%", height: "300px", objectFit: "contain" }}
          />
        </Grid>
      </Grid>

      {/* ===== BOTTOM SECTION (IMAGE LEFT, TEXT RIGHT) ===== */}
      <Grid container spacing={4} alignItems="center">
        <Grid item xs={12} md={6}>
          <img
            src={aboutImg1}
            alt="Why Choose Us"
            style={{ width: "60%", height: "400px", objectFit: "contain" }}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <h2>Why Choose Us</h2>
          <p>
            We guide students at every stage - from choosing the right college
            to admission and scholarships. Our expert counselling ensures clarity,
            confidence, and successful career planning.
          </p>
        </Grid>
      </Grid>

      {/* ===== POPUP MODAL ===== */}
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <Box sx={{ p: 3 }}>
          <h3>More About Our Institution</h3>
          <p>
            We provide student-focused education with experienced faculty,
            modern infrastructure, and industry-aligned programs.
          </p>
          <p>
            Our mission is to support students academically and professionally
            through continuous guidance and mentorship.
          </p>

          <Box sx={{ textAlign: "right", mt: 2 }}>
            <Button variant="contained" onClick={() => setOpen(false)}>
              Close
            </Button>
          </Box>
        </Box>
      </Dialog>

    </Grid>
  );
};

export default About;
