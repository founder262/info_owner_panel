import { Store, ListChecks, Users } from 'lucide-react';

const items = [
  {
    icon: Store,
    title: 'Salon presence',
    text: 'Your salon information presented in the REZ1 platform.',
  },
  {
    icon: ListChecks,
    title: 'Listed services',
    text: 'Show the services your salon offers to browsing customers.',
  },
  {
    icon: Users,
    title: 'Customer connections',
    text: 'Be discoverable to customers looking for their next salon.',
  },
];

/* Illustrative preview of the salon owner experience — not functional UI. */
export default function OwnerPreview() {
  return (
    <div className="rz-frame rounded-2xl bg-espresso-soft ring-1 ring-ivory/10">
      <div className="flex items-center justify-between border-b border-ivory/10 px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sage font-heading text-[13px] font-extrabold text-espresso">
            S
          </span>
          <div>
            <p className="font-heading text-[13px] font-bold text-ivory">
              Your salon
            </p>
            <p className="text-[11px] text-ivory/50">Owner view preview</p>
          </div>
        </div>
        <span className="rounded-full bg-sage/20 px-3 py-1 font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-sage">
          Listed
        </span>
      </div>

      <ul className="grid gap-3 p-5 sm:grid-cols-3">
        {items.map(({ icon: Icon, title, text }) => (
          <li key={title} className="rounded-xl bg-espresso-lighter p-4">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sage/20 text-sage">
              <Icon size={15} aria-hidden />
            </span>
            <p className="mt-3 font-heading text-[13px] font-bold text-ivory">
              {title}
            </p>
            <p className="mt-1 text-[11.5px] leading-relaxed text-ivory/55">
              {text}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
