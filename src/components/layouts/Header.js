import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faSearch,
  faBars,
  faXmark
} from '@fortawesome/free-solid-svg-icons';
import { useState, useEffect } from 'react';
import { Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Logo from '../../assets/images/Logo.png';


function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  useEffect(() => {
  }, []);

  return (
    <header>
      <Container>
        <div className='d-flex justify-content-between align-items-center CustomNav'>
          <Link to="/Home" className='DesktopLogo'>
            <img rel="preload" as="image" src={Logo} alt="Logo icon" />
          </Link>

          {/* Top Navigation */}
          <nav className='d-lg-block d-none'>
            <ul className="nav">
              <li className="nav-item active"><Link to="/Home">Home</Link></li>
              <li className="nav-item"><Link to="/About">About Us</Link></li>
              <li className="nav-item dropdown">
                <a href="#!" className="nav-link dropdown-toggle p-0" role="button" data-bs-toggle="dropdown" aria-expanded="false">Pages</a>
                <ul className="dropdown-menu">
                  <li><Link to="/page1" className="dropdown-item">Blog Detail</Link></li>
                  <li><Link to="/page2" className="dropdown-item">Pricing Plans</Link></li>
                  <li><Link to="/page1" className="dropdown-item">Team</Link></li>
                  <li><Link to="/page2" className="dropdown-item">Gallery</Link></li>
                  <li><Link to="/page2" className="dropdown-item">Testimonials</Link></li>
                  <li><Link to="/page2" className="dropdown-item">FAQs</Link></li>
                  <li><Link to="/page2" className="dropdown-item">404 Error</Link></li>
                  <li><Link to="/page2" className="dropdown-item">Coming Soon</Link></li>
                </ul>
              </li>
              <li className="nav-item"><Link to="/Menu">Services</Link></li>
              <li className="nav-item"><Link to="/Menu">Blog</Link></li>
              <li className="nav-item"><Link to="/Blog">Contact</Link></li>
            </ul>
          </nav>

          {/* Account Buttons */}
          <div className="Search_Bar">
            <button className="Open_Search hover1" onClick={() => setShowSearch(true)}>
              <FontAwesomeIcon icon={faSearch} />
            </button>

            {showSearch && (
              <>
                <div className="search-overlay" onClick={() => setShowSearch(false)} />
                <div className="search-modal">
                  <input type="text" placeholder="Search..." className="search-input" />
                  <button className="search-btn hover1">
                    <FontAwesomeIcon icon={faSearch} />
                  </button>
                  <button className="close-search" onClick={() => setShowSearch(false)}>
                    <FontAwesomeIcon icon={faXmark} />
                  </button>
                </div>
              </>
            )}
          </div>

          <button className="menu-toggle d-lg-none d-flex hover1" onClick={() => setIsOpen(true)}>
            <FontAwesomeIcon icon={faBars} />
          </button>

          {/* Sidebar */}
          <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
            <div className='d-flex justify-content-between align-items-center'>
              <Link to="/Home" className="sidebar-logo">
                <img rel="preload" as="image" src={Logo} alt="Logo icon" />
              </Link>
              <button className="close-btn hover1" onClick={() => setIsOpen(false)}><FontAwesomeIcon icon={faXmark} /></button>
            </div>
            <nav className="sidebar-nav">
              <ul className="sidebar-menu">
                <li><Link to="/Home" className="sidebar-link active">Home</Link></li>
                <li><Link to="/About" className="sidebar-link">About Us</Link></li>
                <li><Link to="/Menu" className="sidebar-link">Services</Link></li>
                <li><Link to="/Menu" className="sidebar-link">Blog</Link></li>
                <li><Link to="/Blog" className="sidebar-link">Contact</Link></li>
                <li className="sidedrops dropdown">
                  <a href="#!" className="sidebar-link dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-expanded="false">Pages</a>
                  <ul className="dropdown-menu">
                    <li><Link to="/page1" className="side_items">Blog Detail</Link></li>
                    <li><Link to="/page2" className="side_items">Pricing Plans</Link></li>
                    <li><Link to="/page1" className="side_items">Team</Link></li>
                    <li><Link to="/page2" className="side_items">Gallery</Link></li>
                    <li><Link to="/page2" className="side_items">Testimonials</Link></li>
                    <li><Link to="/page2" className="side_items">FAQs</Link></li>
                    <li><Link to="/page2" className="side_items">404 Error</Link></li>
                    <li><Link to="/page2" className="side_items">Coming Soon</Link></li>
                  </ul>
                </li>
              </ul>
            </nav>
          </aside>

          {/* Overlay */}
          {isOpen && <div className="overlay" onClick={() => setIsOpen(false)}></div>}
        </div>
      </Container>
    </header >
  );
}

export default Header;
