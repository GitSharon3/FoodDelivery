import AppDownloadSection from './HomeSections/AppDownloadSection'

const menuItems = [
  {
    id: 1,
    name: 'Classic Margherita',
    category: 'Pizza',
    price: '$8.99',
    description: 'Fresh mozzarella, tomato basil sauce, and oregano.',
    tag: 'Popular',
  },
  {
    id: 2,
    name: 'Spicy Chicken Burger',
    category: 'Burger',
    price: '$7.49',
    description: 'Crispy chicken, house slaw, pickles, and chili mayo.',
    tag: 'Hot',
  },
  {
    id: 3,
    name: 'Veg Momo Platter',
    category: 'Nepali',
    price: '$6.25',
    description: 'Steamed dumplings served with roasted tomato achar.',
    tag: 'Fresh',
  },
  {
    id: 4,
    name: 'Creamy Alfredo Pasta',
    category: 'Pasta',
    price: '$9.75',
    description: 'Silky parmesan sauce, herbs, and grilled vegetables.',
    tag: 'Chef Pick',
  },
]

/**
 * Menu Page Component
 *
 * Displays curated food items with search/filter controls.
 * The app download block is reused at the bottom so customers can continue
 * browsing and ordering from a mobile or tablet-friendly experience.
 */
export default function Menu() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF8E7] to-white pt-24">
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <section className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#4A7C63]">
            Fresh menu
          </p>
          <div className="mt-3 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="text-4xl font-extrabold text-[#3f342f] sm:text-5xl">
                Explore our menu
              </h1>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#73625a]">
                Find comfort food, quick bites, and restaurant favorites ready for delivery.
              </p>
            </div>
            <span className="w-fit rounded-full bg-[#eaf7ee] px-4 py-2 text-sm font-bold text-[#27765a]">
              120+ dishes available
            </span>
          </div>
        </section>

        {/* Search and filter controls are prepared for future API-backed filtering. */}
        <section className="mb-8 grid gap-3 rounded-2xl border border-[#f1ddd7] bg-white/80 p-4 shadow-sm backdrop-blur md:grid-cols-[1fr_auto]">
          <input
            type="text"
            placeholder="Search for pizza, momo, burger..."
            className="w-full rounded-xl border border-[#f1ddd7] bg-white px-4 py-3 text-[#3f342f] outline-none transition focus:border-[#4A7C63] focus:ring-4 focus:ring-[#eaf7ee]"
          />
          <select className="rounded-xl border border-[#f1ddd7] bg-white px-4 py-3 font-semibold text-[#3f342f] outline-none transition focus:border-[#4A7C63] focus:ring-4 focus:ring-[#eaf7ee]">
            <option>All categories</option>
            <option>Pizza</option>
            <option>Burger</option>
            <option>Nepali</option>
            <option>Pasta</option>
          </select>
        </section>

        {/* Static cards keep the page polished until live menu data is connected. */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {menuItems.map((item) => (
            <article
              key={item.id}
              className="overflow-hidden rounded-2xl border border-[#f1ddd7] bg-white shadow-lg shadow-[#f1b9aa]/15 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex h-36 items-center justify-center bg-gradient-to-br from-[#fff1ec] via-white to-[#eaf7ee]">
                <span className="text-5xl font-black text-[#e9866a]">{item.name.charAt(0)}</span>
              </div>
              <div className="space-y-4 p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-[#fff1ec] px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[#a85643]">
                    {item.tag}
                  </span>
                  <span className="font-extrabold text-[#12372A]">{item.price}</span>
                </div>
                <div>
                  <h2 className="text-lg font-bold text-[#3f342f]">{item.name}</h2>
                  <p className="mt-1 text-sm font-semibold text-[#4A7C63]">{item.category}</p>
                  <p className="mt-3 text-sm leading-6 text-[#73625a]">{item.description}</p>
                </div>
                <button className="w-full rounded-xl bg-[#e9866a] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#d97358]">
                  Add to cart
                </button>
              </div>
            </article>
          ))}
        </section>
      </main>

      {/* Shared app promotion: keeps Menu aligned with the Home page experience. */}
      <AppDownloadSection compact />
    </div>
  )
}
