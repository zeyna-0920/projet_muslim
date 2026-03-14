
import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';


 function  NavigationBar (){
    return (
        <>
{/* --- NAVBAR --- */}
      <Navbar variant="dark" expand="lg" className="navbar-custom sticky-top">
        <Container>
          <Navbar.Brand as={Link} to="/" className="fw-bold">
            📖 Hadith & Zikr
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link as={Link} to="/Connexion"  style={{ color: 'white', marginRight: '15px', textDecoration: 'none' }}>Connexion</Nav.Link>
              <Nav.Link as={Link} to="/Inscription "  style={{ color: 'white', textDecoration: 'none' }}>Inscription</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>


        </>
    )
};
export  default  NavigationBar ;