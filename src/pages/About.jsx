import React from 'react'
import './About.css'

export default function About() {
    return (
        <div className="about-container">
            <h1>About Us</h1>
            <p>
                Welcome to our E-commerce platform! We are dedicated to providing you with the best online shopping experience, offering a wide range of products at competitive prices.
            </p>
            <h2>Our Mission</h2>
            <p>
                Our mission is to make shopping easy, convenient, and enjoyable for everyone. We strive to deliver quality products and exceptional customer service.
            </p>
            <h2>Why Choose Us?</h2>
            <ul>
                <li>Wide selection of products</li>
                <li>Secure payment options</li>
                <li>Fast and reliable shipping</li>
                <li>Excellent customer support</li>
            </ul>
            <h2>Contact Us</h2>
            <p>
                Have questions or feedback? Reach out to us at <a href="mailto:support@example.com">support@example.com</a>.
            </p>
        </div>
    );
}
