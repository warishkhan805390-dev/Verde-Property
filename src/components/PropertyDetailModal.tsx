import { useState } from 'react';
import {
  X,
  MapPin,
  BedDouble,
  Bath,
  Maximize2,
  Calendar,
  Heart,
  CheckCircle2,
  Phone,
  Calculator,
} from 'lucide-react';
import { Property } from '../types';
import { PropertyImage } from './PropertyImage';

interface PropertyDetailModalProps {
  property: Property | null;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onClose: () => void;
}

export function PropertyDetailModal({
  property,
  isFavorite,
  onToggleFavorite,
  onClose,
}: PropertyDetailModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Interactive Mortgage / Monthly Payment Estimator
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [interestRate, setInterestRate] = useState(6.2);
  const [loanYears, setLoanYears] = useState(25);

  if (!property) return null;

  const isForRent = property.status === 'For Rent';
  const loanPrincipal = property.price * (1 - downPaymentPct / 100);
  const monthlyRate = interestRate / 100 / 12;
  const totalPayments = loanYears * 12;
  const estimatedMonthly =
    monthlyRate > 0
      ? (loanPrincipal *
          (monthlyRate * Math.pow(1 + monthlyRate, totalPayments))) /
        (Math.pow(1 + monthlyRate, totalPayments) - 1)
      : loanPrincipal / totalPayments;

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (phone.trim().length < 7) {
      setFormError('Please enter a valid contact phone number.');
      return;
    }
    setFormError('');
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-start sm:items-center justify-center p-0 sm:p-4 lg:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="property-detail-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white sm:rounded-xl shadow-2xl overflow-hidden my-0 sm:my-6 max-h-screen sm:max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-slate-200 bg-white sticky top-0 z-10">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs font-medium text-[#5c8f1d]">
              <span>{property.status}</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="text-slate-500">{property.type}</span>
            </div>
            <h2
              id="property-detail-title"
              className="font-display text-lg sm:text-xl font-bold text-slate-900 truncate"
            >
              {property.title}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleFavorite(property.id)}
              aria-label={isFavorite ? 'Remove from saved' : 'Save property'}
              className={`min-h-[40px] px-3 rounded-md border text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                isFavorite
                  ? 'bg-[#79B928] border-[#79B928] text-white'
                  : 'border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Heart
                className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`}
                aria-hidden="true"
              />
              <span className="hidden sm:inline">
                {isFavorite ? 'Saved' : 'Save'}
              </span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close property details"
              className="w-10 h-10 rounded-md border border-slate-200 text-slate-600 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-5 sm:p-6 space-y-8">
          {/* Hero Photo & Price Bar */}
          <div className="space-y-4">
            <div className="aspect-[16/9] w-full rounded-lg overflow-hidden bg-slate-100">
              <PropertyImage
                src={property.image}
                alt={property.title}
                title={property.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
              <div className="flex items-center gap-1.5 text-sm text-slate-600">
                <MapPin className="w-4 h-4 text-[#79B928] shrink-0" aria-hidden="true" />
                <span>{property.address}</span>
              </div>
              <div className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
                {property.priceLabel}
              </div>
            </div>

            {/* Key Specifications Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200/70">
                <div className="text-xs text-slate-500 mb-1">Bedrooms</div>
                <div className="inline-flex items-center gap-1.5 font-display font-bold text-slate-900 tabular-nums">
                  <BedDouble className="w-4 h-4 text-[#79B928]" aria-hidden="true" />
                  {property.bedrooms} Bedrooms
                </div>
              </div>
              <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200/70">
                <div className="text-xs text-slate-500 mb-1">Bathrooms</div>
                <div className="inline-flex items-center gap-1.5 font-display font-bold text-slate-900 tabular-nums">
                  <Bath className="w-4 h-4 text-[#79B928]" aria-hidden="true" />
                  {property.bathrooms} Bathrooms
                </div>
              </div>
              <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200/70">
                <div className="text-xs text-slate-500 mb-1">Floor Area</div>
                <div className="inline-flex items-center gap-1.5 font-display font-bold text-slate-900 tabular-nums">
                  <Maximize2 className="w-4 h-4 text-[#79B928]" aria-hidden="true" />
                  {property.areaSqFt.toLocaleString()} sq ft
                </div>
              </div>
              <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200/70">
                <div className="text-xs text-slate-500 mb-1">Year Built</div>
                <div className="inline-flex items-center gap-1.5 font-display font-bold text-slate-900 tabular-nums">
                  <Calendar className="w-4 h-4 text-[#79B928]" aria-hidden="true" />
                  {property.yearBuilt}
                </div>
              </div>
            </div>
          </div>

          {/* 2-Column Split: Overview + Schedule Tour Form */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h3 className="font-display text-base font-bold text-slate-900 mb-2">
                  Property Overview
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {property.description}
                </p>
              </div>

              <div>
                <h3 className="font-display text-base font-bold text-slate-900 mb-3">
                  Key Highlights & Amenities
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {property.amenities.map((amenity) => (
                    <li
                      key={amenity}
                      className="flex items-center gap-2 text-sm text-slate-700"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#79B928] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{amenity}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Interactive Mortgage Calculator for Sale Properties */}
              {!isForRent && (
                <div className="p-4 sm:p-5 rounded-lg bg-slate-50 border border-slate-200/80 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-sm font-bold text-slate-900 inline-flex items-center gap-2">
                      <Calculator
                        className="w-4 h-4 text-[#79B928]"
                        aria-hidden="true"
                      />
                      Monthly Payment Estimator
                    </h3>
                    <span className="font-display text-lg font-bold text-[#5c8f1d] tabular-nums">
                      ${Math.round(estimatedMonthly).toLocaleString()} / mo
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <label className="block">
                      <span className="text-slate-600 font-medium block mb-1">
                        Down Payment ({downPaymentPct}%)
                      </span>
                      <input
                        type="range"
                        min={10}
                        max={50}
                        step={5}
                        value={downPaymentPct}
                        onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                        className="w-full accent-[#79B928]"
                      />
                    </label>
                    <label className="block">
                      <span className="text-slate-600 font-medium block mb-1">
                        Rate ({interestRate.toFixed(1)}%)
                      </span>
                      <input
                        type="range"
                        min={3.5}
                        max={9.5}
                        step={0.1}
                        value={interestRate}
                        onChange={(e) => setInterestRate(Number(e.target.value))}
                        className="w-full accent-[#79B928]"
                      />
                    </label>
                    <label className="block">
                      <span className="text-slate-600 font-medium block mb-1">
                        Term ({loanYears} yrs)
                      </span>
                      <input
                        type="range"
                        min={10}
                        max={30}
                        step={5}
                        value={loanYears}
                        onChange={(e) => setLoanYears(Number(e.target.value))}
                        className="w-full accent-[#79B928]"
                      />
                    </label>
                  </div>
                </div>
              )}
            </div>

            {/* Schedule Viewing Form */}
            <div className="lg:col-span-5">
              <div className="p-5 rounded-lg border border-slate-200 bg-white space-y-4">
                <div className="pb-3 border-b border-slate-100">
                  <div className="text-xs text-slate-500">Listing Advisor</div>
                  <div className="font-display font-bold text-slate-900">
                    {property.agentName}
                  </div>
                  <a
                    href={`tel:${property.agentPhone}`}
                    className="inline-flex items-center gap-1.5 text-xs text-[#5c8f1d] font-medium mt-1 tabular-nums hover:underline"
                  >
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    {property.agentPhone}
                  </a>
                </div>

                {submitted ? (
                  <div className="py-6 text-center space-y-2">
                    <CheckCircle2
                      className="w-10 h-10 text-[#79B928] mx-auto"
                      aria-hidden="true"
                    />
                    <h4 className="font-display font-bold text-slate-900">
                      Tour Request Received
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600">
                      {property.agentName} will confirm your viewing slot via{' '}
                      <span className="font-medium text-slate-800">{email}</span>{' '}
                      shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setMessage('');
                      }}
                      className="mt-2 text-xs font-semibold text-[#5c8f1d] hover:underline cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="space-y-3">
                    <h4 className="font-display text-sm font-bold text-slate-900">
                      Schedule a Private Tour
                    </h4>

                    {formError && (
                      <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-md px-3 py-2">
                        {formError}
                      </p>
                    )}

                    <input
                      type="text"
                      placeholder="Full Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full min-h-[42px] px-3 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-[#79B928]"
                    />
                    <input
                      type="email"
                      placeholder="Email Address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full min-h-[42px] px-3 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-[#79B928]"
                    />
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full min-h-[42px] px-3 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-[#79B928]"
                    />
                    <textarea
                      rows={3}
                      placeholder={`I'd like to schedule a viewing for ${property.title}...`}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-[#79B928]"
                    />
                    <button
                      type="submit"
                      className="w-full min-h-[44px] py-2.5 px-4 text-sm font-semibold text-white bg-[#79B928] hover:bg-[#679f20] rounded-md transition-colors cursor-pointer"
                    >
                      Request Viewing
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
