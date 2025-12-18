import React from 'react';
import FooterColumn from './FooterColumn';

const FooterLinks = () => {
  const informationLinks = [
    { label: 'About Us', href: '#home' },
    { label: 'Classes', href: '#classes' },
    { label: 'Blog', href: '#blog' },
    { label: 'Contact', href: '#contact' }
  ];

  const helpfulLinks = [
    { label: 'Services', href: '#services' },
    { label: 'Supports', href: '#supports' },
    { label: 'Terms & Condition', href: '#terms' },
    { label: 'Privacy Policy', href: '#privacy' }
  ];

  return (
    <div className="footer-links">
      <FooterColumn title="Information" links={informationLinks} />
      <FooterColumn title="Helpful Links" links={helpfulLinks} />
    </div>
  );
};

export default FooterLinks;
