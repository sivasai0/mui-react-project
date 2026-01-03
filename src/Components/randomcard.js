import {
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Button,
  Grid
} from "@mui/material";
import { useNavigate } from 'react-router-dom';

import college from "../Assets/ISB.png";
import college2 from "../Assets/XLRI.png";
import college3 from "../Assets/SPJIMR.png";
import college4 from "../Assets/MDI.png";
import college5 from "../Assets/NMIMS.png";
import college6 from "../Assets/SIBM.png";


const RandomCard = () => {
  const navigate = useNavigate();
  return (
    <Grid
      container
      spacing={4}
      justifyContent="center"
      sx={{ padding: "40px" }}
    >
      {/* CARD 1 */}
      <Grid item xs={12} sm={6} md={4} display="flex" justifyContent="center">
        <Card sx={{ width: 320 }}>
          <CardMedia
            component="img"
            height="160"
            image={college}
            alt="ISB"
          />

          <CardContent>
            <h3>Indian School of Business (ISB)</h3>
            <p>University/Institute: Indian School of Business</p>
            <p>Location: Hyderabad, Telangana</p>
          </CardContent>

          <CardActions sx={{ gap: 2, padding: "16px" }}>
            <Button variant="outlined" fullWidth href="https://www.getmycollege.com/" target="_blank">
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

      {/* CARD 2 */}
      <Grid item xs={12} sm={6} md={4} display="flex" justifyContent="center">
        <Card sx={{ width: 320 }}>
          <CardMedia
            component="img"
            height="160"
            image={college2}
            alt="XLRI Jamshedpur"
          />

          <CardContent>
            <h3>XLRI : Xavier School of Management</h3>
            <p>University/Institute: Xavier School of Management (XLRI)</p>
            <p>Location: Jamshedpur, Jharkhand</p>
          </CardContent>

          <CardActions sx={{ gap: 2, padding: "16px" }}>
            <Button variant="outlined" fullWidth href="https://www.getmycollege.com/" target="_blank">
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

      {/* CARD 3 */}
      <Grid item xs={12} sm={6} md={4} display="flex" justifyContent="center">
        <Card sx={{ width: 320 }}>
          <CardMedia
            component="img"
            height="160"
            image={college3}
            alt="SPJIMR"
          />

          <CardContent>
            <h3>SP Jain Institute of Management & Research (SPJIMR)</h3>
            <p>University/Institute: SP Jain Institute of Management & Research</p>
            <p>Location: Mumbai, Maharashtra</p>
          </CardContent>

          <CardActions sx={{ gap: 2, padding: "16px" }}>
            <Button variant="outlined" fullWidth href="https://www.getmycollege.com/" target="_blank">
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

      {/* CARD 4 */}
      <Grid item xs={12} sm={6} md={4} display="flex" justifyContent="center">
        <Card sx={{ width: 320 }}>
          <CardMedia
            component="img"
            height="160"
            image={college4}
            alt="MDI"
          />

          <CardContent>
            <h3>Management Development Institute (MDI)</h3>
            <p>University/Institute: Management Development Institute</p>
            <p>Location: Gurgaon, Haryana</p>
          </CardContent>

          <CardActions sx={{ gap: 2, padding: "16px" }}>
            <Button variant="outlined" fullWidth href="https://www.getmycollege.com/" target="_blank">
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

      {/* CARD 5 */}
      <Grid item xs={12} sm={6} md={4} display="flex" justifyContent="center">
        <Card sx={{ width: 320 }}>
          <CardMedia
            component="img"
            height="160"
            image={college5}
            alt="NMIMS"
          />

          <CardContent>
            <h3>NMIMS School of Business Management</h3>
            <p>University: NMIMS (Deemed-to-be University)</p>
            <p>Location: Mumbai, Maharashtra</p>
          </CardContent>

          <CardActions sx={{ gap: 2, padding: "16px" }}>
            <Button variant="outlined" fullWidth href="https://www.getmycollege.com/" target="_blank">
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

      {/* CARD 6 */}
      <Grid item xs={12} sm={6} md={4} display="flex" justifyContent="center">
        <Card sx={{ width: 320 }}>
          <CardMedia
            component="img"
            height="160"
            image={college6}
            alt="SIBM"
          />

          <CardContent>
            <h3>Symbiosis Institute of Business Management (SIBM)</h3>
            <p>University: Symbiosis International (Deemed University)</p>
            <p>Location: Pune, Maharashtra</p>
          </CardContent>

          <CardActions sx={{ gap: 2, padding: "16px" }}>
            <Button variant="outlined" fullWidth href="https://www.getmycollege.com/" target="_blank">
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
     <Button variant="contained" sx={{ mt: 4 }} onClick={() => navigate('/colleges')}>
        Explore More Colleges
      </Button>
    </Grid>
  );
};

export default RandomCard;
