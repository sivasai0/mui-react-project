import React from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Chip
} from "@mui/material";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

/* ================= MBA PLACEMENT DATA ================= */
const mbaPlacements = [
  {
    college: "ISB",
    avgPackage: 34,
    highestPackage: 72,
    recruiters: ["McKinsey", "BCG", "Amazon", "Google"]
  },
  {
    college: "XLRI",
    avgPackage: 30,
    highestPackage: 60,
    recruiters: ["Deloitte", "Accenture", "PwC"]
  },
  {
    college: "SPJIMR",
    avgPackage: 28,
    highestPackage: 58,
    recruiters: ["KPMG", "EY", "Infosys"]
  },
  {
    college: "MDI",
    avgPackage: 26,
    highestPackage: 50,
    recruiters: ["Amazon", "Flipkart", "TCS"]
  },
  {
    college: "NMIMS",
    avgPackage: 22,
    highestPackage: 45,
    recruiters: ["ICICI", "HDFC", "Axis Bank"]
  },
  {
    college: "SIBM",
    avgPackage: 21,
    highestPackage: 44,
    recruiters: ["Reliance", "Wipro", "Capgemini"]
  }
];

const recruiters = [
  {
    name: "Infosys",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Infosys_logo.svg/2560px-Infosys_logo.svg.png",
  },
  {
    name: "TCS",
    logo: "https://i.pinimg.com/736x/aa/a2/45/aaa245759726ab04e968b9bff4981a52.jpg",
  },
  {
    name: "Wipro",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Wipro_Primary_Logo_Color_RGB.svg/1200px-Wipro_Primary_Logo_Color_RGB.svg.png",
  },
  {
    name: "Accenture",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqVYHKeBmM8N9YMgEUTvLiiZ-ctm4vq7XAKg&s",
  },
  {
    name: "Capgemini",
    logo: "https://download.logo.wine/logo/Capgemini/Capgemini-Logo.wine.png",
  },
  {
    name: "Amazon",
    logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
  },
  {
    name: "Google",
    logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
  },
  {
    name: "IBM",
    logo: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
  },
];

const Placement = () => {
  return (
    <Box sx={{ px: { xs: 2, md: 6 }, py: 6 }}>

      {/* ===== TITLE ===== */}
      <Typography variant="h4" fontWeight="bold" textAlign="center">
        MBA Placement Comparison
      </Typography>

      <Typography
        textAlign="center"
        color="text.secondary"
        mb={5}
      >
        Average placement packages across top MBA colleges in India
      </Typography>

      {/* ===== BAR CHART ===== */}
      <Box sx={{ width: "100%", height: 350 }}>
        <ResponsiveContainer>
          <BarChart data={mbaPlacements}>
            <XAxis dataKey="college" />
            <YAxis unit=" LPA" />
            <Tooltip />
            <Bar
              dataKey="avgPackage"
              fill="#1976d2"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </Box>

      {/* ===== COLLEGE CARDS ===== */}
      <Grid container spacing={4} mt={4}>
        {mbaPlacements.map((item) => (
          <Grid item xs={12} sm={6} md={4} key={item.college}>
            <Card
              sx={{
                borderRadius: 3,
                boxShadow: 3,
                height: "100%",
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: 6
                }
              }}
            >
              <CardContent>
                <Typography variant="h6" fontWeight="bold">
                  {item.college}
                </Typography>

                <Typography mt={1}>
                  💼 Avg Package: <b>{item.avgPackage} LPA</b>
                </Typography>

                <Typography>
                  🚀 Highest Package: <b>{item.highestPackage} LPA</b>
                </Typography>

                <Box mt={2}>
                  {item.recruiters.map((company) => (
                    <Chip
                      key={company}
                      label={company}
                      size="small"
                      color="primary"
                      variant="outlined"
                      sx={{ mr: 1, mb: 1 }}
                    />
                  ))}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* ===== TOP RECRUITERS ===== */}
      <Box mt={8}>
        <Typography
          variant="h4"
          fontWeight="bold"
          textAlign="center"
          mb={4}
        >
          Top MBA Recruiters
        </Typography>

        <Grid container spacing={3} justifyContent="center">
          {recruiters.map((company) => (
            <Grid item xs={6} sm={4} md={3} lg={2} key={company.name}>
              <Box
                sx={{
                  p: 2,
                  borderRadius: 3,
                  boxShadow: 3,
                  height: 100,
                  background: "white",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  transition: "0.3s",
                  "&:hover": {
                    transform: "scale(1.08)",
                    boxShadow: 6
                  }
                }}
              >
                <img
                  src={company.logo}
                  alt={company.name}
                  style={{
                    width: "100%",
                    maxHeight: 60,
                    objectFit: "contain"
                  }}
                />
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* ===== FOOT NOTE ===== */}
      <Typography
        textAlign="center"
        color="text.secondary"
        mt={6}
        fontSize={14}
      >
        * Placement figures vary by specialization, experience, and student profile
      </Typography>

    </Box>
  );
};

export default Placement;