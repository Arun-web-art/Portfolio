import React, { useState } from 'react';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    _honeypot: '' // For basic spam protection
  });
  const [status, setStatus] = useState(''); // 'success', 'error', or ''
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Replace with your Formspree endpoint URL
  const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mojylkdv';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) return 'Name is required';
    if (!formData.email.trim()) return 'Email is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) return 'Please enter a valid email';
    if (!formData.message.trim()) return 'Message is required';
    if (formData._honeypot) return 'Spam detected'; // Honeypot field should be empty
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('');

    const error = validateForm();
    if (error) {
      setStatus('error');
      alert(error); // Or use a better UI notification
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `New contact form submission from ${formData.name}`
        })
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '', _honeypot: '' });
        alert('Message sent successfully!'); // Or use a better UI notification
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      setStatus('error');
      alert('Failed to send message. Please try again.'); // Or use a better UI notification
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-form">
      <h2>Contact Me</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="message">Message *</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows="5"
            required
          />
        </div>

        {/* Honeypot field - hidden from users */}
        <div style={{ display: 'none' }}>
          <label htmlFor="_honeypot">Leave this field empty</label>
          <input
            type="text"
            id="_honeypot"
            name="_honeypot"
            value={formData._honeypot}
            onChange={handleChange}
          />
        </div>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Sending...' : 'Send Message'}
        </button>
      </form>

      {status === 'success' && <p className="success-message">Message sent successfully!</p>}
      {status === 'error' && <p className="error-message">Failed to send message. Please try again.</p>}
    </div>
  );
};

export default ContactForm;x