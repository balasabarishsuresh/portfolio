import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

export default function Header() {
  return (
    <Navbar collapseOnSelect expand="lg" className="bg-body-tertiary shadow">
      <Container>
        <Navbar.Brand href="#home" className='f-dark fw-semibold'>Bala Sabarish S</Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="#about" className='f-middle fw-semibold container-link'>About</Nav.Link>
            <Nav.Link href="#skills" className='f-middle fw-semibold container-link'>Skills</Nav.Link>
            <Nav.Link href="#experience" className='f-middle fw-semibold container-link'>Experience</Nav.Link>
            <Nav.Link href="#projects" className='f-middle fw-semibold container-link'>Projects</Nav.Link>
            <Nav.Link href="#contact" className='f-middle fw-semibold container-link'>Contact</Nav.Link>
          </Nav>

        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
