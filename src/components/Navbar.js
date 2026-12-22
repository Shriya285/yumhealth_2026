import React, { useEffect, useState } from "react";
import { Navbar, Container, Nav } from "react-bootstrap";
import { Link, NavLink, useLocation } from "react-router-dom";
import logo from "../assets/img/logo.svg";

const links = [
  { to: "/recipes", label: "Recipes" },
  { to: "/faqs", label: "FAQs" },
  { to: "/About-us", label: "About" },
  { to: "/login", label: "Log in" },
];

export const NavBar = () => {
  const { pathname } = useLocation();
  const [expanded, setExpanded] = useState(false);

  // The bar turns a shade lighter once you scroll, as it did originally
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the page changes
  useEffect(() => setExpanded(false), [pathname]);

  return (
    <Navbar expand="md" fixed="top" variant="dark" className={scrolled ? "site-nav scrolled" : "site-nav"}
      expanded={expanded} onToggle={setExpanded}>
      <Container>
        <Navbar.Brand as={Link} to="/">
          <img src={logo} alt="YumHealth home" />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-menu" />
        <Navbar.Collapse id="main-menu" className="justify-content-end">
          <Nav>
            {/* NavLink adds the "active" class itself */}
            {links.map(({ to, label }) => (
              <Nav.Link key={to} as={NavLink} to={to}>{label}</Nav.Link>
            ))}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};
