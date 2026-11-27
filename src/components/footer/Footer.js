import React from "react";
import "./Footer.scss";
import {Fade} from "react-reveal";

export default function Footer() {
  return (
    <Fade bottom duration={1000} distance="5px">
      <footer className="footer-div">
        <p>© {new Date().getFullYear()} Chethan Palapuram</p>
      </footer>
    </Fade>
  );
}
