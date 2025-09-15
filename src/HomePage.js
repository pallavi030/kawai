import React, { useState, useEffect, useRef } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import acclogo from './acc.svg';
import katLogo from './kat.png';
import P1 from './plus1.jpg';
import P2 from './plus2.jpg';
import Sale1 from './sale1.jpeg';
import Sale2 from './sale2.jpeg';
import './HomePage.css'; 

const HomePage = () => {

  const [isTextVisible, setIsTextVisible] = useState(false);

  const newSectionRef = useRef(null);
  useEffect(() => {
    const handleScroll = () => {
      const newSection = newSectionRef.current;
      if (newSection) {
        const sectionBottom = newSection.getBoundingClientRect().bottom;
        const windowHeight = window.innerHeight;
        setIsTextVisible(sectionBottom < windowHeight);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);



  return (
    <div>
      {/* Navigation Bar */}
      <div className="nav-bar">
        {/* KawaiLogo */}
        <div className="nav-logo"><img src={katLogo}/></div>
        {/* Title */}
        <div className="nav-title">KawaiPlus</div>
        {/* Navigation Links */}
        <ul className="nav-links">
          <li className="nav-link">Home</li>
          <li className="nav-link">Collectibles</li>
          <li className="nav-link shop-by-theme">Shop by Theme</li>
        </ul>
        {/* User Login Icon */}
        <div className="nav-icons">
          <img
            className="user-login-icon"
            src={acclogo}
            alt="User Login Icon"
          />
        </div>
      </div>
    
      <section className="hero-section">
        
        <div className="search-bar">
          <img src={katLogo} alt="Kawaiplus Logo" className="logo" />
          <input type="text" placeholder="Search for cute stuff..." />
          <button>Search</button>
        </div>
        <div className="image-slider">
          <Slider {...settings}>
            <div>
              <img src={Sale1} alt="Im1" />
            </div>
            <div>
              <img src={Sale2} alt="Im2" />
            </div>
            {/* Add more image slides as needed */}
            </Slider>
        </div>
      </section>

      {/* New section */}
      <section className="new-section" ref={newSectionRef} >
      <div className={`pop-up-text center-right ${isTextVisible ? 'visible' : ''}`}>
        <div>Buy</div>
        <div>Soft</div>
        <div>Plushies</div>
      </div>
      </section>
    </div>
  );
}

export default HomePage;
