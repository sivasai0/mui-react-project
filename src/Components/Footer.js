import { Box, Grid } from "@mui/material";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <Box sx={{ backgroundColor: "Skyblue", color: "white", p: 3, padding: "20px" }}>

      <Grid container spacing={2}>

        <Grid item xs={12} md={4}>
          <h3>INSPIRE</h3>
          <p>Empowering students through education.</p>
        </Grid>

        <Grid item xs={12} md={4}>
          <h3>Quick Links</h3>

          <Link to="/" style={linkStyle}>Home</Link><br />
          <Link to="/colleges" style={linkStyle}>Colleges</Link><br />
          <Link to="/about" style={linkStyle}>About</Link><br />
          <Link to="/services" style={linkStyle}>Services</Link><br />
          <Link to="/placements" style={linkStyle}>Placements</Link>
        </Grid>

        <Grid item xs={12} md={4}>
          <h3>Contact</h3>
          <p>Email: info@college.com</p>
          <p>Phone: +91 98765 43210</p>
        </Grid>

      </Grid>

      <p style={{ textAlign: "center", marginTop: 20 }}>
        © 2025 Inspire College
      </p>
    </Box>
  );
};

const linkStyle = {
  color: "white",
  textDecoration: "none",
};

export default Footer;
