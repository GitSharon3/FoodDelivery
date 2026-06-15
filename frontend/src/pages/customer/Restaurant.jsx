import AppDownloadSection from './HomeSections/AppDownloadSection'

const restaurants = [
  {
    id: 1,
    name: 'Himalayan Bites',
    cuisine: 'Nepali, Tibetan',
    rating: '4.8',
    deliveryTime: '25-35 min',
    distance: '1.2 km',
    featured: true,
  },
  {
    id: 2,
    name: 'Urban Crust',
    cuisine: 'Pizza, Italian',
    rating: '4.7',
    deliveryTime: '30-40 min',
    distance: '2.1 km',
    featured: false,
  },
  {
    id: 3,
    name: 'Green Bowl Kitchen',
    cuisine: 'Healthy, Salads',
    rating: '4.9',
    deliveryTime: '20-30 min',
    distance: '0.8 km',
    featured: true,
  },
]

/**
 * Restaurants Page Component
 *
 * Shows available restaurants with filtering controls and discovery cards.
 * The download section is reused here to guide customers toward the app after
 * they compare restaurants and delivery options.
 */
export default function Restaurant() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF8E7] to-white pt-24">
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <section className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#4A7C63]">
            Restaurant partners
          </p>
          <div className="mt-3 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="text-4xl font-extrabold text-[#3f342f] sm:text-5xl">
                Find your next favorite spot
              </h1>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#73625a]">
                Browse trusted local restaurants with quick delivery, clear ratings,
                and fresh food options.
              </p>
            </div>
            <span className="w-fit rounded-full bg-[#eaf7ee] px-4 py-2 text-sm font-bold text-[#27765a]">
              Open now near you
            </span>
          </div>
        </section>

        {/* Search controls are ready to connect with restaurant API filters. */}
        <section className="mb-8 grid gap-3 rounded-2xl border border-[#f1ddd7] bg-white/80 p-4 shadow-sm backdrop-blur md:grid-cols-[1fr_auto_auto]">
          <input
            type="text"
            placeholder="Search restaurants or cuisines..."
            className="w-full rounded-xl border border-[#f1ddd7] bg-white px-4 py-3 text-[#3f342f] outline-none transition focus:border-[#4A7C63] focus:ring-4 focus:ring-[#eaf7ee]"
          />
          <select className="rounded-xl border border-[#f1ddd7] bg-white px-4 py-3 font-semibold text-[#3f342f] outline-none transition focus:border-[#4A7C63] focus:ring-4 focus:ring-[#eaf7ee]">
            <option>Any cuisine</option>
            <option>Nepali</option>
            <option>Italian</option>
            <option>Healthy</option>
          </select>
          <select className="rounded-xl border border-[#f1ddd7] bg-white px-4 py-3 font-semibold text-[#3f342f] outline-none transition focus:border-[#4A7C63] focus:ring-4 focus:ring-[#eaf7ee]">
            <option>Recommended</option>
            <option>Top rated</option>
            <option>Fastest delivery</option>
          </select>
        </section>

        {/* Restaurant cards use static data for now and can be swapped with API results. */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {restaurants.map((restaurant) => (
            <article
              key={restaurant.id}
              className="overflow-hidden rounded-2xl border border-[#f1ddd7] bg-white shadow-lg shadow-[#f1b9aa]/15 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative flex h-48 items-center justify-center bg-gradient-to-br from-[#fff1ec] via-white to-[#eaf7ee]">
                <span className="text-6xl font-black text-[#e9866a]">
                  {restaurant.name.charAt(0)}
                </span>
                {restaurant.featured ? (
                  <span className="absolute left-4 top-4 rounded-full bg-[#e9866a] px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-white">
                    Featured
                  </span>
                ) : null}
              </div>

              <div className="space-y-4 p-5">
                <div>
                  <h2 className="text-xl font-bold text-[#3f342f]">{restaurant.name}</h2>
                  <p className="mt-2 text-sm text-[#73625a]">{restaurant.cuisine}</p>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-sm">
                  <span className="rounded-xl bg-[#fff1ec] px-3 py-2 font-bold text-[#a85643]">
                    {restaurant.rating}
                  </span>
                  <span className="rounded-xl bg-[#f7faf5] px-3 py-2 font-semibold text-[#60706b]">
                    {restaurant.deliveryTime}
                  </span>
                  <span className="rounded-xl bg-[#f7faf5] px-3 py-2 font-semibold text-[#60706b]">
                    {restaurant.distance}
                  </span>
                </div>

                <button className="w-full rounded-xl bg-[#e9866a] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#d97358]">
                  View menu
                </button>
              </div>
            </article>
          ))}
        </section>
      </main>

      {/* Shared app promotion: encourages app installs after restaurant discovery. */}
      <AppDownloadSection compact />
    </div>
  )
}
