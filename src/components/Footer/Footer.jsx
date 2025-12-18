import React from 'react';
import FooterBrand from './FooterBrand';
import FooterLinks from './FooterLinks';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <FooterBrand />
          <FooterLinks />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
