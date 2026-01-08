import {
  Grid,
  Card,
  CardContent,
  Typography
} from "@mui/material";
import { useLocation } from "react-router-dom";

import SchoolIcon from "@mui/icons-material/School";
import WorkIcon from "@mui/icons-material/Work";
import CompareArrowsIcon from "@mui/icons-material/CompareArrows";

const services = [
  {
    id: "admission",
    title: "Admission Guidance",
    desc:
      "We help students choose the right MBA college and specialization based on interests, scores, and career goals.",
    icon: <SchoolIcon />
  },
  {
    id: "career",
    title: "Career Counselling",
    desc:
      "Expert mentoring to understand MBA career paths, roles, industries, and long-term growth opportunities.",
    icon: <WorkIcon />
  },
  {
    id: "placements",
    title: "Placement Programs",
    desc:
      "Structured placement preparation including resume building, interview training, and recruiter connections.",
    icon: <CompareArrowsIcon />
  }
];

const Services = () => {
  const location = useLocation();

  // READ QUERY PARAM
  const query = new URLSearchParams(location.search);
  const selectedType = query.get("type");

  // FILTER SERVICES
  const filteredServices = selectedType
    ? services.filter((service) => service.id === selectedType)
    : services;

  return (
    <Grid
      container
      spacing={4}
      sx={{
        padding: "80px 40px",
        backgroundColor: "#f6f9fc",
        paddingBottom: "140px"
      }}
    >
      {/* HEADER */}
      <Grid item xs={12}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Our Services
        </Typography>
        <Typography color="text.secondary">
          End-to-end support for MBA aspirants at every stage of their journey
        </Typography>
      </Grid>

      {/* SERVICE CARDS */}
      {filteredServices.map((service) => (
        <Grid item xs={12} sm={6} md={4} key={service.id}>
          <Card
            sx={{
              height: "100%",
              borderRadius: "16px",
              boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
              transition: "0.3s",
              "&:hover": {
                transform: "translateY(-6px)",
                boxShadow: "0 16px 35px rgba(0,0,0,0.15)"
              }
            }}
          >
            <CardContent sx={{ padding: "28px" }}>
              {/* ICON */}
              <Grid
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  backgroundColor: "#1976d2",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  mb: 2
                }}
              >
                {service.icon}
              </Grid>

              <Typography variant="h6" fontWeight="bold" gutterBottom>
                {service.title}
              </Typography>

              <Typography color="text.secondary" fontSize="15px">
                {service.desc}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default Services;
