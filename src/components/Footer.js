import React from "react";
import { Link } from "react-router-dom";
import profiles from "../data/profiles";
import "./Footer.css";

const pages = [
  { to: "/", label: "Home" },
  { to: "/recipes", label: "Recipes" },
  { to: "/faqs", label: "FAQs" },
  { to: "/About-us", label: "About" },
];

const Footer = () => (
  <footer className="footer" id="contact">
    <div className="container">
      <p className="footer-brand">YumHealth — healthy recipes, made simple.</p>
      <nav aria-label="Footer">
        {pages.map(({ to, label }) => (
          <Link key={to} to={to}>{label}</Link>
        ))}
      </nav>
      <p className="footer-credit">
        Built by Shriya Konduru
        {profiles.map(({ label, url }) => (
          <React.Fragment key={url}>
            {" · "}
            <a href={url} target="_blank" rel="noreferrer">{label}</a>
          </React.Fragment>
        ))}
      </p>
    </div>
  </footer>
);

export default Footer;
