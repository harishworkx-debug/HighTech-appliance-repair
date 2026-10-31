import { Phone, Calendar } from 'lucide-react';
import { business } from '@/data/business';
import { openBookingModal } from '@/components/BookingModal';

export function MobileCallBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/10 bg-[#0a1628]/95 backdrop-blur lg:hidden p-2.5">
      <div className="grid grid-cols-2 gap-2 max-w-md mx-auto">
        <a
          href={business.phoneHref}
          className="flex items-center justify-center gap-1.5 rounded-xl py-3 text-xs sm:text-sm font-bold text-white shadow-md shadow-sky-500/20"
          style={{ background: 'linear-gradient(90deg,#0284c7,#38bdf8)' }}
        >
          <Phone className="h-4 w-4 animate-pulse" aria-hidden="true" />
          <span>Call {business.phoneDisplay}</span>
        </a>
        <button
          type="button"
          onClick={() => openBookingModal()}
          className="flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 py-3 text-xs sm:text-sm font-bold text-white shadow-md shadow-emerald-500/20 hover:from-emerald-500 hover:to-teal-400"
        >
          <Calendar className="h-4 w-4" aria-hidden="true" />
          <span>Book Online</span>
        </button>
      </div>
    </div>
  );
}
