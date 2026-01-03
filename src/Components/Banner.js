import React from "react";
import { Grid, Button } from "@mui/material";
import bannerImg from "../Assets/banner.png";

const Banner = () => {
  return (
    <div style={{ position: "relative", width: "100%" }}>
      <img
        src={bannerImg}
        alt="banner"
        style={{
          width: "100%",
          height: "85vh",
          objectFit: "cover",
          display: "block",
        }}
      />
      <Grid
        container
        direction="column"
        justifyContent="center"
        alignItems="center"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "85vh",
          backgroundColor: "rgba(0, 0, 0, 0.4)",
          textAlign: "center",
        }}
      >
        <h2 style={{ color: "white"}}>
          TEACH STUDENTS HOW
        </h2>
        <h1 style={{ color: "skyblue" }}>
          TO <span style={{ color: "white" }}>LEARN</span>
        </h1>

        <Button variant="contained" size="large">
          OUR GOAL IS TO TRANSFORM THEM
        </Button>
      </Grid>

    </div>
  );
};

export default Banner;
