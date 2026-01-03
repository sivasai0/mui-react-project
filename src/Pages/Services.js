import {
  Grid,
  Card,
  CardContent,
  Typography
} from "@mui/material";

import SchoolIcon from "@mui/icons-material/School";
import WorkIcon from "@mui/icons-material/Work";
import CompareArrowsIcon from "@mui/icons-material/CompareArrows";
import DescriptionIcon from "@mui/icons-material/Description";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";

const services = [
  {
    title: "Admission Guidance",
    desc:
      "We help students choose the right college and course based on interests, marks, and career goals.",
    icon: <SchoolIcon />
  },
  {
    title: "Career Counselling",
    desc:
      "Expert guidance to understand career options and plan a successful future.",
    icon: <WorkIcon />
  },
  {
    title: "College Comparisons",
    desc:
      "Compare colleges, fees, placements, and rankings to make informed decisions.",
    icon: <CompareArrowsIcon />
  },
  {
    title: "Application Support",
    desc:
      "Complete assistance with forms, documents, and admission procedures.",
    icon: <DescriptionIcon />
  },
  {
    title: "Scholarship Assistance",
    desc:
      "Explore scholarships and financial aid options to reduce education costs.",
    icon: <MonetizationOnIcon />
  },
  {
    title: "Post-Admission Support",
    desc:
      "Continuous guidance even after admission for academics and campus life.",
    icon: <SupportAgentIcon />
  }
];

const Services = () => {
  return (
    <Grid
      container
      spacing={4}
      sx={{
        padding: "60px 40px",
        backgroundColor: "#f6f9fc",
        paddingBottom: "120px"
      }}
    >
      {/* HEADER */}
      <Grid item xs={12}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Our Services
        </Typography>
        <Typography color="text.secondary">
          We support students at every step of their education journey
        </Typography>
      </Grid>

      {/* SERVICE CARDS */}
      {services.map((service, index) => (
        <Grid item xs={12} sm={6} md={4} key={index}>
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
