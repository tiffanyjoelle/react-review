import { useState } from 'react'
import { Navbar, Nav, Container, NavbarCollapse } from 'react-bootstrap'
import { NavLink } from 'react-router-dom'


function NavbarBar() {

  return (
    <>
      <Navbar>
        <Container>
            <Navbar.Brand as={NavLink} to='/'>Cozy Cafe</Navbar.Brand>
            <Navbar.Toggle />
            <NavbarCollapse>
                <Nav>
                    <Nav.Link as={NavLink} to='/'>Home</Nav.Link>
                    <Nav.Link as={NavLink} to='/menu'>Menu</Nav.Link>
                </Nav>
            </NavbarCollapse>
        </Container>
      </Navbar>
    </>
  )
}

export default NavbarBar
