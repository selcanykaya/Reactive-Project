import React from 'react';

const FooterColumn = ({ title, links }) => {
  return (
    <div className="footer-column">
      <h4 className="footer-title">{title}</h4>
      <ul className="footer-list">
        {links.map((link, index) => (
          <li key={index}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FooterColumn;
