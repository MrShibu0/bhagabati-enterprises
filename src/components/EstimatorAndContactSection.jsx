import React, { useState, useEffect, useMemo } from 'react';
import {
  Calculator,
  Calendar,
  CheckCircle2,
  Send,
  Sparkles,
  AlertCircle,
  ArrowRight,
  Layers,
  Compass,
} from 'lucide-react';
import {
  ESTIMATOR_TIERS,
  DESIGN_PACKAGE_RATE_PER_SQFT,
} from '../data/siteData';

const FLOOR_MULTIPLIERS = [
  { label: 'G+1 (2 Floors)', value: 1.0, floors: 2 },
  { label: 'G+2 (3 Floors)', value: 1.45, floors: 3 },
  { label: 'G+3 (4 Floors)', value: 1.9, floors: 4 },
];

function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function EstimatorAndContactSection({ prefilledNote = '' }) {
  // Estimator State
  const [plotArea, setPlotArea] = useState(2400);
  const [constructionType, setConstructionType] = useState('Premium');
  const [floorOptionIndex, setFloorOptionIndex] = useState(0);
  const [includeDesignPackage, setIncludeDesignPackage] = useState(true);

  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    projectType: 'Residential Luxury Villa / Home',
    visitDate: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submittedRecord, setSubmittedRecord] = useState(null);

  useEffect(() => {
    if (prefilledNote) {
      setFormData((prev) => ({
        ...prev,
        message: prefilledNote,
      }));
    }
  }, [prefilledNote]);

  const estimate = useMemo(() => {
    const safeArea = Number.isFinite(Number(plotArea))
      ? Math.max(500, Math.min(50000, Number(plotArea)))
      : 1000;
    const tier = ESTIMATOR_TIERS[constructionType] || ESTIMATOR_TIERS.Premium;
    const floorConfig = FLOOR_MULTIPLIERS[floorOptionIndex] || FLOOR_MULTIPLIERS[0];
    const effectiveBuiltUp = Math.round(safeArea * floorConfig.value);
    const constructionCost = effectiveBuiltUp * tier.ratePerSqFt;
    const designFee = includeDesignPackage
      ? effectiveBuiltUp * DESIGN_PACKAGE_RATE_PER_SQFT
      : 0;
    const totalCost = constructionCost + designFee;

    const structureShare = Math.round(constructionCost * 0.54);
    const finishingShare = Math.round(constructionCost * 0.32);
    const mepShare = constructionCost - structureShare - finishingShare;

    return {
      safeArea,
      effectiveBuiltUp,
      tier,
      floorConfig,
      constructionCost,
      designFee,
      totalCost,
      structureShare,
      finishingShare,
      mepShare,
    };
  }, [plotArea, constructionType, floorOptionIndex, includeDesignPackage]);

  const handleApplyEstimate = () => {
    const designLabel = includeDesignPackage
      ? `Included (+${formatINR(estimate.designFee)} @ ₹${DESIGN_PACKAGE_RATE_PER_SQFT}/sq. ft.)`
      : 'Not Included (Client Drawings)';

    const summary = `Cost Estimate Inquiry — Plot Area: ${estimate.safeArea.toLocaleString(
      'en-IN'
    )} sq. ft. | Scope: ${estimate.floorConfig.label} (~${estimate.effectiveBuiltUp.toLocaleString(
      'en-IN'
    )} sq. ft. built-up) | Specification: ${
      estimate.tier.name
    } (₹${estimate.tier.ratePerSqFt.toLocaleString(
      'en-IN'
    )}/sq. ft.) | Architectural & Structural Design: ${designLabel} | Estimated Total Investment: ${formatINR(
      estimate.totalCost
    )}.`;

    setFormData((prev) => ({
      ...prev,
      message: summary,
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please provide a valid business or personal email address.';
    }

    const digitsOnly = formData.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      newErrors.phone = 'Please enter a valid 10-digit phone number.';
    }

    if (!formData.visitDate) {
      newErrors.visitDate = 'Please select your preferred consultation or site-visit date.';
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      newErrors.message = 'Please share a brief overview of your project requirements.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmittedRecord({
      ...formData,
      referenceId: `BE-${Math.floor(100000 + Math.random() * 900000)}`,
    });
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      projectType: 'Residential Luxury Villa / Home',
      visitDate: '',
      message: '',
    });
  };

  return (
    <section
      id="contact"
      className="bg-alabaster border-t border-gold/25 py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs uppercase tracking-[0.24em] text-gold-muted font-semibold mb-3">
            Plan Your Landmark
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy mb-4">
            Construction Cost Estimator &amp; Engineer Consultation
          </h2>
          <div className="w-20 h-[2px] bg-gold mx-auto mb-5" />
          <p className="text-charcoal/75 text-base leading-relaxed">
            Forecast your turnkey project investment—including optional
            in-house Architectural &amp; Structural Engineering design—and
            schedule a site assessment with our senior engineering desk.
          </p>
        </div>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Cost Estimator Widget */}
          <div
            id="estimator"
            className="lg:col-span-5 bg-navy text-white rounded-xl border border-gold/45 shadow-royal p-5 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-lg bg-slate-royal border border-gold/50 flex items-center justify-center text-gold">
                  <Calculator className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-bold text-white">
                    Cost Estimator
                  </h3>
                  <p className="text-xs text-gold-muted uppercase tracking-wider">
                    Instant BOQ &amp; Design Projection
                  </p>
                </div>
              </div>

              {/* Plot Area Input */}
              <div className="mb-5">
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="plot-area-input"
                    className="text-sm font-medium text-white/90"
                  >
                    Plot Area (sq. ft.)
                  </label>
                  <span className="text-xs font-semibold text-gold">
                    {estimate.safeArea.toLocaleString('en-IN')} sq. ft.
                  </span>
                </div>
                <input
                  id="plot-area-input"
                  type="number"
                  min={500}
                  max={50000}
                  step={100}
                  value={plotArea}
                  onChange={(e) => setPlotArea(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-md bg-slate-royal/70 border border-gold/35 text-white font-semibold focus:outline-none focus:border-gold mb-3"
                />
                <input
                  type="range"
                  aria-label="Plot Area Slider"
                  min={500}
                  max={15000}
                  step={100}
                  value={Math.min(15000, Number(plotArea) || 500)}
                  onChange={(e) => setPlotArea(Number(e.target.value))}
                  className="w-full accent-[#D4AF37] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-white/55 mt-1">
                  <span>500 sq. ft.</span>
                  <span>7,500 sq. ft.</span>
                  <span>15,000+ sq. ft.</span>
                </div>
              </div>

              {/* Floor Configuration */}
              <div className="mb-5">
                <label className="flex items-center gap-1.5 text-sm font-medium text-white/90 mb-2">
                  <Layers className="w-4 h-4 text-gold" />
                  <span>Elevation Scope</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {FLOOR_MULTIPLIERS.map((opt, idx) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setFloorOptionIndex(idx)}
                      className={`py-2.5 sm:py-2 px-3 sm:px-2 rounded text-xs font-semibold border transition-all ${
                        floorOptionIndex === idx
                          ? 'bg-gold text-navy border-gold'
                          : 'bg-slate-royal/50 text-white/80 border-gold/25 hover:border-gold/60'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Construction Type Selector */}
              <div className="mb-5">
                <span className="block text-sm font-medium text-white/90 mb-2">
                  Construction Specification
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {Object.keys(ESTIMATOR_TIERS).map((tierKey) => {
                    const isSelected = constructionType === tierKey;
                    const tierInfo = ESTIMATOR_TIERS[tierKey];
                    return (
                      <button
                        key={tierKey}
                        type="button"
                        onClick={() => setConstructionType(tierKey)}
                        className={`p-3 rounded-lg border text-left transition-all duration-200 flex sm:block items-center justify-between gap-2 ${
                          isSelected
                            ? 'bg-gold text-navy border-gold shadow-gold-glow'
                            : 'bg-slate-royal/55 text-white border-gold/25 hover:border-gold/70'
                        }`}
                      >
                        <div className="font-serif font-bold text-sm">
                          {tierInfo.name}
                        </div>
                        <div
                          className={`text-xs sm:text-[11px] font-medium sm:mt-0.5 ${
                            isSelected ? 'text-navy/85' : 'text-gold-light'
                          }`}
                        >
                          ₹{tierInfo.ratePerSqFt.toLocaleString('en-IN')}/sq.ft
                        </div>
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs text-white/70 mt-2 italic">
                  {estimate.tier.tagline}
                </p>
              </div>

              {/* Optional Architectural & Structural Design Toggle */}
              <div className="mb-6">
                <button
                  type="button"
                  role="switch"
                  aria-checked={includeDesignPackage}
                  onClick={() => setIncludeDesignPackage((prev) => !prev)}
                  className={`w-full p-3.5 rounded-lg border text-left transition-all flex items-start justify-between gap-3 ${
                    includeDesignPackage
                      ? 'bg-slate-royal/85 border-gold text-white'
                      : 'bg-slate-royal/40 border-gold/25 text-white/75 hover:border-gold/50'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <Compass className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs sm:text-sm font-semibold text-white">
                        Architectural &amp; Structural Design Package
                      </div>
                      <div className="text-[11px] text-white/70 mt-0.5">
                        2D Vastu plans, 3D elevation, seismic RCC &amp; MEP drawings (₹
                        {DESIGN_PACKAGE_RATE_PER_SQFT}/sq. ft.)
                      </div>
                    </div>
                  </div>
                  <div
                    className={`w-11 h-6 rounded-full p-0.5 transition-colors shrink-0 mt-0.5 ${
                      includeDesignPackage ? 'bg-gold' : 'bg-navy-deep border border-white/30'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-navy transition-transform ${
                        includeDesignPackage ? 'translate-x-5' : 'translate-x-0 bg-white/70'
                      }`}
                    />
                  </div>
                </button>
              </div>
            </div>

            {/* Live Estimate Readout */}
            <div className="rounded-lg bg-navy-deep/80 border border-gold/40 p-5 space-y-4">
              <div className="flex items-baseline justify-between border-b border-gold/20 pb-3">
                <div>
                  <div className="text-[11px] uppercase tracking-widest text-gold-muted font-semibold">
                    Estimated Investment
                  </div>
                  <div className="font-serif text-2xl sm:text-3xl font-bold text-gold mt-0.5">
                    {formatINR(estimate.totalCost)}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[11px] uppercase tracking-wider text-white/60">
                    Est. Built-Up
                  </div>
                  <div className="text-sm font-semibold text-white">
                    {estimate.effectiveBuiltUp.toLocaleString('en-IN')} sq. ft.
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-[11px]">
                <div className="p-2 rounded bg-slate-royal/45">
                  <div className="text-white/60">Structure (54%)</div>
                  <div className="font-semibold text-white mt-0.5">
                    {formatINR(estimate.structureShare)}
                  </div>
                </div>
                <div className="p-2 rounded bg-slate-royal/45">
                  <div className="text-white/60">Finishes (32%)</div>
                  <div className="font-semibold text-white mt-0.5">
                    {formatINR(estimate.finishingShare)}
                  </div>
                </div>
                <div className="p-2 rounded bg-slate-royal/45">
                  <div className="text-white/60">MEP &amp; Fit (14%)</div>
                  <div className="font-semibold text-white mt-0.5">
                    {formatINR(estimate.mepShare)}
                  </div>
                </div>
                <div
                  className={`p-2 rounded border ${
                    includeDesignPackage
                      ? 'bg-gold/15 border-gold/40'
                      : 'bg-slate-royal/30 border-transparent opacity-60'
                  }`}
                >
                  <div className="text-gold-light">Arch &amp; Struct</div>
                  <div className="font-semibold text-white mt-0.5">
                    {includeDesignPackage ? formatINR(estimate.designFee) : 'Excluded'}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleApplyEstimate}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded border border-gold text-gold hover:bg-gold hover:text-navy text-xs font-semibold uppercase tracking-wider transition-all duration-300"
              >
                <Sparkles className="w-4 h-4" />
                Transfer Estimate to Inquiry Form
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right: Formal Schedule Site Visit / Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-navy/15 shadow-royal p-5 sm:p-9 min-w-0">
            <div className="flex items-center justify-between flex-wrap gap-3 mb-6 pb-5 border-b border-navy/10">
              <div>
                <h3 className="font-serif text-2xl font-bold text-navy">
                  Schedule a Site Visit &amp; Request Quote
                </h3>
                <p className="text-sm text-charcoal/70 mt-1">
                  Consult directly with our Principal Architect &amp; Senior Civil
                  Engineer within 24 business hours.
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-navy/5 border border-gold/40 text-xs font-semibold text-navy">
                Complimentary Assessment
              </span>
            </div>

            {submittedRecord ? (
              <div className="py-10 px-6 text-center rounded-lg bg-alabaster border border-gold/50">
                <div className="w-14 h-14 rounded-full bg-navy text-gold flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="font-serif text-2xl font-bold text-navy mb-2">
                  Consultation Request Confirmed
                </h4>
                <p className="text-sm text-charcoal/80 max-w-md mx-auto mb-5">
                  Thank you, <strong className="text-navy">{submittedRecord.fullName}</strong>.
                  Your inquiry for{' '}
                  <strong className="text-navy">{submittedRecord.projectType}</strong> has
                  been assigned reference{' '}
                  <span className="font-mono font-semibold text-gold-dark">
                    {submittedRecord.referenceId}
                  </span>
                  . Our senior architectural &amp; engineering desk will reach out on{' '}
                  <strong className="text-navy">{submittedRecord.phone}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedRecord(null)}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded bg-navy text-gold text-sm font-semibold hover:bg-slate-royal transition-colors"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5"
                    >
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="e.g., Arvind Deshmukh"
                      value={formData.fullName}
                      onChange={(e) => handleChange('fullName', e.target.value)}
                      className={`w-full px-4 py-3 rounded-md border text-sm text-charcoal focus:outline-none transition-colors ${
                        errors.fullName
                          ? 'border-red-500 bg-red-50/40'
                          : 'border-navy/20 focus:border-gold'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5"
                    >
                      Email Address <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      className={`w-full px-4 py-3 rounded-md border text-sm text-charcoal focus:outline-none transition-colors ${
                        errors.email
                          ? 'border-red-500 bg-red-50/40'
                          : 'border-navy/20 focus:border-gold'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5"
                    >
                      Phone Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      placeholder="+91 98490 00000"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      className={`w-full px-4 py-3 rounded-md border text-sm text-charcoal focus:outline-none transition-colors ${
                        errors.phone
                          ? 'border-red-500 bg-red-50/40'
                          : 'border-navy/20 focus:border-gold'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Preferred Date */}
                  <div>
                    <label
                      htmlFor="contact-date"
                      className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5"
                    >
                      Preferred Site Visit Date <span className="text-red-600">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="contact-date"
                        type="date"
                        value={formData.visitDate}
                        onChange={(e) => handleChange('visitDate', e.target.value)}
                        className={`w-full px-4 py-3 rounded-md border text-sm text-charcoal focus:outline-none transition-colors ${
                          errors.visitDate
                            ? 'border-red-500 bg-red-50/40'
                            : 'border-navy/20 focus:border-gold'
                        }`}
                      />
                    </div>
                    {errors.visitDate && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        {errors.visitDate}
                      </p>
                    )}
                  </div>
                </div>

                {/* Project Type */}
                <div>
                  <label
                    htmlFor="contact-project-type"
                    className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5"
                  >
                    Project Category
                  </label>
                  <select
                    id="contact-project-type"
                    value={formData.projectType}
                    onChange={(e) => handleChange('projectType', e.target.value)}
                    className="w-full px-4 py-3 rounded-md border border-navy/20 bg-white text-sm text-charcoal focus:outline-none focus:border-gold"
                  >
                    <option>Residential Luxury Villa / Home</option>
                    <option>Residential High-Rise Apartment</option>
                    <option>Commercial Complex / Corporate Tower</option>
                    <option>Architectural &amp; Structural Engineering Design</option>
                    <option>Turnkey Industrial / Infrastructure</option>
                    <option>Interior Architecture &amp; Restoration</option>
                    <option>Land Development &amp; Plotting</option>
                  </select>
                </div>

                {/* Message / Specifications */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5"
                  >
                    Project Location &amp; Requirements <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder="Share your plot location, approximate dimensions, or specific architectural & structural goals..."
                    value={formData.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    className={`w-full px-4 py-3 rounded-md border text-sm text-charcoal focus:outline-none transition-colors ${
                      errors.message
                        ? 'border-red-500 bg-red-50/40'
                        : 'border-navy/20 focus:border-gold'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs text-charcoal/65">
                    <Calendar className="w-4 h-4 text-gold-muted shrink-0" />
                    <span>Direct review by Principal Architect &amp; Civil Lead</span>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded bg-navy text-gold border border-gold/60 font-semibold text-sm tracking-wide hover:bg-gold hover:text-navy hover:shadow-gold-glow transition-all duration-300"
                  >
                    <Send className="w-4 h-4" />
                    Schedule Site Visit
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
