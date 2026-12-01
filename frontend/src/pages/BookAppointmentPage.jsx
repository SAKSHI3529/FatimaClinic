import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { SEO } from '../components/common/SEO';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  CheckCircle2, 
  ShieldCheck, 
  AlertCircle, 
  ArrowRight, 
  ArrowLeft,
  Printer,
  Sparkles,
  Lock,
  User,
  Phone,
  Mail,
  FileText,
  MessageCircle
} from 'lucide-react';
import { TREATMENTS, CLINIC_INFO, DOCTORS } from '../utils/clinicData';
import { api } from '../services/api';

export const BookAppointmentPage = () => {
  const location = useLocation();

  // Wizard Steps (1 to 5)
  const [currentStep, setCurrentStep] = useState(1);

  // Form State
  const [selectedTreatment, setSelectedTreatment] = useState(
    location.state?.preselectedTreatment || TREATMENTS[0].name
  );
  const [selectedDoctor, setSelectedDoctor] = useState(DOCTORS[0].name);
  
  // Date selection (default to tomorrow's date)
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const defaultDateStr = tomorrow.toISOString().split('T')[0];
  const [selectedDate, setSelectedDate] = useState(defaultDateStr);

  // Slots State
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [slotReason, setSlotReason] = useState('');

  // Patient Details
  const [patientDetails, setPatientDetails] = useState({
    name: '',
    phone: '',
    email: '',
    notes: ''
  });
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState({});

  // Submission State
  const [bookingLoading, setBookingLoading] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isPartialDelivery, setIsPartialDelivery] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  // Fetch slots whenever selectedDate changes
  useEffect(() => {
    if (selectedDate) {
      loadSlots(selectedDate);
    }
  }, [selectedDate]);

  const loadSlots = async (dateStr) => {
    setSlotsLoading(true);
    setSelectedSlot(null);
    try {
      const res = await api.getSlots(dateStr);
      if (res.available && res.slots) {
        setAvailableSlots(res.slots);
        setSlotReason('');
      } else {
        setAvailableSlots([]);
        setSlotReason(res.reason || 'No available slots for this date.');
      }
    } catch (err) {
      setAvailableSlots([]);
      setSlotReason('Unable to load appointment slots. Please select another date.');
    } finally {
      setSlotsLoading(false);
    }
  };

  // Step 4 Validation
  const validateDetails = () => {
    const errs = {};
    if (!patientDetails.name.trim()) errs.name = "Full Name is required.";
    if (!patientDetails.phone.trim() || patientDetails.phone.length < 10) {
      errs.phone = "Valid 10-digit mobile number is required.";
    }
    if (!patientDetails.email.trim() || !/\S+@\S+\.\S+/.test(patientDetails.email)) {
      errs.email = "Valid email address is required for booking confirmation.";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // Submit Appointment Request via Google SMTP Email API
  const handleConfirmBooking = async (e) => {
    e.preventDefault();
    if (!validateDetails()) return;
    if (bookingLoading) return; // Prevent accidental duplicate submissions

    setBookingLoading(true);
    setSubmitError('');

    try {
      const payload = {
        name: patientDetails.name,
        email: patientDetails.email,
        phone: patientDetails.phone,
        treatment: selectedTreatment,
        doctor: selectedDoctor,
        date: selectedDate,
        time: selectedSlot,
        message: patientDetails.notes,
        website: honeypot // Anti-bot honeypot field
      };

      const res = await api.sendAppointmentEmail(payload);

      if (res.success) {
        const bookingRef = `FC-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}-${Math.floor(1000 + Math.random() * 9000)}`;
        setConfirmedBooking({
          bookingId: bookingRef,
          ...payload,
          status: "REQUEST_RECEIVED"
        });
        setSuccessMessage(
          res.message || "Your appointment request has been submitted successfully. Our team will contact you shortly."
        );
        setIsPartialDelivery(!!res.partial);
        setCurrentStep(5);
      } else {
        setSubmitError(res.message || "Failed to submit appointment request. Please try again.");
      }
    } catch (err) {
      setSubmitError(err.message || "Unable to send appointment request. Please check your connection or contact the clinic directly.");
    } finally {
      setBookingLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      <SEO 
        title="Book Appointment"
        description="Book your verified consultation at Fatima Clinic. Select treatment, preferred date and time slot, and confirm your appointment directly."
      />

      <section className="py-12 bg-gradient-to-b from-[#F3FAFA] to-white min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#A7E7DD] text-[#0FA58C] text-xs font-semibold uppercase tracking-wider mb-2 font-ui">
              <ShieldCheck className="w-3.5 h-3.5" /> Direct Doctor Booking
            </span>
            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#0B2D58] tracking-tight">
              Book Your Consultation
            </h1>
            <p className="text-[#667085] text-sm mt-2 max-w-lg mx-auto">
              Select your preferred treatment, date, and available time slot to schedule your consultation with Dr. Parvez Shaikh (MBBS).
            </p>
          </div>

          {/* Stepper Wizard Progress Bar (5 Steps) */}
          <div className="mb-10 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
            <div className="grid grid-cols-5 gap-2 text-center text-xs font-ui">
              {[
                { num: 1, label: "Treatment" },
                { num: 2, label: "Date" },
                { num: 3, label: "Slot" },
                { num: 4, label: "Details" },
                { num: 5, label: "Confirmed" }
              ].map((step) => (
                <div key={step.num} className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold mb-1 transition-all ${
                    currentStep === step.num
                      ? 'bg-[#0FA58C] text-white ring-4 ring-[#A7E7DD]/50'
                      : currentStep > step.num
                      ? 'bg-[#0B2D58] text-white'
                      : 'bg-slate-100 text-slate-400'
                  }`}>
                    {currentStep > step.num ? <CheckCircle2 className="w-4 h-4" /> : step.num}
                  </div>
                  <span className={`hidden sm:block text-[11px] font-semibold ${
                    currentStep >= step.num ? 'text-[#0B2D58]' : 'text-slate-400'
                  }`}>
                    {step.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Wizard Card Body */}
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#A7E7DD] shadow-xl">
            
            {/* STEP 1: Select Treatment */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-serif font-bold text-[#0B2D58]">
                    Step 1: Select Your Treatment or Consultation
                  </h2>
                  <p className="text-xs sm:text-sm text-[#667085] mt-1">
                    Choose the primary medical procedure or dermatological evaluation you wish to book.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {TREATMENTS.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setSelectedTreatment(t.name)}
                      className={`p-4 rounded-xl text-left border transition-all flex flex-col justify-between ${
                        selectedTreatment === t.name
                          ? 'border-[#0FA58C] bg-[#F3FAFA] ring-2 ring-[#0FA58C]/20 shadow-sm'
                          : 'border-slate-200 hover:border-[#A7E7DD] hover:bg-slate-50'
                      }`}
                    >
                      <div>
                        <div className="flex justify-between items-start">
                          <h4 className="font-serif font-bold text-sm text-[#0B2D58]">{t.name}</h4>
                          <span className="text-[10px] font-bold text-[#0FA58C] bg-white px-2 py-0.5 rounded border border-[#A7E7DD]">
                            {t.category}
                          </span>
                        </div>
                        <p className="text-xs text-[#667085] mt-1 line-clamp-2">{t.shortDesc}</p>
                      </div>
                      <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
                        <span>Duration: {t.duration.split(' ')[0]} mins</span>
                        {selectedTreatment === t.name && (
                          <span className="text-[#0FA58C] font-bold flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Selected
                          </span>
                        )}
                      </div>
                    </button>
                  ))}
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    onClick={() => setCurrentStep(2)}
                    className="btn-teal text-sm py-3 px-6"
                  >
                    <span>Proceed to Select Date</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: Select Date */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-serif font-bold text-[#0B2D58]">
                    Step 2: Choose Your Appointment Date
                  </h2>
                  <p className="text-xs sm:text-sm text-[#667085] mt-1">
                    Fatima Clinic is open Monday to Saturday. Morning: 11:30 AM &ndash; 3:00 PM | Evening: 7:30 PM &ndash; 11:30 PM.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#F3FAFA] border border-[#A7E7DD] max-w-md mx-auto text-center space-y-4">
                  <label htmlFor="date-picker" className="block text-sm font-bold text-[#0B2D58]">
                    Select Appointment Date:
                  </label>
                  <input
                    id="date-picker"
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="p-3 border-2 border-[#0FA58C] rounded-xl text-base font-bold text-[#0B2D58] bg-white focus:outline-none focus:ring-4 focus:ring-[#A7E7DD]/50"
                  />
                  <p className="text-xs text-[#667085]">
                    Selected Date: <strong className="text-[#0B2D58]">{new Date(selectedDate).toDateString()}</strong>
                  </p>
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <button
                    onClick={() => setCurrentStep(1)}
                    className="btn-outline-navy text-xs sm:text-sm py-2.5 px-5"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                  <button
                    onClick={() => setCurrentStep(3)}
                    className="btn-teal text-xs sm:text-sm py-2.5 px-6"
                  >
                    <span>View Available Time Slots</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Select Time Slot */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-serif font-bold text-[#0B2D58]">
                    Step 3: Select Available Time Slot
                  </h2>
                  <p className="text-xs sm:text-sm text-[#667085] mt-1">
                    Real-time doctor schedule for <strong className="text-[#0B2D58]">{new Date(selectedDate).toDateString()}</strong>. Already booked slots are disabled.
                  </p>
                </div>

                {slotsLoading ? (
                  <div className="py-12 text-center text-sm font-medium text-[#667085]">
                    Loading real-time clinic slots...
                  </div>
                ) : slotReason ? (
                  <div className="p-6 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 text-sm text-center">
                    <AlertCircle className="w-6 h-6 mx-auto mb-2 text-amber-600" />
                    <p className="font-semibold">{slotReason}</p>
                    <button
                      onClick={() => setCurrentStep(2)}
                      className="mt-3 text-xs underline font-bold"
                    >
                      Choose another date
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {['Morning', 'Evening'].map((period) => {
                      const periodSlots = availableSlots.filter(s => s.period === period);
                      if (periodSlots.length === 0) return null;

                      return (
                        <div key={period}>
                          <h4 className="text-xs uppercase font-bold text-slate-500 tracking-wider mb-2.5 font-ui">
                            {period} Shift ({period === 'Morning' ? '11:30 AM – 3:00 PM' : '7:30 PM – 11:30 PM'})
                          </h4>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                            {periodSlots.map((slot, i) => (
                              <button
                                key={i}
                                type="button"
                                disabled={slot.isBooked}
                                onClick={() => setSelectedSlot(slot.time)}
                                className={`p-3 rounded-xl text-center text-xs font-bold transition-all ${
                                  slot.isBooked
                                    ? 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed line-through'
                                    : selectedSlot === slot.time
                                    ? 'bg-[#0FA58C] text-white shadow-md ring-2 ring-[#0FA58C]'
                                    : 'bg-white border border-[#A7E7DD] text-[#0B2D58] hover:border-[#0FA58C] hover:bg-[#F3FAFA]'
                                }`}
                              >
                                {slot.time}
                                {slot.isBooked && (
                                  <span className="block text-[9px] font-normal text-slate-400">Booked</span>
                                )}
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                <div className="pt-4 flex items-center justify-between border-t border-slate-100">
                  <button
                    onClick={() => setCurrentStep(2)}
                    className="btn-outline-navy text-xs sm:text-sm py-2.5 px-5"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Change Date</span>
                  </button>
                  <button
                    disabled={!selectedSlot}
                    onClick={() => setCurrentStep(4)}
                    className={`btn-teal text-xs sm:text-sm py-2.5 px-6 ${
                      !selectedSlot ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                  >
                    <span>Proceed to Patient Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: Patient Details & Direct Confirmation */}
            {currentStep === 4 && (
              <form onSubmit={handleConfirmBooking} className="space-y-6">
                <div>
                  <h2 className="text-xl font-serif font-bold text-[#0B2D58]">
                    Step 4: Enter Patient Details
                  </h2>
                  <p className="text-xs sm:text-sm text-[#667085] mt-1">
                    Booking summary: <strong className="text-[#0B2D58]">{selectedTreatment}</strong> on{' '}
                    <strong className="text-[#0B2D58]">{selectedDate} ({selectedSlot})</strong>.
                  </p>
                </div>

                {/* Honeypot field (hidden from legitimate users, catches spambots) */}
                <input 
                  type="text" 
                  name="website" 
                  value={honeypot} 
                  onChange={(e) => setHoneypot(e.target.value)} 
                  tabIndex="-1" 
                  autoComplete="off" 
                  className="hidden" 
                  aria-hidden="true" 
                />

                {/* API Error Notification */}
                {submitError && (
                  <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm flex items-start gap-2.5">
                    <AlertCircle className="w-5 h-5 flex-shrink-0 text-red-600 mt-0.5" />
                    <div>
                      <p className="font-bold">Submission Notice</p>
                      <p className="mt-0.5">{submitError}</p>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#344054] mb-1.5 font-ui">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="e.g. Ayesha Sharma"
                        value={patientDetails.name}
                        onChange={(e) => setPatientDetails({ ...patientDetails, name: e.target.value })}
                        className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm text-[#0B2D58] focus:outline-none focus:ring-2 focus:ring-[#0FA58C] ${
                          errors.name ? 'border-red-400 bg-red-50' : 'border-[#CBD5E1] bg-white'
                        }`}
                      />
                    </div>
                    {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#344054] mb-1.5 font-ui">
                      Mobile Number (WhatsApp) *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        placeholder="e.g. 9876543210"
                        value={patientDetails.phone}
                        onChange={(e) => setPatientDetails({ ...patientDetails, phone: e.target.value })}
                        className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm text-[#0B2D58] focus:outline-none focus:ring-2 focus:ring-[#0FA58C] ${
                          errors.phone ? 'border-red-400 bg-red-50' : 'border-[#CBD5E1] bg-white'
                        }`}
                      />
                    </div>
                    {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#344054] mb-1.5 font-ui">
                    Email Address (For Confirmation) *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      placeholder="e.g. ayesha@example.com"
                      value={patientDetails.email}
                      onChange={(e) => setPatientDetails({ ...patientDetails, email: e.target.value })}
                      className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm text-[#0B2D58] focus:outline-none focus:ring-2 focus:ring-[#0FA58C] ${
                        errors.email ? 'border-red-400 bg-red-50' : 'border-[#CBD5E1] bg-white'
                      }`}
                    />
                  </div>
                  {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#344054] mb-1.5 font-ui">
                    Clinical Notes or Medical History (Optional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Describe any active skin/hair concerns, medications, or past treatments..."
                    value={patientDetails.notes}
                    onChange={(e) => setPatientDetails({ ...patientDetails, notes: e.target.value })}
                    className="w-full p-3 rounded-xl border border-[#CBD5E1] text-sm text-[#0B2D58] focus:outline-none focus:ring-2 focus:ring-[#0FA58C]"
                  />
                </div>

                {/* Appointment Request Note */}
                <div className="p-4 rounded-xl bg-[#F3FAFA] border border-[#A7E7DD] flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#0FA58C] flex-shrink-0 mt-0.5" />
                  <div className="text-xs text-[#667085] leading-relaxed">
                    <p className="font-semibold text-[#0B2D58]">Direct Appointment Request</p>
                    <p>Submitting this form dispatches your appointment request to our clinic and sends an acknowledgement to your email. Our team will contact you shortly to confirm your booking.</p>
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(3)}
                    disabled={bookingLoading}
                    className="btn-outline-navy text-xs sm:text-sm py-2.5 px-5"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Change Slot</span>
                  </button>
                  <button
                    type="submit"
                    disabled={bookingLoading}
                    className={`btn-teal text-xs sm:text-sm py-3 px-8 shadow-md flex items-center gap-2 ${
                      bookingLoading ? 'opacity-60 cursor-not-allowed' : ''
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{bookingLoading ? "Submitting Request..." : "Confirm Appointment Booking"}</span>
                  </button>
                </div>
              </form>
            )}

            {/* STEP 5: Confirmation Receipt */}
            {currentStep === 5 && confirmedBooking && (
              <div id="booking-receipt" className="space-y-6 text-center">
                <div className="w-16 h-16 rounded-full bg-[#A7E7DD]/40 border-2 border-[#0FA58C] flex items-center justify-center mx-auto text-[#0FA58C]">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <div>
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#0FA58C] bg-[#F3FAFA] px-3 py-1 rounded-full border border-[#A7E7DD]">
                    Request Submitted
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0B2D58] mt-2">
                    {successMessage || "Your appointment request has been submitted successfully. Our team will contact you shortly."}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#667085] mt-1">
                    An email notification has been dispatched to Fatima Clinic and an acknowledgement sent to <strong>{confirmedBooking.email}</strong>.
                  </p>
                </div>

                {/* Partial Delivery Notice (if customer email failed while clinic received) */}
                {isPartialDelivery && (
                  <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs text-left max-w-lg mx-auto flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong>Email Delivery Notice:</strong> Your appointment request reached our clinical desk successfully. However, the automated acknowledgement email to your inbox experienced a delivery issue. Our team will contact your phone directly.
                    </div>
                  </div>
                )}

                {/* Printable Receipt Card */}
                <div className="p-6 sm:p-8 rounded-2xl bg-[#F3FAFA] border-2 border-dashed border-[#A7E7DD] text-left max-w-lg mx-auto space-y-4">
                  <div className="flex justify-between items-center border-b border-slate-200 pb-3">
                    <div>
                      <h4 className="font-serif font-bold text-[#0B2D58] text-base">Fatima Clinic</h4>
                      <p className="text-[11px] text-[#667085]">{CLINIC_INFO.tagline}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-slate-500 uppercase block font-bold font-ui">Booking ID</span>
                      <span className="text-sm font-bold text-[#0FA58C] font-mono">{confirmedBooking.bookingId}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-slate-500 block">Patient Name:</span>
                      <strong className="text-[#0B2D58]">{patientDetails.name}</strong>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Mobile:</span>
                      <strong className="text-[#0B2D58]">{patientDetails.phone}</strong>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Treatment:</span>
                      <strong className="text-[#0B2D58]">{selectedTreatment}</strong>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Doctor:</span>
                      <strong className="text-[#0B2D58]">Dr. Parvez Shaikh (MBBS)</strong>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Appointment Date:</span>
                      <strong className="text-[#0B2D58]">{selectedDate}</strong>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Preferred Time:</span>
                      <strong className="text-[#0FA58C]">{selectedSlot}</strong>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-200 text-[11px] text-slate-500">
                    <p>&bull; Please arrive 10 minutes prior to your time slot.</p>
                    <p>&bull; Clinic Address: {CLINIC_INFO.address}, {CLINIC_INFO.city}.</p>
                    <p>&bull; Helpline: {CLINIC_INFO.phone} | {CLINIC_INFO.phoneAlt}.</p>
                  </div>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={`https://wa.me/918082569045?text=${encodeURIComponent(
                      `Hello Fatima Clinic, I have booked an appointment.\n\nBooking ID: ${confirmedBooking.bookingId}\nPatient: ${patientDetails.name}\nTreatment: ${selectedTreatment}\nDate & Time: ${selectedDate} at ${selectedSlot}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-teal text-sm py-2.5 px-5 flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba59] border-transparent"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Clinic</span>
                  </a>

                  <button
                    onClick={handlePrint}
                    className="btn-outline-navy text-sm py-2.5 px-5"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Print Summary</span>
                  </button>

                  <Link
                    to="/"
                    className="btn-outline-navy text-sm py-2.5 px-5"
                  >
                    <span>Homepage</span>
                  </Link>
                </div>
              </div>
            )}

          </div>

        </div>
      </section>
    </>
  );
};

export default BookAppointmentPage;
