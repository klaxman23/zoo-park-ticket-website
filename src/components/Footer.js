import React from 'react';

const Footer = () => {
    return (
        <footer>
            <div className="footer-content">
                <p>&copy; {new Date().getFullYear()} Zoo Park. All rights reserved.</p>
                <ul className="footer-links">
                    <li><a href="/">Home</a></li>
                    <li><a href="/booking">Booking</a></li>
                    <li><a href="/about">About Us</a></li>
                    <li><a href="/contact">Contact</a></li>
                </ul>
            </div>
        </footer>
    );
};

export default Footer;