import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="col about">
          <div className="logo">
            <div className="logo-badge">E</div>
            <div className="logo-text">
              <strong>EliteStore</strong>
            </div>
          </div>
          <p className="desc">
            Your one-stop destination for quality products at unbeatable prices.
            Shop with confidence and enjoy fast, reliable delivery.
          </p>

          <div className="socials" aria-label="social links">
            <a href="#" className="social" aria-label="facebook">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M22 12a10 10 0 10-11.6 9.9v-7H8v-3h2.4V9.5c0-2.4 1.4-3.7 3.6-3.7 1 0 2 .07 2 .07v2.2h-1.1c-1.1 0-1.5.7-1.5 1.4V12H20l-1 3h-2v7A9.9 9.9 0 0022 12z" fill="currentColor"/>
              </svg>
            </a>
            <a href="#" className="social" aria-label="twitter">

              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M22 5.9c-.6.3-1.2.5-1.9.6.7-.4 1.2-1 1.4-1.7-.7.4-1.4.7-2.2.9A3.5 3.5 0 0016 4c-2 0-3.4 1.8-3 3.6C9 7.3 6.1 5.9 4 3.6c-.8 1.4-.2 3.3 1.2 4.2-.5 0-1-.2-1.4-.4v.05c0 1.8 1.2 3.3 2.8 3.6-.5.2-1 .2-1.5.1.4 1.4 1.7 2.4 3.2 2.4A7 7 0 014 19.5c1.9 1.3 4.2 2 6.6 2 7.9 0 12.2-6.6 12.2-12.3v-.56c.8-.6 1.5-1.2 2-1.9-.7.3-1.5.6-2.3.7z" fill="currentColor"/>
              </svg>
            </a>
            <a href="#" className="social" aria-label="instagram">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm5 6a5 5 0 100 10 5 5 0 000-10zm6.5-3a1.2 1.2 0 11-2.4 0 1.2 1.2 0 012.4 0z" fill="currentColor"/>
              </svg>
            </a>
            <a href="#" className="social" aria-label="youtube">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M23 7s-.2-1.6-.9-2.3c-.9-1-1.9-1-2.4-1.1C15.6 3 12 3 12 3s-3.6 0-7.7.6c-.5.1-1.5.1-2.4 1.1C1.2 5.4 1 7 1 7S.8 8.9.8 11v2c0 2.1.2 4 .2 4s.2 1.6.9 2.3c.9 1 2.1 1 2.6 1.1C8.4 21 12 21 12 21s3.6 0 7.7-.6c.5-.1 1.5-.1 2.4-1.1.7-.7.9-2.3.9-2.3s.2-1.9.2-4v-2c0-2.1-.2-4-.2-4zM10 15V9l5 3-5 3z" fill="currentColor"/>
              </svg>
            </a>
          </div>
        </div>

        <div className="col links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Contact</a></li>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Shipping Info</a></li>
            <li><a href="#">Returns</a></li>
          </ul>
        </div>

        <div className="col categories">
          <h4>Categories</h4>
          <ul>
            <li><a href="#">Electronics</a></li>
            <li><a href="#">Clothing</a></li>
            <li><a href="#">Books</a></li>
            <li><a href="#">Home & Garden</a></li>
            <li><a href="#">Sports</a></li>
          </ul>
        </div>

        <div className="col newsletter">
          <h4>Stay Updated</h4>
          <p className="small">
            Subscribe to our newsletter for the latest deals and updates.
          </p>

          <form className="subscribe" onSubmit={(e)=>e.preventDefault()}>
            <input type="email" placeholder="Enter your email" aria-label="email" />
            <button className="send" aria-label="subscribe">→</button>
          </form>

          <p className="policy small">
            By subscribing, you agree to our <a href="#">Privacy Policy</a> and <a href="#">Terms</a>.
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="copyright">© 2025 EliteStore. All rights reserved.</div>
        <div className="bottom-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
}