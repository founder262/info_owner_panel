import { Check, MapPin } from 'lucide-react';

const services = ['Haircut & styling', 'Colour & highlights', 'Beard trim'];

/* Illustrative preview of the customer experience — not functional UI. */
export default function CustomerPreview() {
  return (
    <div className="rz-frame rounded-2xl bg-white shadow-[0_24px_70px_rgba(36,28,25,0.14)] ring-1 ring-espresso/10">
      {/* Discovery bar */}
      <div className="flex items-center gap-3 border-b border-espresso/8 px-5 py-4">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sage/20 text-espresso">
          <MapPin size={15} aria-hidden />
        </span>
        <div className="flex-1 rounded-full bg-ivory px-4 py-2 text-[12px] text-taupe">
          Find a participating salon near you
        </div>
      </div>

      {/* Salon profile + services */}
      <div className="grid gap-4 p-5 sm:grid-cols-[1fr_1.1fr]">
        <div className="rounded-xl bg-ivory p-4">
          <p className="font-heading text-[10px] font-bold uppercase tracking-[0.18em] text-taupe">
            Salon profile
          </p>
          <p className="mt-2 font-heading text-[15px] font-bold text-espresso">
            A participating salon
          </p>
          <p className="mt-1 text-[12px] leading-relaxed text-taupe">
            Interior, opening details and listed services shown on the salon
            profile.
          </p>
          <div className="mt-3 h-1.5 w-16 rounded-full bg-sage" />
        </div>
        <div className="rounded-xl bg-ivory p-4">
          <p className="font-heading text-[10px] font-bold uppercase tracking-[0.18em] text-taupe">
            Listed services
          </p>
          <ul className="mt-2 space-y-2">
            {services.map((s) => (
              <li key={s} className="flex items-center gap-2 text-[12.5px] text-ink">
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-sage/25">
                  <Check size={10} strokeWidth={3} aria-hidden />
                </span>
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Appointment discovery */}
      <div className="border-t border-espresso/8 px-5 py-4">
        <p className="font-heading text-[10px] font-bold uppercase tracking-[0.18em] text-taupe">
          Appointment availability
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {['Tue 10:00', 'Tue 11:30', 'Wed 09:00', 'Wed 14:00', 'Thu 16:30'].map(
            (slot, i) => (
              <span
                key={slot}
                className={`rounded-full px-3 py-1.5 font-heading text-[11px] font-bold ${
                  i === 0
                    ? 'bg-espresso text-ivory'
                    : 'bg-ivory text-taupe ring-1 ring-espresso/10'
                }`}
              >
                {slot}
              </span>
            )
          )}
        </div>
      </div>
    </div>
  );
}
