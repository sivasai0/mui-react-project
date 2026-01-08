import React, { useState } from "react";
import {
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Button,
  TextField
} from "@mui/material";

/* IMAGES */
import ISB from "../Assets/ISB.png";
import XLRI from "../Assets/XLRI.png";
import SPJIMR from "../Assets/SPJIMR.png";
import MDI from "../Assets/MDI.png";
import NMIMS from "../Assets/NMIMS.png";
import SIBM from "../Assets/SIBM.png";
import JBIMS from "../Assets/JBIMS.png";
import TISS from "../Assets/TISS.png";
import GLIM from "../Assets/GLIM.png";
import IMT from "../Assets/IMT.png";
import FORE from "../Assets/FORE.png";
import AMITY from "../Assets/Amity.png";

/* COLLEGE DATA */
const colleges = [
  {
    id: 1,
    name: "Indian School of Business (ISB)",
    university: "Indian School of Business",
    location: "Hyderabad, Telangana",
    image: ISB,
    fees: "₹35 Lakhs",
    rating: "4.8"
  },
  {
    id: 2,
    name: "XLRI – Xavier School of Management",
    university: "Xavier School of Management (XLRI)",
    location: "Jamshedpur, Jharkhand",
    image: XLRI,
    fees: "₹25 Lakhs",
    rating: "4.7"
  },
  {
    id: 3,
    name: "SP Jain Institute of Management & Research",
    university: "SP Jain Institute of Management & Research",
    location: "Mumbai, Maharashtra",
    image: SPJIMR,
    fees: "₹22 Lakhs",
    rating: "4.6"
  },
  {
    id: 4,
    name: "Management Development Institute (MDI)",
    university: "Management Development Institute",
    location: "Gurugram, Haryana",
    image: MDI,
    fees: "₹23 Lakhs",
    rating: "4.5"
  },
  {
    id: 5,
    name: "NMIMS School of Business Management",
    university: "NMIMS (Deemed-to-be University)",
    location: "Mumbai, Maharashtra",
    image: NMIMS,
    fees: "₹21 Lakhs",
    rating: "4.4"
  },
  {
    id: 6,
    name: "Symbiosis Institute of Business Management (SIBM)",
    university: "Symbiosis International (Deemed University)",
    location: "Pune, Maharashtra",
    image: SIBM,
    fees: "₹20 Lakhs",
    rating: "4.4"
  },
  {
    id: 7,
    name: "Jamnalal Bajaj Institute of Management Studies (JBIMS)",
    university: "University of Mumbai",
    location: "Mumbai, Maharashtra",
    image: JBIMS,
    fees: "₹18 Lakhs",
    rating: "4.6"
  },
  {
    id: 8,
    name: "Tata Institute of Social Sciences (TISS)",
    university: "Tata Institute of Social Sciences",
    location: "Mumbai, Maharashtra",
    image: TISS,
    fees: "₹14 Lakhs",
    rating: "4.5"
  },
  {
    id: 9,
    name: "Great Lakes Institute of Management",
    university: "Great Lakes Institute of Management",
    location: "Chennai, Tamil Nadu",
    image: GLIM,
    fees: "₹19 Lakhs",
    rating: "4.3"
  },
  {
    id: 10,
    name: "IMT – Institute of Management Technology",
    university: "Institute of Management Technology",
    location: "Ghaziabad, Uttar Pradesh",
    image: IMT,
    fees: "₹20 Lakhs",
    rating: "4.2"
  },
  {
    id: 11,
    name: "FORE School of Management",
    university: "FORE School of Management",
    location: "New Delhi, Delhi",
    image: FORE,
    fees: "₹16 Lakhs",
    rating: "4.1"
  },
  {
    id: 12,
    name: "Amity Business School",
    university: "Amity University",
    location: "Noida, Uttar Pradesh",
    image: AMITY,
    fees: "₹15 Lakhs",
    rating: "4.0"
  }
];

const Colleges = () => {
  const [search, setSearch] = useState("");

  const filteredColleges = colleges.filter((college) =>
    college.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Grid container spacing={4} sx={{ padding: "40px" }}>

      {/* SEARCH BAR */}
      <Grid item xs={12}>
        <TextField
          fullWidth
          placeholder="Search Colleges"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </Grid>

      {/* COLLEGE CARDS */}
      {filteredColleges.map((college) => (
        <Grid item xs={12} sm={6} md={4} key={college.id}>
          <Card
            sx={{
              height: "100%",
              display: "flex",
              flexDirection: "column"
            }}
          >
            <CardMedia
              component="img"
              height="160"
              image={college.image}
              alt={college.name}
            />

            <CardContent sx={{ flexGrow: 1 }}>
              <h3>{college.name}</h3>
              <p><b>{college.university}</b></p>
              <p>📍 {college.location}</p>
              <p>💰 Fees: {college.fees}</p>
              <p>⭐ Rating: {college.rating}</p>
            </CardContent>

            <CardActions sx={{ gap: 2, padding: "16px" }}>
              <Button variant="outlined" fullWidth href="https://www.getmycollege.com/" target="_blank">
                Scholarship
              </Button>
              <Button variant="contained" fullWidth href="https://www.getmycollege.com/" target="_blank">
                Apply Now
              </Button>
            </CardActions>

          </Card>
        </Grid>
      ))}

    </Grid>
  );
};

export default Colleges;
