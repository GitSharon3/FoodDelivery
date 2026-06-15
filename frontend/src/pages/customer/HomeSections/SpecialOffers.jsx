import { Link } from 'react-router-dom';

// Offer data is intentionally small for the home banner; expand from API later if needed.
const offers = [
  { id: 1, title: 'First order', value: '30% off', code: 'FIRST30' },
  { id: 2, title: 'Free delivery', value: 'Above Rs. 5000', code: 'FREEDELIVERY' },
  { id: 3, title: 'Weekend bite', value: '20% off', code: 'WEEKEND20' },
];

export default function SpecialOffers() {
  return (
    <section className="px-4 py-10 sm:py-12">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-lg border border-[#f1ddd7] bg-[linear-gradient(135deg,#fff1ec_0%,#fffaf2_54%,#eef6ff_100%)] shadow-[0_22px_70px_rgba(169,111,86,0.12)]">
        <div className="grid gap-5 p-5 sm:p-6 lg:grid-cols-[0.85fr_1.15fr_auto] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#a85643]">Small deals</p>
            <h2 className="mt-2 text-2xl font-bold text-[#3f342f] sm:text-3xl">Special Offers</h2>
            <p className="mt-2 text-sm leading-6 text-[#746963]">
              Quick promo codes for checkout without taking over the page.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {offers.map((offer) => (
              <article key={offer.id} className="rounded-lg border border-white/80 bg-white/70 p-4 shadow-sm">
                <p className="text-sm font-semibold text-[#3f342f]">{offer.title}</p>
                <p className="mt-1 text-lg font-bold text-[#d97358]">{offer.value}</p>
                <p className="mt-3 rounded-md border border-dashed border-[#f1b9aa] bg-[#fffaf7] px-3 py-2 text-center text-xs font-bold tracking-[0.18em] text-[#a85643]">
                  {offer.code}
                </p>
              </article>
            ))}
          </div>

          <Link
            to="/restaurants"
            className="inline-flex justify-center rounded-full bg-[#e9866a] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#f1b9aa]/40 transition hover:-translate-y-0.5 hover:bg-[#d97358]"
          >
            Browse
          </Link>
        </div>
      </div>
    </section>
  );
}
