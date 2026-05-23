import React, { useState } from 'react'
import { Link } from 'react-router-dom'

function Header() {

  const [menuOpen, setMenuOpen] = useState(false);

  const openMenu = () => setMenuOpen(true);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div>
        {/* Overlay - click karva thi menu band thay */}
        <div
          className={`offcanvas-menu-overlay ${menuOpen ? 'active' : ''}`}
          onClick={closeMenu}
        />

        {/* Offcanvas Mobile Menu */}
        <div className={`offcanvas-menu-wrapper ${menuOpen ? 'active' : ''}`}>
          <div className="canvas-close" onClick={closeMenu}>
            <i className="fa fa-close" />
          </div>

          <div className="canvas-search search-switch">
            <Link to="/serch" onClick={closeMenu}>
              <i className="fa fa-search" />
            </Link>
          </div>

          <nav className="canvas-menu mobile-menu">
            <ul>
              <li><Link to="/" onClick={closeMenu}>Home</Link></li>
              <li><Link to="/about" onClick={closeMenu}>About Us</Link></li>
              <li><Link to="/classes" onClick={closeMenu}>EQUIPMENT</Link></li>
              <li><Link to="/services" onClick={closeMenu}>Target</Link></li>
              <li><Link to="/team" onClick={closeMenu}>Our Team</Link></li>

              <li>
                <Link to="#">Pages</Link>
                <ul className="dropdown">
                  <li><Link to="/about" onClick={closeMenu}>About us</Link></li>
                  <li><Link to="/timetable" onClick={closeMenu}>Classes timetable</Link></li>
                  <li><Link to="/bmi" onClick={closeMenu}>BMI calculator</Link></li>
                  <li><Link to="/team" onClick={closeMenu}>Our team</Link></li>
                  <li><Link to="/gallery" onClick={closeMenu}>BODY PART</Link></li>
                  <li><Link to="/blog" onClick={closeMenu}>Our blog</Link></li>
                  <li><Link to="/404" onClick={closeMenu}>404</Link></li>
                </ul>
              </li>

              <li><Link to="/contact" onClick={closeMenu}>Contact</Link></li>
            </ul>
          </nav>

          <div id="mobile-menu-wrap" />

          <div className="canvas-social">
            <a href="#"><i className="fa fa-facebook" /></a>
            <a href="#"><i className="fa fa-twitter" /></a>
            <a href="#"><i className="fa fa-youtube-play" /></a>
            <a href="#"><i className="fa fa-instagram" /></a>
          </div>
        </div>
      </div>

      <header className="header-section">
        <div className="container-fluid">
          <div className="row">

            <div className="col-lg-3">
              <div className="logo">
                <a href="index.html">
                  <img src="img/logo.png" alt="Logo" fetchpriority="high" decoding="sync" />
                </a>
              </div>
            </div>

            <div className="col-lg-6">
              <nav className="nav-menu">
                <ul>
                  <li className="active"><Link to="/">Home</Link></li>
                  <li><Link to="/about">About Us</Link></li>
                  <li><Link to="/classes">EQUIPMENT</Link></li>
                  <li><Link to="/services">Target</Link></li>
                  <li><Link to="/team">Our Team</Link></li>

                  <li>
                    <Link to="#">Pages</Link>
                    <ul className="dropdown">
                      <li><Link to="/about">About us</Link></li>
                      <li><Link to="/timetable">Classes timetable</Link></li>
                      <li><Link to="/bmi">BMI calculator</Link></li>
                      <li><Link to="/team">Our team</Link></li>
                      <li><Link to="/gallery">BODY PART</Link></li>
                      <li><Link to="/blog">Our blog</Link></li>
                      <li><Link to="/404">404</Link></li>
                    </ul>
                  </li>

                  <li><Link to="/contact">Contact</Link></li>
                </ul>
              </nav>
            </div>

            <div className="col-lg-3">
              <div className="top-option">
                <div className="to-search search-switch">
                  <Link to="/serch"><i className="fa fa-search" /></Link>
                </div>
                <div className="to-social">
                  <a href="#"><i className="fa fa-facebook" /></a>
                  <a href="#"><i className="fa fa-twitter" /></a>
                  <a href="#"><i className="fa fa-youtube-play" /></a>
                  <a href="#"><i className="fa fa-instagram" /></a>
                </div>
              </div>
            </div>

          </div>

          {/* ✅ Hamburger button - click karva thi menu open thay */}
          <div className="canvas-open" onClick={openMenu}>
            <i className="fa fa-bars" />
          </div>

        </div>
      </header>
    </>
  )
}

export default Header