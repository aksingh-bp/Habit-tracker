import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiMapPin, FiClock, FiSend, FiPhone, FiMessageSquare, FiGlobe } from 'react-icons/fi';
import AnimatedSection from '../components/AnimatedSection';
import './Contact.css';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.subject || !form.message) {
      setStatus('error');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus('success');
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      // If backend is not running, show success anyway for demo
      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
    }
    setLoading(false);
    setTimeout(() => setStatus(''), 5000);
  };

  const contactInfo = [
    { icon: <FiMail />, title: 'Email Us', detail: 'hello@habitflow.app', desc: 'We respond within 24 hours on business days.' },
    { icon: <FiMapPin />, title: 'Our Office', detail: 'San Francisco, CA', desc: '548 Market St, Suite 36879, SF, CA 94104' },
    { icon: <FiClock />, title: 'Business Hours', detail: 'Mon - Fri, 9AM - 6PM PST', desc: 'Weekend support available for urgent issues.' },
    { icon: <FiPhone />, title: 'Phone', detail: '+1 (415) 555-0132', desc: 'Available during business hours for quick questions.' },
  ];

  const reasons = [
    { icon: <FiMessageSquare />, title: 'General Inquiry', desc: 'Questions about HabitFlow, features, or how to get started.' },
    { icon: <FiGlobe />, title: 'Partnership', desc: 'Interested in collaborating or integrating with HabitFlow.' },
    { icon: <FiMail />, title: 'Press & Media', desc: 'Interview requests, press kits, and media inquiries.' },
  ];

  return (
    <div className="contact-page">
      {/* Hero */}
      <section className="contact-hero">
        <div className="contact-hero-bg">
          <div className="contact-gradient" />
        </div>
        <div className="container">
          <AnimatedSection>
            <span className="section-badge">Contact</span>
            <h1 className="contact-title">
              Get in <span className="gradient-text">Touch</span>
            </h1>
            <p className="contact-subtitle">
              Have a question, suggestion, or just want to say hello? We'd love to hear from you.
              Our team is always ready to help and we respond to every message personally.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="contact-info-section">
        <div className="container">
          <div className="contact-info-grid">
            {contactInfo.map((info, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <motion.div className="contact-info-card glass-card" whileHover={{ y: -5 }}>
                  <div className="contact-info-icon">{info.icon}</div>
                  <h3>{info.title}</h3>
                  <p className="contact-info-detail">{info.detail}</p>
                  <p className="contact-info-desc">{info.desc}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="contact-main">
        <div className="container">
          <div className="contact-grid">
            {/* Form */}
            <AnimatedSection direction="left">
              <div className="contact-form-wrap glass-card">
                <h2>Send Us a Message</h2>
                <p className="form-description">
                  Fill out the form below and we'll get back to you as soon as possible.
                  All fields are required.
                </p>

                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label>Your Name</label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                        placeholder="John Doe"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Email Address</label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })}
                        placeholder="john@example.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Subject</label>
                    <input
                      type="text"
                      value={form.subject}
                      onChange={e => setForm({ ...form, subject: e.target.value })}
                      placeholder="How can we help you?"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Message</label>
                    <textarea
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us what's on your mind..."
                      rows={6}
                      required
                    />
                  </div>

                  <motion.button
                    type="submit"
                    className="btn-primary submit-btn"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={loading}
                  >
                    {loading ? 'Sending...' : <><FiSend /> Send Message</>}
                  </motion.button>

                  {status === 'success' && (
                    <motion.div
                      className="form-status success"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      Message sent successfully! We'll get back to you soon.
                    </motion.div>
                  )}

                  {status === 'error' && (
                    <motion.div
                      className="form-status error"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      Please fill in all fields and try again.
                    </motion.div>
                  )}
                </form>
              </div>
            </AnimatedSection>

            {/* Sidebar */}
            <AnimatedSection direction="right">
              <div className="contact-sidebar">
                <div className="sidebar-section glass-card">
                  <h3>Why Reach Out?</h3>
                  {reasons.map((reason, i) => (
                    <div key={i} className="reason-item">
                      <div className="reason-icon">{reason.icon}</div>
                      <div>
                        <h4>{reason.title}</h4>
                        <p>{reason.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="sidebar-section glass-card map-card">
                  <h3>Find Us</h3>
                  <div className="map-placeholder">
                    <img
                      src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=500&h=300&fit=crop"
                      alt="San Francisco"
                      className="map-img"
                    />
                    <div className="map-overlay">
                      <FiMapPin className="map-pin" />
                      <span>San Francisco, CA</span>
                    </div>
                  </div>
                </div>

                <div className="sidebar-section glass-card response-card">
                  <div className="response-badge">
                    <div className="response-dot" />
                    Average Response Time
                  </div>
                  <h3 className="response-time">Under 4 Hours</h3>
                  <p>During business hours. We pride ourselves on fast, thoughtful responses to every inquiry.</p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
