import { NavLink } from 'react-router-dom';
import {
  Scissors,
  PawPrint,
  Flower2,
} from 'lucide-react';

type Audience = 'customers' | 'owners';
type Category = 'salon' | 'pets' | 'spa';

const categories = [
  {
    id: 'salon' as Category,
    label: 'Salon',
    icon: Scissors,
  },
  {
    id: 'pets' as Category,
    label: 'Pets',
    icon: PawPrint,
  },
  {
    id: 'spa' as Category,
    label: 'Spa',
    icon: Flower2,
  },
];

export default function CategorySwitcher({
  audience,
  active,
}: {
  audience: Audience;
  active: Category;
}) {
  const basePath =
    audience === 'customers'
      ? '/customers'
      : '/salon-owners';

  return (
    <nav
      aria-label={`${
        audience === 'customers'
          ? 'Customer'
          : 'Business owner'
      } categories`}
      className="mx-auto w-full max-w-3xl"
    >
      <div
        className="
          grid w-full grid-cols-3 gap-1.5
          rounded-2xl border border-espresso/10
          bg-white/90 p-1.5 shadow-sm
          sm:gap-3 sm:p-2
        "
      >
        {categories.map(({ id, label, icon: Icon }) => {
          const selected = active === id;

          const to =
            id === 'salon'
              ? basePath
              : `${basePath}/${id}`;

          return (
            <NavLink
              key={id}
              to={to}
              end
              aria-current={selected ? 'page' : undefined}
              className={`
                group relative flex min-h-[64px] w-full
                flex-col items-center justify-center
                gap-1 rounded-xl px-1.5 py-2
                text-center transition-all duration-300
                sm:min-h-[72px] sm:gap-1.5 sm:px-3 sm:py-3
                ${
                  selected
                    ? 'bg-[#E8EBDD] text-espresso shadow-[0_0_0_1px_rgba(135,148,119,0.25),0_4px_16px_rgba(135,148,119,0.12)]'
                    : 'text-[#91877E] hover:bg-ivory hover:text-espresso'
                }
              `}
            >
              <Icon
                size={20}
                strokeWidth={selected ? 2 : 1.7}
                className={`
                  transition-all duration-300
                  sm:h-[22px] sm:w-[22px]
                  ${
                    selected
                      ? 'text-[#78866C] drop-shadow-[0_0_5px_rgba(135,148,119,0.35)]'
                      : 'group-hover:text-[#879477]'
                  }
                `}
                aria-hidden="true"
              />

              <span className="font-heading text-[11px] font-semibold sm:text-sm">
                {label}
              </span>

              {selected && (
                <span
                  className="
                    absolute bottom-1 h-0.5 w-5
                    rounded-full bg-[#879477]
                  "
                  aria-hidden="true"
                />
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}