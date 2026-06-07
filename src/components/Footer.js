import React from 'react';
import './Footer.css';

const footerCols = [
  {
    heading: 'Company',
    links: ['Home', 'Studio', 'Service', 'Blog'],
  },
  {
    heading: 'Terms & Policies',
    links: ['Privacy Policy', 'Terms & Conditions', 'License', 'Accessibility'],
  },
  {
    heading: 'Follow Us',
    links: ['Instagram', 'LinkedIn', 'YouTube', 'Twitter'],
  },
  {
    heading: 'Terms & Policies',
    links: ['1898a Pilsen str, STE 20 Chicago, IL 63807', '(123) 456-789-000', 'info@elementum.com'],
    isContact: true,
  },
];

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer__grid">
          {footerCols.map((col, i) => (
            <div key={i} className="footer__col">
              <h4 className="footer__col-heading">{col.heading}</h4>
              <ul className="footer__col-links">
                {col.links.map((link, j) => (
                  <li key={j}>
                    {col.isContact ? (
                      <span className="footer__contact-item">{link}</span>
                    ) : (
                      <a href="#!" className="footer__link">{link}</a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer__bottom">
          <p>©2023 Elementum. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
