import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, Send } from 'lucide-react';

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  city: '',
  interest: 'Teaching & Mentorship',
  motivation: '',
};

export function VolunteerForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!/^[0-9+\-\s()]{7,15}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!form.city.trim()) {
      nextErrors.city = 'Please enter your city.';
    }
    if (!form.motivation.trim() || form.motivation.trim().length < 10) {
      nextErrors.motivation = 'Please share a brief note (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
    setForm(initialForm);
  };

  return (
    <section id="volunteer" className="py-20 lg:py-28 bg-[#FFF9EF] bg-dot-pattern">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-[#2878D0]">
            Volunteer Registration
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#142B4A] mt-3">
            Join the Movement
          </h2>
          <p className="text-[#202B3C]/75 text-base sm:text-lg mt-3 max-w-2xl mx-auto">
            Lend your voice, time, and skills to help children discover the joy of reading and
            learning.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl shadow-xl border border-[#142B4A]/8 p-7 sm:p-10"
        >
          {submitted && (
            <div className="mb-7 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-sm">Thank you for your interest in KitaabSeKal!</p>
                <p className="text-xs mt-1 text-emerald-800">
                  We have received your volunteer details. Our team will connect with you soon.
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="fullName" className="block text-sm font-semibold text-[#142B4A] mb-1.5">
                  Full Name *
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="Aarav Sharma"
                  className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#2878D0]/40 ${
                    errors.fullName ? 'border-red-400 bg-red-50/40' : 'border-[#142B4A]/15'
                  }`}
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-[#142B4A] mb-1.5">
                  Email Address *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#2878D0]/40 ${
                    errors.email ? 'border-red-400 bg-red-50/40' : 'border-[#142B4A]/15'
                  }`}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-[#142B4A] mb-1.5">
                  Phone Number *
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#2878D0]/40 ${
                    errors.phone ? 'border-red-400 bg-red-50/40' : 'border-[#142B4A]/15'
                  }`}
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="city" className="block text-sm font-semibold text-[#142B4A] mb-1.5">
                  City *
                </label>
                <input
                  id="city"
                  name="city"
                  type="text"
                  value={form.city}
                  onChange={handleChange}
                  placeholder="Jaipur"
                  className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#2878D0]/40 ${
                    errors.city ? 'border-red-400 bg-red-50/40' : 'border-[#142B4A]/15'
                  }`}
                />
                {errors.city && (
                  <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> {errors.city}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="interest" className="block text-sm font-semibold text-[#142B4A] mb-1.5">
                Area of Interest
              </label>
              <select
                id="interest"
                name="interest"
                value={form.interest}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-[#142B4A]/15 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#2878D0]/40"
              >
                <option value="Teaching & Mentorship">Teaching &amp; Mentorship</option>
                <option value="Book Collection Drives">Book Collection Drives</option>
                <option value="Community Outreach & Awareness">Community Outreach &amp; Awareness</option>
                <option value="Event & Workshop Coordination">Event &amp; Workshop Coordination</option>
              </select>
            </div>

            <div>
              <label htmlFor="motivation" className="block text-sm font-semibold text-[#142B4A] mb-1.5">
                Why would you like to volunteer? *
              </label>
              <textarea
                id="motivation"
                name="motivation"
                rows={4}
                value={form.motivation}
                onChange={handleChange}
                placeholder="Tell us what inspires you to support children's education..."
                className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#2878D0]/40 ${
                  errors.motivation ? 'border-red-400 bg-red-50/40' : 'border-[#142B4A]/15'
                }`}
              />
              {errors.motivation && (
                <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.motivation}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#142B4A] text-white font-semibold text-base hover:bg-[#2878D0] transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer"
            >
              <Send className="w-4 h-4" />
              Join the Movement
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
