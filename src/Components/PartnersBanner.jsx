import React from "react";
import cisco from "../assets/icons/cisco.svg";
import citi from "../assets/icons/CITI.svg";
import ericsson from "../assets/icons/Ericsson.svg";
import hpe from "../assets/icons/HPE.svg";
import pg from "../assets/icons/P&G.svg";
import samsung from "../assets/icons/samsung.svg";
import vimeo from "../assets/icons/vimeo.svg";
import vw from "../assets/icons/vw.svg";

const PartnersBanner = () => {
  const logos = [vw, samsung, cisco, vimeo, pg, hpe, citi, ericsson];

  return (
    <div style={{ padding: "2rem", background: "#fff" }}>
      <h2
        style={{
          fontSize: "1rem",
          color: "#888",
          textAlign: "center",
          marginBottom: "1.5rem",
        }}
      >
        Trusted by over 17,000 companies and millions of learners around the world
      </h2>
      <ul
        style={{
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
          flexWrap: "wrap",
          listStyle: "none",
          padding: 0,
          margin: 0,
          gap: "2rem",
        }}
      >
        {logos.map((logo, idx) => (
          <li key={idx} style={{ flex: "0 1 100px", textAlign: "center" }}>
            <img src={logo} alt="partner logo" style={{ maxWidth: "100%", height: "40px" }} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PartnersBanner;
