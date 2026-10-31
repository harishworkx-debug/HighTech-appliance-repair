import { useState, useEffect } from 'react';
import {
  X,
  Calendar,
  Clock,
  Phone,
  CheckCircle2,
  AlertCircle,
  Wrench,
  ShieldCheck,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { business, services, locations } from '@/data/business';

// Global helper to trigger the modal from any component
export function openBookingModal(serviceSlug?: string) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent('open-booking-modal', {
        detail: { serviceSlug },
      })
    );
  }
}

export function BookingModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [appliance, setAppliance] = useState('refrigerator-repair');
  const [city, setCity] = useState('san-diego-ca');
  const [urgency, setUrgency] = useState('today');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [symptom, setSymptom] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    function handleOpen(e: Event) {
      const customEvent = e as CustomEvent<{ serviceSlug?: string }>;
      if (customEvent.detail?.serviceSlug) {
        setAppliance(customEvent.detail.serviceSlug);
      }
      setIsSubmitted(false);
      setIsOpen(true);
    }

    window.addEventListener('open-booking-modal', handleOpen);
    return () => {
      window.removeEventListener('open-booking-modal', handleOpen);
    };
  }, []);

  // Close on ESC
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) return;
    setIsSubmitted(true);
  };

  const selectedServiceObj = services.find((s) => s.slug === appliance);
  const selectedLocationObj = locations.find((l) => l.slug === city);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity"
        onClick={() => setIsOpen(false)}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl border border-sky-500/30 bg-[#0a1628] p-6 sm:p-8 shadow-2xl shadow-sky-950/60 z-10 text-white scrollbar-thin scrollbar-thumb-sky-500/20">
        {/* Close Button */}
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          className="absolute right-5 top-5 rounded-full p-2 text-slate-400 hover:bg-white/10 hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        {!isSubmitted ? (
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-sky-300">
                <Sparkles className="h-3.5 w-3.5 text-sky-400" />
                Online Service Request
              </span>
            </div>

            <h2 id="booking-modal-title" className="mt-3 text-2xl sm:text-3xl font-extrabold text-white">
              Schedule Diagnostic Visit
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Need prompt repair in San Diego County? Submit your service details below.
              Our mobile technician dispatch will confirm your arrival window immediately.
            </p>

            {/* Diagnostic Fee Waived Callout */}
            <div className="mt-4 flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-300">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
              <span>
                <strong>{business.diagnosticPricing}</strong> · Full 90-day parts & labor warranty.
              </span>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Appliance Type */}
                <div>
                  <label htmlFor="modal-appliance" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
                    Appliance Type
                  </label>
                  <select
                    id="modal-appliance"
                    value={appliance}
                    onChange={(e) => setAppliance(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
                  >
                    {services.map((s) => (
                      <option key={s.slug} value={s.slug} className="bg-slate-900 text-white">
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* City / Area */}
                <div>
                  <label htmlFor="modal-city" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
                    Service Area / City
                  </label>
                  <select
                    id="modal-city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
                  >
                    {locations.map((loc) => (
                      <option key={loc.slug} value={loc.slug} className="bg-slate-900 text-white">
                        {loc.name}, CA
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Preferred Time Window */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Preferred Appointment Window
                </label>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  {[
                    { id: 'today', label: 'Same-Day Urgent', sub: 'Earliest mobile slot' },
                    { id: 'tomorrow-am', label: 'Tomorrow AM', sub: '8:00 AM – 12:00 PM' },
                    { id: 'tomorrow-pm', label: 'Tomorrow PM', sub: '12:00 PM – 5:00 PM' },
                  ].map((slot) => (
                    <button
                      type="button"
                      key={slot.id}
                      onClick={() => setUrgency(slot.id)}
                      className={`flex flex-col items-center justify-center rounded-xl border p-2 text-center transition-all ${
                        urgency === slot.id
                          ? 'border-sky-400 bg-sky-500/20 text-white shadow-sm'
                          : 'border-white/10 bg-slate-900/60 text-slate-400 hover:border-white/20 hover:text-slate-200'
                      }`}
                    >
                      <span className="text-xs font-bold">{slot.label}</span>
                      <span className="text-[10px] text-slate-400 mt-0.5">{slot.sub}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Problem Description */}
              <div>
                <label htmlFor="modal-symptom" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Issue Description / Error Code
                </label>
                <textarea
                  id="modal-symptom"
                  rows={2}
                  value={symptom}
                  onChange={(e) => setSymptom(e.target.value)}
                  placeholder="e.g. Refrigerator not cooling, ice maker stopped, washer not draining, loud humming noise..."
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                />
              </div>

              {/* Contact Information */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="modal-name" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="modal-name"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="John Doe"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="modal-phone" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
                    Phone Number (For ETA SMS) *
                  </label>
                  <input
                    type="tel"
                    id="modal-phone"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(913) 000-0000"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full rounded-xl bg-gradient-to-r from-sky-500 to-cyan-500 py-3.5 text-center font-bold text-white shadow-lg shadow-sky-500/25 transition-all hover:from-sky-400 hover:to-cyan-400 focus:outline-none"
                >
                  Request Diagnostic Booking &rarr;
                </button>
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                <span>EPA 608 Universal & CA BHGS Registered</span>
                <a
                  href={business.phoneHref}
                  className="text-sky-400 hover:underline font-semibold"
                >
                  Or call directly: {business.phoneDisplay}
                </a>
              </div>
            </form>
          </div>
        ) : (
          /* Confirmation Success State */
          <div className="py-6 text-center">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              <CheckCircle2 className="h-9 w-9" />
            </span>

            <h3 className="mt-4 text-2xl font-bold text-white">
              Service Request Received!
            </h3>
            <p className="mt-2 text-sm text-slate-300 max-w-md mx-auto">
              Thank you, <strong className="text-white">{fullName}</strong>. We have logged your request for{' '}
              <strong className="text-white">{selectedServiceObj?.name || 'Appliance Repair'}</strong> in{' '}
              <strong className="text-white">{selectedLocationObj?.name || 'San Diego'}, CA</strong>.
            </p>

            <div className="mt-5 rounded-2xl border border-white/10 bg-slate-900/80 p-4 text-left max-w-md mx-auto text-xs space-y-2 text-slate-300">
              <div className="flex justify-between">
                <span className="text-slate-400">Dispatch Window:</span>
                <span className="font-semibold text-white capitalize">{urgency.replace('-', ' ')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Callback Contact:</span>
                <span className="font-semibold text-white">{phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Pricing Policy:</span>
                <span className="font-semibold text-emerald-400">{business.diagnosticPricing}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Warranty:</span>
                <span className="font-semibold text-sky-400">{business.warranty}</span>
              </div>
            </div>

            <p className="mt-4 text-xs text-slate-400">
              Our mobile technician dispatch will call or send an SMS confirmation shortly. For emergency water leaks or electrical odor:
            </p>

            <div className="mt-5 flex flex-col sm:flex-row justify-center gap-3">
              <a
                href={business.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-400 transition-colors"
              >
                <Phone className="h-4 w-4" />
                Call Dispatch Desk: {business.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-xl border border-white/10 px-5 py-2.5 text-sm font-semibold text-slate-300 hover:bg-white/10 transition-colors"
              >
                Close Window
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

