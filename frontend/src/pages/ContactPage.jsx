import React, { useState } from 'react';
import { SEO } from '../components/common/SEO';
import { 
  PhoneCall, 
  Mail, 
  MapPin, 
  Clock, 
  MessageCircle, 
  Send, 
  CheckCircle2,
  Calendar,
  AlertCircle,
  Loader2
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { CLINIC_INFO } from '../utils/clinicData';
import { api } from '../services/api';

export const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'General Enquiry',
    message: ''
  });
  const [honeypot, setHoneypot] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isPartial, setIsPartial] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    // Client-side quick validation
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      setErrorMessage("Please enter your full name (minimum 2 characters).");
      return;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }
    if (!formData.message.trim() || formData.message.trim().length < 5) {
      setErrorMessage("Please enter your message (minimum 5 characters).");
      return;
    }

    setLoading(true);

    try {
      const payload = {
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        subject: formData.subject,
        message: formData.message.trim(),
        website: honeypot // Anti-bot honeypot field
      };

      const response = await api.sendEnquiryEmail(payload);

      if (response && response.success) {
        setSubmitted(true);
        setIsPartial(Boolean(response.partial));
        setSuccessMessage(response.message || "Thank you for contacting Fatima Clinic. Your enquiry has been submitted successfully.");
      } else {
        throw new Error((response && response.message) || "Failed to submit enquiry. Please try again.");
      }
    } catch (err) {
      console.error("[Contact Page] Submission error:", err);
      setErrorMessage(err.message || "Failed to send enquiry. Please check your connection or contact our clinic helpline directly.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setIsPartial(false);
    setErrorMessage('');
    setSuccessMessage('');
    setFormData({
      name: '',
      phone: '',
      email: '',
      subject: 'General Enquiry',
      message: ''
    });
    setHoneypot('');
  };

  return (
    <>
      <SEO 
        title="Contact Us"
        description="Contact Fatima Clinic. Find our clinic address, phone number, WhatsApp consultation link, operating hours, and location directions."
      />

      {/* Header */}
      <section className="bg-gradient-to-b from-[#F3FAFA] to-white py-16 border-b border-[#E4E7EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#A7E7DD] text-[#0FA58C] text-xs font-semibold uppercase tracking-wider mb-4 font-ui">
            Clinic Concierge
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-[#0B2D58] tracking-tight">
            Contact Fatima Clinic
          </h1>
          <p className="mt-4 text-[#667085] text-base leading-relaxed">
            Have questions about our treatments, product availability, or scheduling? Reach our patient care desk directly.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Col: Contact Information Cards */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Main Consultation Centre Card */}
              <div className="p-6 rounded-2xl bg-white border-2 border-[#A7E7DD] shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full bg-teal-50 text-[#0FA58C] text-[11px] font-bold uppercase tracking-wider">
                    Main Consultation Centre
                  </span>
                  <MapPin className="w-5 h-5 text-[#0FA58C]" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-lg text-[#0B2D58]">
                    Fatima's General &amp; Laser Skin Hair Clinic
                  </h3>
                  <p className="text-xs text-[#667085] mt-1 leading-relaxed">
                    Our primary consultation centre for General Medicine, Skin Care, Hair Treatments, Hair Transplant, PRP Therapy, Chemical Peels, Laser Hair Removal and Family Healthcare.
                  </p>
                </div>
                <div className="text-xs text-[#344054] space-y-1 bg-[#F3FAFA] p-3 rounded-xl border border-teal-100">
                  <strong className="text-[#0B2D58] block">Address:</strong>
                  Shop No. 1, Meadows Park CHS, Aqsa Masjid Road, Shastri Nagar, Jogeshwari West, Mumbai – 400102
                </div>
                <div className="pt-1 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] text-[#667085] block">Direct Phone Lines</span>
                    <div className="text-sm font-bold text-[#0B2D58]">
                      <a href="tel:8082569045" className="hover:text-[#0FA58C]">8082569045</a> | <a href="tel:9892326765" className="hover:text-[#0FA58C]">9892326765</a>
                    </div>
                  </div>
                  <a 
                    href="https://wa.me/918082569045" 
                    target="_blank" 
                    rel="noreferrer"
                    className="p-2.5 rounded-xl bg-[#0FA58C]/10 text-[#0FA58C] hover:bg-[#0FA58C] hover:text-white transition-colors"
                    title="WhatsApp"
                  >
                    <MessageCircle className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Secondary Centre Card */}
              <div className="p-6 rounded-2xl bg-[#F3FAFA] border border-[#E4E7EC] shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold uppercase tracking-wider">
                    Also Consulting At
                  </span>
                  <MapPin className="w-5 h-5 text-slate-500" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-lg text-[#0B2D58]">
                    ASHMJ Diagnostic &amp; Daycare
                  </h3>
                </div>
                <div className="text-xs text-[#344054] space-y-1 bg-white p-3 rounded-xl border border-slate-200">
                  <strong className="text-[#0B2D58] block">Address:</strong>
                  Shop No 2, Sunmeet Trade Point, SV Road, Amboli Naka, Andheri (w), Mumbai 400058.
                </div>
              </div>

              {/* Working Hours Card */}
              <div className="p-6 rounded-2xl bg-[#0B2D58] text-white space-y-3">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-[#A7E7DD]" />
                  <h3 className="font-serif font-bold text-lg text-white">Daily Consultation Timings</h3>
                </div>
                <div className="space-y-2 text-xs pt-1 border-t border-[#16437E]">
                  <div className="flex justify-between items-center py-1 border-b border-[#16437E]/60">
                    <span className="text-slate-300">Morning Shift:</span>
                    <strong className="text-[#A7E7DD] text-sm">11:30 AM &ndash; 3:00 PM (11:30 &ndash; 15:00)</strong>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-slate-300">Evening Shift:</span>
                    <strong className="text-[#A7E7DD] text-sm">7:30 PM &ndash; 11:30 PM (19:30 &ndash; 23:30)</strong>
                  </div>
                </div>
                <div className="pt-2">
                  <Link to="/book-appointment" className="btn-teal text-xs w-full py-2.5 justify-center">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Book Private Consultation Online</span>
                  </Link>
                </div>
              </div>

            </div>

            {/* Right Col: Contact Message Form */}
            <div className="lg:col-span-7">
              <div className="p-8 sm:p-10 rounded-3xl bg-[#F3FAFA] border border-[#A7E7DD]">
                
                {submitted ? (
                  <div className="text-center py-12 space-y-4">
                    <div className="w-14 h-14 rounded-full bg-[#A7E7DD]/50 text-[#0FA58C] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-serif font-bold text-[#0B2D58]">Enquiry Submitted</h3>
                    
                    <div className="p-4 rounded-xl bg-teal-50 border border-[#A7E7DD] text-xs sm:text-sm text-[#0B2D58] max-w-lg mx-auto font-medium leading-relaxed">
                      {successMessage || "Thank you for contacting Fatima Clinic. Your enquiry has been submitted successfully."}
                    </div>

                    {isPartial && (
                      <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs max-w-lg mx-auto text-left flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <span>Note: Our clinic desk received your message, but the automated confirmation email to your address could not be delivered. Our team will reach you directly on your phone/WhatsApp.</span>
                      </div>
                    )}

                    <p className="text-xs text-[#667085] max-w-md mx-auto pt-2">
                      Our patient coordinator will review your request and get in touch with you promptly.
                    </p>
                    
                    <button
                      onClick={handleReset}
                      className="btn-outline-navy text-xs py-2 px-5 mt-2"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Anti-spam honeypot field (hidden from genuine users) */}
                    <input
                      type="text"
                      name="website"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                      className="hidden pointer-events-none select-none"
                      aria-hidden="true"
                    />

                    <div>
                      <h3 className="text-2xl font-serif font-bold text-[#0B2D58]">
                        Send Us a Message
                      </h3>
                      <p className="text-xs sm:text-sm text-[#667085] mt-1">
                        Fill in your details and our team will get in touch with you promptly.
                      </p>
                    </div>

                    {errorMessage && (
                      <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm flex items-start gap-2.5">
                        <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                        <div>
                          <strong className="block font-semibold">Could not send message</strong>
                          <span>{errorMessage}</span>
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#344054] mb-1 font-ui">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          disabled={loading}
                          placeholder="e.g. Rahul Sharma"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full p-3 rounded-xl border border-slate-300 text-sm text-[#0B2D58] bg-white focus:outline-none focus:ring-2 focus:ring-[#0FA58C] disabled:bg-slate-100"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#344054] mb-1 font-ui">
                          Mobile Number *
                        </label>
                        <input
                          type="tel"
                          required
                          disabled={loading}
                          placeholder="e.g. 9876543210"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full p-3 rounded-xl border border-slate-300 text-sm text-[#0B2D58] bg-white focus:outline-none focus:ring-2 focus:ring-[#0FA58C] disabled:bg-slate-100"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#344054] mb-1 font-ui">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          disabled={loading}
                          placeholder="e.g. rahul@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full p-3 rounded-xl border border-slate-300 text-sm text-[#0B2D58] bg-white focus:outline-none focus:ring-2 focus:ring-[#0FA58C] disabled:bg-slate-100"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#344054] mb-1 font-ui">
                          Subject
                        </label>
                        <select
                          value={formData.subject}
                          disabled={loading}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          className="w-full p-3 rounded-xl border border-slate-300 text-sm text-[#0B2D58] bg-white focus:outline-none focus:ring-2 focus:ring-[#0FA58C] disabled:bg-slate-100"
                        >
                          <option value="General Enquiry">General Clinic Enquiry</option>
                          <option value="Laser Hair Removal">Laser Hair Removal</option>
                          <option value="Acne Treatment">Acne / Chemical Peels</option>
                          <option value="Hair Transplant">Hair Transplant Assessment</option>
                          <option value="Product Enquiry">Skincare Product Purchase</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#344054] mb-1 font-ui">
                        Your Message *
                      </label>
                      <textarea
                        required
                        rows={4}
                        disabled={loading}
                        placeholder="Please describe your enquiry in detail..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full p-3 rounded-xl border border-slate-300 text-sm text-[#0B2D58] bg-white focus:outline-none focus:ring-2 focus:ring-[#0FA58C] disabled:bg-slate-100"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-teal text-sm py-3 px-8 w-full sm:w-auto shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Sending Enquiry...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Send Enquiry Message</span>
                        </>
                      )}
                    </button>
                  </form>
                )}

              </div>
            </div>

          </div>

        </div>
      </section>
    </>
  );
};
