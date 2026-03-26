"use client";

import { useState } from "react";
import Link from "next/link";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      {/* Header */}
      <div className="contact-hero">
        <div className="container">
          <h1>Contact Us</h1>
          <p>Get in touch for pricing, bulk orders, or any queries about construction materials</p>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Contact</span>
          </nav>
        </div>
      </div>

      <div className="container" style={{ padding: "48px 16px" }}>
        <div className="contact-layout">
          {/* Form */}
          <div className="contact-form-card">
            <h2>Send us a Message</h2>
            {submitted ? (
              <div className="success-msg">
                <div style={{ fontSize: "48px" }}><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{margin: '0 auto'}}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg></div>
                <h3>Message Sent!</h3>
                <p>Thank you for contacting us. Our team will get back to you within 2 hours.</p>
                <button className="btn-primary" onClick={() => setSubmitted(false)}>Send Another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} id="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="contact-name">Full Name *</label>
                    <input id="contact-name" type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your full name" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-phone">Phone Number *</label>
                    <input id="contact-phone" type="tel" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91 98765 43210" />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="contact-email">Email Address</label>
                  <input id="contact-email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-subject">Subject *</label>
                  <select id="contact-subject" required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}>
                    <option value="">Select a topic</option>
                    <option>Price Enquiry</option>
                    <option>Bulk Order Request</option>
                    <option>Order Tracking</option>
                    <option>Product Quality Issue</option>
                    <option>Delivery Issue</option>
                    <option>General Enquiry</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="contact-message">Message *</label>
                  <textarea id="contact-message" rows={5} required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Describe your requirement or query..." />
                </div>
                <button type="submit" className="btn-primary" id="submit-contact-btn">
                  Send Message →
                </button>
              </form>
            )}
          </div>

          {/* Info */}
          <div className="contact-info">
            <div className="info-card">
              <h3>Get in Touch</h3>
              {[
                { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>, label: "Call Us", value: "+91 98765 43210", hint: "Mon–Sat, 8AM–8PM" },
                { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>, label: "WhatsApp", value: "+91 98765 43210", hint: "Quick response" },
                { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>, label: "Email", value: "support@thai-builder.com", hint: "Reply within 4 hours" },
                { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>, label: "Office", value: "Road No. 12, Banjara Hills, Hyderabad – 500034", hint: "Telangana, India" },
              ].map((c) => (
                <div key={c.label} className="contact-detail">
                  <div className="contact-icon">{c.icon}</div>
                  <div>
                    <div className="contact-label">{c.label}</div>
                    <div className="contact-value">{c.value}</div>
                    <div className="contact-hint">{c.hint}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="info-card timing-card">
              <h3>Working Hours</h3>
              {[
                { day: "Monday – Friday", time: "8:00 AM – 8:00 PM" },
                { day: "Saturday", time: "8:00 AM – 6:00 PM" },
                { day: "Sunday", time: "9:00 AM – 1:00 PM (Emergency only)" },
              ].map((t) => (
                <div key={t.day} className="timing-row">
                  <span>{t.day}</span>
                  <span>{t.time}</span>
                </div>
              ))}
            </div>

            <div className="info-card whatsapp-card">
              <div style={{ fontSize: "36px" }}><svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#25d366" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{margin: '0 auto'}}><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg></div>
              <h3>Quick WhatsApp Order</h3>
              <p>Share your requirements and get instant pricing from our team.</p>
              <a href="https://wa.me/919876543210" className="whatsapp-btn" id="whatsapp-chat-btn" target="_blank" rel="noopener noreferrer">
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      
    </div>
  );
}
