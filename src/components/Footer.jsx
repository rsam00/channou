import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <p className="footer-text">© {new Date().getFullYear()} Channou. Celebrate with Creole melodies.</p>
      </div>
    </footer>
  );
}
