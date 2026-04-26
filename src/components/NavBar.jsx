import Navbar from 'react-bootstrap/Navbar';
import Container from 'react-bootstrap/Container';
import { FaMoon, FaSun, FaFutbol } from 'react-icons/fa';

export default function NavBar({ darkMode, onToggleDark }) {
  return (
    <Navbar className="navbar-custom" expand="lg">
      <Container>
        <Navbar.Brand href="/" className="d-flex align-items-center gap-2 brand">
          <FaFutbol size={24} /> The Foot'BB'all App
        </Navbar.Brand>
        <button
          className="btn btn-sm dark-toggle"
          onClick={onToggleDark}
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {darkMode ? <FaSun size={18} /> : <FaMoon size={18} />}
        </button>
      </Container>
    </Navbar>
  );
}
