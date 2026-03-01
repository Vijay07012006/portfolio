// src/pages/Contact.jsx
import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionTitle from '../components/SectionTitle';
import ContactForm from '../components/ContactForm';
import { PERSONAL_INFO } from '../data/timeline';

export default function Contact() {
  const [showToast, setShowToast] = useState(false);
  useScrollReveal();

  const handleSuccess = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 4500);
  };

  return (
    <>
      {/* Toast */}
      {showToast && (
        <div className="toast-luxury">
          <i className="fas fa-check-circle" style={{ color: '#90ee90', fontSize: '1.2rem' }}></i>
          <span>Message sent! I'll get back to you within 24 hours.</span>
        </div>
      )}

      <section className="section-luxury">
        <div className="container">
          <SectionTitle
            eyebrow="Get In Touch"
            heading="Contact Me"
            subtext="Open to internship, full-time, freelance, and collaboration opportunities."
          />

          <div className="row g-5">
            {/* Info column */}
            <div className="col-lg-4">
              <div className="contact-info-box reveal-left">
                <div className="section-eyebrow mb-4">Direct Contact</div>
                {[
                  { i: 'fa-phone',          l: 'Phone',     v: PERSONAL_INFO.phone,    href: `tel:${PERSONAL_INFO.phone}` },
                  { i: 'fa-envelope',       l: 'Email',     v: PERSONAL_INFO.email,    href: `mailto:${PERSONAL_INFO.email}` },
                  { i: 'fa-map-marker-alt', l: 'Location',  v: 'Lucknow, Uttar Pradesh', href: null },
                ].map((c) => (
                  <div className="contact-info-item" key={c.l}>
                    <div className="contact-info-icon-box"><i className={`fas ${c.i}`}></i></div>
                    <div>
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.7rem', letterSpacing: '2px', textTransform: 'uppercase', display: 'block', marginBottom: '3px' }}>{c.l}</span>
                      {c.href
                        ? <a href={c.href} style={{ color: 'var(--text-primary)', fontSize: '0.9rem' }} className="hover-underline">{c.v}</a>
                        : <span style={{ color: 'var(--text-primary)', fontSize: '0.9rem' }}>{c.v}</span>
                      }
                    </div>
                  </div>
                ))}

                {/* Quick Action Buttons */}
                <div className="section-eyebrow mb-3 mt-2">Quick Actions</div>
                <div className="d-flex flex-column gap-3">
                  <a href={`tel:${PERSONAL_INFO.phone}`} className="btn-luxury-gold" style={{ justifyContent: 'center' }}>
                    <i className="fas fa-phone"></i>Call Now
                  </a>
                  <a href={PERSONAL_INFO.whatsapp} target="_blank" rel="noreferrer" className="btn-luxury-outline" style={{ justifyContent: 'center' }}>
                    <i className="fab fa-whatsapp"></i>WhatsApp
                  </a>
                  <a href={`mailto:${PERSONAL_INFO.email}`} className="btn-luxury-maroon" style={{ justifyContent: 'center' }}>
                    <i className="fas fa-envelope"></i>Send Email
                  </a>
                </div>

                {/* Social Links */}
                <div className="section-eyebrow mb-3 mt-4">Connect</div>
                <div className="d-flex gap-3">
                  <a href={PERSONAL_INFO.github}   target="_blank" rel="noreferrer" className="social-icon-btn"><i className="fab fa-github"></i></a>
                  <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="social-icon-btn"><i className="fab fa-linkedin-in"></i></a>
                  <a href={PERSONAL_INFO.whatsapp} target="_blank" rel="noreferrer" className="social-icon-btn"><i className="fab fa-whatsapp"></i></a>
                </div>
              </div>
            </div>

            {/* Form column */}
            <div className="col-lg-8">
              <div className="glass-card-static p-5 reveal-right">
                <div className="section-eyebrow mb-3">Send a Message</div>
                <h4 style={{ marginBottom: '1.8rem', fontSize: '1.3rem' }}>Let's Start a Conversation</h4>
                <ContactForm onSuccess={handleSuccess} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
