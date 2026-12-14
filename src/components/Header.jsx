import { Container, Nav, Navbar } from "react-bootstrap";
import { Link } from "react-router";

const Header = () => {
    return (
        <header className="stiky-top">
        <Navbar bg="dark" data-bs-theme="dark">
        <Container>
            <Link to='/' className="text-decoration-none">
          <Navbar.Brand >Remote Jobs</Navbar.Brand>
          </Link>
          <Nav className="ms-auto">
            <Link to='/' className="text-decoration-none">
            <Nav.Link href="#home">Cerca</Nav.Link>
            </Link>
            <Link to='/preferiti' className="text-decoration-none">
            <Nav.Link href="#features">Preferiti (0)</Nav.Link>
            </Link>
          </Nav>
        </Container>
      </Navbar>
      </header>
    )
}
export default Header;