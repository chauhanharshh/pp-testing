'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const servicesList = [
  'Branding & Identity',
  'UI/UX Design',
  'Web Development',
  'Marketing & Growth',
  'Design Support Retainer',
  'Other Inquiry',
];

const budgetRanges = [
  'Under ₹20,000',
  '₹20k – ₹50,000',
  '₹50k – ₹1,00,000',
  '₹1,00,000+',
];

// Helper to map incoming service query strings to valid list items
const matchService = (param: string | null): string => {
  if (!param) return 'Branding & Identity';
  const clean = decodeURIComponent(param).toLowerCase().trim();
  const found = servicesList.find((s) => {
    const sLow = s.toLowerCase();
    return (
      sLow === clean ||
      sLow.includes(clean) ||
      clean.includes(sLow) ||
      (clean.includes('brand') && sLow.includes('brand')) ||
      (clean.includes('ui') && sLow.includes('ui')) ||
      (clean.includes('web') && sLow.includes('web')) ||
      (clean.includes('growth') && sLow.includes('growth')) ||
      (clean.includes('market') && sLow.includes('market')) ||
      (clean.includes('retain') && sLow.includes('retain'))
    );
  });
  return found || 'Branding & Identity';
};

// Input sanitization helpers
const sanitizeText = (str: string, maxLength = 100): string => {
  if (!str) return '';
  return str
    .replace(/<[^>]*>?/gm, '') // Remove HTML tags
    .replace(/[<>'"&]/g, '')   // Strip special HTML injection characters
    .slice(0, maxLength);
};

const sanitizeName = (str: string): string => {
  if (!str) return '';
  return str
    .replace(/<[^>]*>?/gm, '')
    .replace(/[^a-zA-Z\s\-']/g, '') // Only allow letters, spaces, hyphens, apostrophes
    .slice(0, 50);
};

const sanitizePhone = (str: string): string => {
  if (!str) return '';
  return str
    .replace(/[^0-9+\s\-()]/g, '') // Only allow digits, plus, hyphens, parentheses, and spaces
    .slice(0, 20);
};

const sanitizeEmail = (str: string): string => {
  if (!str) return '';
  return str
    .replace(/<[^>]*>?/gm, '')
    .replace(/[^\w.@+\-]/g, '')
    .toLowerCase()
    .trim()
    .slice(0, 100);
};

const sanitizeMessage = (str: string): string => {
  if (!str) return '';
  return str
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<[^>]*>?/gm, '')
    .slice(0, 2000);
};

function ContactFormContent() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get('service');

  const [selectedServices, setSelectedServices] = useState<string[]>(['Branding & Identity']);
  const [selectedBudget, setSelectedBudget] = useState<string>(''); // Unselected by default
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (serviceParam) {
      const matched = matchService(serviceParam);
      setSelectedServices([matched]);
    }
  }, [serviceParam]);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const toggleService = (service: string) => {
    if (selectedServices.includes(service)) {
      if (selectedServices.length > 1) {
        setSelectedServices(selectedServices.filter((s) => s !== service));
      }
    } else {
      setSelectedServices([...selectedServices, service]);
    }
  };

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    let sanitized = value;
    if (field === 'firstName' || field === 'lastName') {
      sanitized = sanitizeName(value);
    } else if (field === 'phone') {
      sanitized = sanitizePhone(value);
    } else if (field === 'email') {
      sanitized = sanitizeEmail(value);
    } else if (field === 'company') {
      sanitized = sanitizeText(value, 100);
    } else if (field === 'message') {
      sanitized = sanitizeMessage(value);
    }

    setFormData((prev) => ({ ...prev, [field]: sanitized }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    const cleanFirstName = formData.firstName.trim();
    const cleanEmail = formData.email.trim();

    if (!cleanFirstName) {
      newErrors.firstName = 'First name is required';
    } else if (cleanFirstName.length < 2) {
      newErrors.firstName = 'First name must be at least 2 characters';
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!cleanEmail) {
      newErrors.email = 'Work email is required';
    } else if (!emailRegex.test(cleanEmail)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (formData.phone) {
      const numericPhone = formData.phone.replace(/[^0-9]/g, '');
      if (numericPhone.length > 0 && numericPhone.length < 7) {
        newErrors.phone = 'Please enter a valid phone number';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          selectedServices,
          selectedBudget,
          message: formData.message,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit inquiry. Please try again.');
      }

      setSubmitted(true);
    } catch (err: any) {
      console.error('Contact submission error:', err);
      setSubmitError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      company: '',
      message: '',
    });
    setErrors({});
    setSelectedBudget('');
    setSubmitError(null);
    setSubmitted(false);
  };

  return (
    <main style={{ background: 'var(--bg-primary, #f2f2f0)', minHeight: '100vh', paddingTop: '110px' }}>
        {/* Page Hero Header */}
        <section style={{ padding: '40px 0 50px' }}>
          <div className="container" style={{ maxWidth: '1240px' }}>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '12px',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
                marginBottom: '16px',
              }}
            >
              01 / START A CONVERSATION
            </div>

            <h1
              style={{
                fontSize: 'clamp(40px, 6.5vw, 84px)',
                lineHeight: 1.05,
                fontWeight: 700,
                color: 'var(--text-black)',
                letterSpacing: '-0.03em',
                maxWidth: '920px',
                marginBottom: '20px',
              }}
            >
              Let&apos;s build something <br />
              <em style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 400, color: 'var(--text-muted)' }}>
                extraordinary together.
              </em>
            </h1>

            <p
              style={{
                fontSize: '18px',
                lineHeight: 1.6,
                color: 'var(--text-muted)',
                maxWidth: '620px',
              }}
            >
              Have a bold vision or need a strategic design overhaul? Share your project details below, and our team will get back to you within 24 hours.
            </p>
          </div>
        </section>

        {/* Main Content: Split Grid */}
        <section style={{ paddingBottom: '100px' }}>
          <div className="container" style={{ maxWidth: '1240px' }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1.25fr 0.75fr',
                gap: '48px',
                alignItems: 'start',
              }}
              className="contact-layout-grid"
            >
              {/* Left Column: Interactive Project Inquiry Card */}
              <div
                style={{
                  background: 'var(--bg-white, #ffffff)',
                  borderRadius: '24px',
                  padding: 'clamp(28px, 4vw, 48px)',
                  border: '1px solid var(--border-light, rgba(0,0,0,0.08))',
                  boxShadow: '0 4px 24px rgba(0,0,0,0.03)',
                }}
              >
                {submitted ? (
                  <div style={{ textAlign: 'center', padding: '60px 20px' }}>
                    <div
                      style={{
                        width: '64px',
                        height: '64px',
                        borderRadius: '50%',
                        background: 'var(--bg-dark, #0a0a0a)',
                        color: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '28px',
                        margin: '0 auto 24px',
                      }}
                    >
                      ✓
                    </div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '32px',
                        fontStyle: 'italic',
                        color: 'var(--text-black)',
                        marginBottom: '12px',
                      }}
                    >
                      Message Received
                    </h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '16px', lineHeight: 1.6, maxWidth: '440px', margin: '0 auto 28px' }}>
                      Thank you for reaching out! Our team in Haridwar will review your project brief and reply within 24 hours.
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="btn btn-dark"
                      style={{ display: 'inline-flex' }}
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                    {/* Section 1: Services Selector */}
                    <div>
                      <label
                        style={{
                          display: 'block',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '11px',
                          textTransform: 'uppercase',
                          letterSpacing: '0.08em',
                          color: 'var(--text-muted)',
                          marginBottom: '14px',
                        }}
                      >
                        01 / What services do you need?
                      </label>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                        {servicesList.map((service) => {
                          const active = selectedServices.includes(service);
                          return (
                            <button
                              key={service}
                              type="button"
                              onClick={() => toggleService(service)}
                              style={{
                                padding: '10px 18px',
                                borderRadius: '999px',
                                border: active
                                  ? '1px solid var(--text-black, #0a0a0a)'
                                  : '1px solid var(--border-medium, rgba(0,0,0,0.12))',
                                background: active ? 'var(--text-black, #0a0a0a)' : 'transparent',
                                color: active ? '#ffffff' : 'var(--text-black, #0a0a0a)',
                                fontSize: '13px',
                                fontWeight: active ? 600 : 500,
                                cursor: 'pointer',
                                transition: 'all 0.2s ease',
                              }}
                            >
                              {active ? '✓ ' : '+ '}
                              {service}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Section 2: Budget Selector */}
                    <div>
                      <label
                        style={{
                          display: 'block',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '11px',
                          textTransform: 'uppercase',
                          letterSpacing: '0.08em',
                          color: 'var(--text-muted)',
                          marginBottom: '14px',
                        }}
                      >
                        02 / Approximate project budget
                      </label>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                        {budgetRanges.map((range) => {
                          const active = selectedBudget === range;
                          return (
                            <button
                              key={range}
                              type="button"
                              onClick={() => setSelectedBudget((prev) => (prev === range ? '' : range))}
                              style={{
                                padding: '8px 16px',
                                borderRadius: '999px',
                                border: active
                                  ? '1px solid var(--text-black, #0a0a0a)'
                                  : '1px solid var(--border-medium, rgba(0,0,0,0.12))',
                                background: active ? 'var(--text-black, #0a0a0a)' : 'transparent',
                                color: active ? '#ffffff' : 'var(--text-black, #0a0a0a)',
                                fontSize: '13px',
                                fontWeight: active ? 600 : 500,
                                cursor: 'pointer',
                                transition: 'all 0.2s ease',
                              }}
                            >
                              {range}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Section 3: Contact Details */}
                    <div>
                      <label
                        style={{
                          display: 'block',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '11px',
                          textTransform: 'uppercase',
                          letterSpacing: '0.08em',
                          color: 'var(--text-muted)',
                          marginBottom: '16px',
                        }}
                      >
                        03 / Your contact details
                      </label>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        {/* Name Fields */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }} className="contact-name-row">
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-black)' }}>First Name *</span>
                            <input
                              type="text"
                              required
                              value={formData.firstName}
                              onChange={(e) => handleInputChange('firstName', e.target.value)}
                              placeholder="First name"
                              maxLength={50}
                              style={{
                                padding: '14px 16px',
                                borderRadius: '12px',
                                border: errors.firstName
                                  ? '1px solid #e53e3e'
                                  : '1px solid var(--border-medium, rgba(0,0,0,0.12))',
                                background: 'var(--bg-primary, #f2f2f0)',
                                fontFamily: 'var(--font-sans)',
                                fontSize: '15px',
                                color: 'var(--text-black)',
                                outline: 'none',
                              }}
                            />
                            {errors.firstName && (
                              <span style={{ fontSize: '11px', color: '#e53e3e', fontFamily: 'var(--font-mono)' }}>
                                {errors.firstName}
                              </span>
                            )}
                          </div>

                          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-black)' }}>Last Name</span>
                            <input
                              type="text"
                              value={formData.lastName}
                              onChange={(e) => handleInputChange('lastName', e.target.value)}
                              placeholder="Last name"
                              maxLength={50}
                              style={{
                                padding: '14px 16px',
                                borderRadius: '12px',
                                border: '1px solid var(--border-medium, rgba(0,0,0,0.12))',
                                background: 'var(--bg-primary, #f2f2f0)',
                                fontFamily: 'var(--font-sans)',
                                fontSize: '15px',
                                color: 'var(--text-black)',
                                outline: 'none',
                              }}
                            />
                          </div>
                        </div>

                        {/* Email Field */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-black)' }}>Work Email *</span>
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => handleInputChange('email', e.target.value)}
                            placeholder="name@company.com"
                            maxLength={100}
                            style={{
                              padding: '14px 16px',
                              borderRadius: '12px',
                              border: errors.email
                                ? '1px solid #e53e3e'
                                : '1px solid var(--border-medium, rgba(0,0,0,0.12))',
                              background: 'var(--bg-primary, #f2f2f0)',
                              fontFamily: 'var(--font-sans)',
                              fontSize: '15px',
                              color: 'var(--text-black)',
                              outline: 'none',
                            }}
                          />
                          {errors.email && (
                            <span style={{ fontSize: '11px', color: '#e53e3e', fontFamily: 'var(--font-mono)' }}>
                              {errors.email}
                            </span>
                          )}
                        </div>

                        {/* Phone / Company Row */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }} className="contact-name-row">
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-black)' }}>Phone Number</span>
                            <input
                              type="tel"
                              value={formData.phone}
                              onChange={(e) => handleInputChange('phone', e.target.value)}
                              placeholder="Phone number"
                              maxLength={20}
                              style={{
                                padding: '14px 16px',
                                borderRadius: '12px',
                                border: errors.phone
                                  ? '1px solid #e53e3e'
                                  : '1px solid var(--border-medium, rgba(0,0,0,0.12))',
                                background: 'var(--bg-primary, #f2f2f0)',
                                fontFamily: 'var(--font-sans)',
                                fontSize: '15px',
                                color: 'var(--text-black)',
                                outline: 'none',
                              }}
                            />
                            {errors.phone && (
                              <span style={{ fontSize: '11px', color: '#e53e3e', fontFamily: 'var(--font-mono)' }}>
                                {errors.phone}
                              </span>
                            )}
                          </div>

                          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-black)' }}>Company / Brand</span>
                            <input
                              type="text"
                              value={formData.company}
                              onChange={(e) => handleInputChange('company', e.target.value)}
                              placeholder="Company or brand name"
                              maxLength={100}
                              style={{
                                padding: '14px 16px',
                                borderRadius: '12px',
                                border: '1px solid var(--border-medium, rgba(0,0,0,0.12))',
                                background: 'var(--bg-primary, #f2f2f0)',
                                fontFamily: 'var(--font-sans)',
                                fontSize: '15px',
                                color: 'var(--text-black)',
                                outline: 'none',
                              }}
                            />
                          </div>
                        </div>

                        {/* Project Description */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-black)' }}>Tell us about your project</span>
                          <textarea
                            rows={4}
                            value={formData.message}
                            onChange={(e) => handleInputChange('message', e.target.value)}
                            placeholder="Briefly describe your goals, timeline, and what you want to achieve..."
                            maxLength={2000}
                            style={{
                              padding: '14px 16px',
                              borderRadius: '12px',
                              border: '1px solid var(--border-medium, rgba(0,0,0,0.12))',
                              background: 'var(--bg-primary, #f2f2f0)',
                              fontFamily: 'var(--font-sans)',
                              fontSize: '15px',
                              color: 'var(--text-black)',
                              outline: 'none',
                              resize: 'vertical',
                            }}
                          ></textarea>
                        </div>
                      </div>
                    </div>

                    {submitError && (
                      <div
                        style={{
                          padding: '12px 16px',
                          borderRadius: '10px',
                          background: '#fff5f5',
                          border: '1px solid #fed7d7',
                          color: '#c53030',
                          fontSize: '13px',
                          fontFamily: 'var(--font-mono)',
                        }}
                      >
                        ⚠️ {submitError}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn btn-dark"
                      style={{
                        padding: '16px 28px',
                        fontSize: '15px',
                        fontWeight: 600,
                        borderRadius: '12px',
                        width: '100%',
                        justifyContent: 'center',
                        opacity: isSubmitting ? 0.7 : 1,
                        cursor: isSubmitting ? 'not-allowed' : 'pointer',
                      }}
                    >
                      {isSubmitting ? 'Sending Inquiry...' : 'Submit Project Inquiry →'}
                    </button>
                  </form>
                )}
              </div>

              {/* Right Column: Studio Card & Details */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
                {/* Studio Location Card */}
                <div
                  style={{
                    background: 'var(--bg-white, #ffffff)',
                    borderRadius: '24px',
                    padding: '36px',
                    border: '1px solid var(--border-light, rgba(0,0,0,0.08))',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '11px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.12em',
                      color: 'var(--text-muted)',
                      marginBottom: '12px',
                    }}
                  >
                    Studio & Headquarters
                  </div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '28px',
                      fontStyle: 'italic',
                      color: 'var(--text-black)',
                      marginBottom: '12px',
                    }}
                  >
                    Haridwar, India
                  </h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '15px', lineHeight: 1.6, marginBottom: '20px' }}>
                    Haridwar, Uttarakhand, India <br />
                    Serving clients worldwide across India, USA, UK, and UAE.
                  </p>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '12px',
                      color: 'var(--text-black)',
                      padding: '10px 14px',
                      background: 'var(--bg-primary, #f2f2f0)',
                      borderRadius: '8px',
                      display: 'inline-block',
                    }}
                  >
                    Mon – Sat: 9:00 AM – 7:00 PM IST
                  </div>
                </div>

                {/* Direct Connect Card */}
                <div
                  style={{
                    background: 'var(--bg-white, #ffffff)',
                    borderRadius: '24px',
                    padding: '36px',
                    border: '1px solid var(--border-light, rgba(0,0,0,0.08))',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '11px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.12em',
                      color: 'var(--text-muted)',
                      marginBottom: '12px',
                    }}
                  >
                    Direct Lines
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '24px' }}>
                    <a
                      href="tel:+917668191106"
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '18px',
                        fontWeight: 600,
                        color: 'var(--text-black)',
                        textDecoration: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <span>+91 7668191106</span>
                      <span>↗</span>
                    </a>
                    <a
                      href="mailto:hello@promopartners.com"
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '16px',
                        color: 'var(--text-black)',
                        textDecoration: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <span>hello@promopartners.com</span>
                      <span>↗</span>
                    </a>
                  </div>

                  <div style={{ borderTop: '1px solid var(--border-light, rgba(0,0,0,0.08))', paddingTop: '20px' }}>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-black)', marginBottom: '10px' }}>
                      Follow Our Work
                    </div>
                    <div style={{ display: 'flex', gap: '16px' }}>
                      <a
                        href="https://www.instagram.com/promopartnersindia/"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          fontSize: '14px',
                          color: 'var(--text-black)',
                          fontWeight: 500,
                          textDecoration: 'none',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          transition: 'opacity 0.2s',
                        }}
                      >
                        <span>Instagram</span>
                        <span>↗</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* What Happens Next Card */}
                <div
                  style={{
                    background: 'transparent',
                    borderRadius: '24px',
                    padding: '24px 32px',
                    border: '1px dashed var(--border-medium, rgba(0,0,0,0.18))',
                  }}
                >
                  <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-black)', marginBottom: '12px' }}>
                    ⚡ What happens next?
                  </div>
                  <ul style={{ paddingLeft: '18px', margin: 0, color: 'var(--text-muted)', fontSize: '14px', lineHeight: 1.7 }}>
                    <li>We review your inquiry within 24 hours.</li>
                    <li>We schedule a free 30-minute discovery call.</li>
                    <li>You receive a tailored project scope & proposal.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
  );
}

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <Suspense fallback={<div style={{ minHeight: '100vh', background: 'var(--bg-primary, #f2f2f0)', paddingTop: '110px' }} />}>
        <ContactFormContent />
      </Suspense>
      <Footer />
    </>
  );
}
