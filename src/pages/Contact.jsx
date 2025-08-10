import React, { useState } from 'react';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    setSent(true);
    // Here you can send the data to the server if you want
  };

  return (
    <div className="contact-container">
      <h1>Contact Us</h1>
      <p className="contact-desc">
        We are here to help you! If you have any questions or suggestions, feel free to contact us using the form below.
      </p>
      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <textarea
          name="message"
          placeholder="Your message"
          value={form.message}
          onChange={handleChange}
          required
        />
        <button type="submit">Send</button>
        {sent && <div className="contact-success">Your message has been sent successfully! We will get back to you soon.</div>}
      </form>
      <div className="contact-info">
        <h2>Contact Information</h2>
        <p><strong>Email:</strong> support@example.com</p>
        <p><strong>Phone:</strong> 123456789</p>
        <p><strong>Address:</strong> Commerce Street, City, Country</p>
      </div>
    </div>
  );
}