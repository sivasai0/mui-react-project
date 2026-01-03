import React, { useState } from "react";
import { Grid, Button, Menu, MenuItem, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";
import Logo from "../Assets/Logo.png";

const Header = () => {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleNavigate = (path) => {
    navigate(path);
    handleClose();
  };

  return (
    <Box
      sx={{
        backgroundColor: "#ffffff",
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
        position: "sticky",
        top: 0,
        zIndex: 1000
      }}
    >
      <Grid container alignItems="center" sx={{ padding: "12px 40px" }}>

        {/* LOGO */}
        <Grid item xs={12} sm={4} md={2}>
          <img
            src={Logo}
            alt="Logo"
            style={{ width: 65, height: 70, cursor: "pointer" }}
            onClick={() => navigate("/")}
          />
        </Grid>

        {/* NAVIGATION */}
        <Grid
          item
          xs={12}
          sm={6}
          md={8}
          display="flex"
          justifyContent="center"
          alignItems="center"
          gap={5}
        >
          {["Home", "Colleges", "About",].map((item) => (
            <Button
              key={item}
              onClick={() => navigate(`/${item.toLowerCase()}`)}
              sx={{
                color: "#0a2540",
                fontWeight: 600,
                fontSize: "15px",
                textTransform: "none",
                "&:hover": {
                  color: "#1976d2",
                  backgroundColor: "transparent"
                }
              }}
            >
              {item}
            </Button>
          ))}

          {/* SERVICES DROPDOWN */}
          <Button
            onMouseEnter={handleOpen}
            sx={{
              color: "#0a2540",
              fontWeight: 600,
              fontSize: "15px",
              textTransform: "none",
              "&:hover": {
                color: "#1976d2",
                backgroundColor: "transparent"
              }
            }}
          >
            Services
          </Button>

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleClose}
            MenuListProps={{
              onMouseLeave: handleClose
            }}
            sx={{
              mt: 1
            }}
          >
            <MenuItem onClick={() => handleNavigate("/services")}>
              Admission Guidance
            </MenuItem>
            <MenuItem onClick={() => handleNavigate("/services")}>
              Career Counselling
            </MenuItem>
            <MenuItem onClick={() => handleNavigate("/services")}>
              College Comparisons
            </MenuItem>
            <MenuItem onClick={() => handleNavigate("/services")}>
              Application Support
            </MenuItem>
            <MenuItem onClick={() => handleNavigate("/services")}>
              Scholarship Assistance
            </MenuItem>
            <MenuItem onClick={() => handleNavigate("/services")}>
              Post-Admission Support
            </MenuItem>
          </Menu>

          {/* CONTACT BUTTON */}
          <Button
            onClick={() => navigate("/contact")}
            sx={{
              color: "#0a2540",
              fontWeight: 600,
              fontSize: "15px",
              textTransform: "none",
              "&:hover": {
                color: "#1976d2",
                backgroundColor: "transparent"
              }
            }}
          >
            Contact
          </Button>
        </Grid>

        {/* SIGNUP BUTTON */}
        <Grid item xs={12} sm={2} md={2} display="flex" justifyContent="flex-end">
          <Button
            variant="contained"
            onClick={() => navigate("/signup")}
            sx={{
              textTransform: "none",
              fontWeight: 600,
              padding: "8px 22px",
              borderRadius: "8px"
            }}
          >
            Signup
          </Button>
        </Grid>

      </Grid>
    </Box>
  );
};

export default Header;
