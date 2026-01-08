import {
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Button,
  Grid
} from "@mui/material";
import { useNavigate } from "react-router-dom";

import college from "../Assets/ISB.png";
import college2 from "../Assets/XLRI.png";
import college3 from "../Assets/SPJIMR.png";
import college4 from "../Assets/MDI.png";
import college5 from "../Assets/NMIMS.png";
import college6 from "../Assets/SIBM.png";

const RandomCard = () => {
  const navigate = useNavigate();

  return (
    <Grid container spacing={4} justifyContent="center" sx={{ padding: "40px" }}>
      
      {/* CARD TEMPLATE */}
      {[
        {
          img: college,
          title: "Indian School of Business (ISB)",
          uni: "Indian School of Business",
          loc: "Hyderabad, Telangana"
        },
        {
          img: college2,
          title: "XLRI – Xavier School of Management",
          uni: "Xavier School of Management (XLRI)",
          loc: "Jamshedpur, Jharkhand"
        },
        {
          img: college3,
          title: "SP Jain Institute of Management & Research",
          uni: "SP Jain Institute of Management & Research",
          loc: "Mumbai, Maharashtra"
        },
        {
          img: college4,
          title: "Management Development Institute (MDI)",
          uni: "Management Development Institute",
          loc: "Gurgaon, Haryana"
        },
        {
          img: college5,
          title: "NMIMS School of Business Management",
          uni: "NMIMS (Deemed-to-be University)",
          loc: "Mumbai, Maharashtra"
        },
        {
          img: college6,
          title: "Symbiosis Institute of Business Management (SIBM)",
          uni: "Symbiosis International (Deemed University)",
          loc: "Pune, Maharashtra"
        }
      ].map((item, index) => (
        <Grid item xs={12} sm={6} md={4} key={index} display="flex">
          <Card
            sx={{
              width: 320,
              display: "flex",
              flexDirection: "column"
            }}
          >
            <CardMedia component="img" height="160" image={item.img} />

            <CardContent sx={{ flexGrow: 1 }}>
              <h3>{item.title}</h3>
              <p><b>{item.uni}</b></p>
              <p>📍 {item.loc}</p>
            </CardContent>

            <CardActions sx={{ gap: 2, padding: "16px" }}>
              <Button
                variant="outlined"
                fullWidth
                href="https://www.getmycollege.com/"
                target="_blank"
              >
                Scholarship
              </Button>
              <Button
                variant="contained"
                fullWidth
                href="https://www.getmycollege.com/"
                target="_blank"
              >
                Apply Now
              </Button>
            </CardActions>
          </Card>
        </Grid>
      ))}

      {/* EXPLORE MORE */}
      <Grid item xs={12} textAlign="center">
        <Button
          variant="contained"
          sx={{ mt: 4 }}
          onClick={() => navigate("/colleges")}
        >
          Explore More Colleges
        </Button>
      </Grid>

    </Grid>
  );
};

export default RandomCard;
