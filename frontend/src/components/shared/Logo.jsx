import Typography from "@mui/material/Typography";
import React from "react";
import { Link } from "react-router-dom";

const Logo = () => {
  return (
    <div
      style={{
        display: "flex",
        marginRight: "auto",
        alignItems: "center",
        gap: "8px",
      }}
    >
      <Link
        to="/"
        style={{
          display: "flex",
          alignItems: "center",
          textDecoration: "none",
          color: "inherit",
        }}
      >
        <img
          src="/openai.png"  // fixed here
          alt="openai"
          width="30"
          height="30"
          className="image-inverted"
        />

        <Typography
          sx={{
            display: { md: "block", sm: "none", xs: "none" },
            fontWeight: 800,
            textShadow: "2px 2px 4px #000",
            ml: 1,
          }}
        >
          <span style={{ fontSize: "20px" }}>MERN</span>-GPT
        </Typography>
      </Link>
    </div>
  );
};

export default Logo;
