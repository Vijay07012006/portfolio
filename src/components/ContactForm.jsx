// src/components/ContactForm.jsx
import { useState } from 'react';

const INITIAL = { name: '', email: '', phone: '', message: '' };

export default function ContactForm({ onSuccess }) {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim())               e.name    = 'Name is required.';
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Valid email required.';
    if (!form.message.trim())            e.message = 'Message cannot be empty.';
    return e;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSubmitting(true);
    /* Simulate submission (frontend only) */
    setTimeout(() => {
      setSubmitting(false);
      setForm(INITIAL);
      setErrors({});
      if (onSuccess) onSuccess();
    }, 900);
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="row g-3">
        {/* Name */}
        <div className="col-sm-6">
          <label className="form-label-luxury">Name *</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your full name"
            className="form-control form-control-luxury"
          />
          {errors.name && <div className="form-error">{errors.name}</div>}
        </div>

        {/* Email */}
        <div className="col-sm-6">
          <label className="form-label-luxury">Email *</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="your@email.com"
            className="form-control form-control-luxury"
          />
          {errors.email && <div className="form-error">{errors.email}</div>}
        </div>

        {/* Phone */}
        <div className="col-12">
          <label className="form-label-luxury">Phone (Optional)</label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 XXXXX XXXXX"
            className="form-control form-control-luxury"
          />
        </div>

        {/* Message */}
        <div className="col-12">
          <label className="form-label-luxury">Message *</label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            rows={5}
            placeholder="Tell me about your opportunity or project..."
            className="form-control form-control-luxury"
          ></textarea>
          {errors.message && <div className="form-error">{errors.message}</div>}
        </div>

        {/* Submit */}
        <div className="col-12">
          <button
            type="submit"
            disabled={submitting}
            className="btn-luxury-gold w-100 justify-content-center"
            style={{ padding: '15px' }}
          >
            {submitting
              ? <><i className="fas fa-spinner fa-spin me-2"></i>Sending...</>
              : <><i className="fas fa-paper-plane me-2"></i>Send Message</>
            }
          </button>
        </div>
      </div>
    </form>
  );
}
