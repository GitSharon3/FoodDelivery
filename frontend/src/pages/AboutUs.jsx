export default function AboutUs() {
  const values = [
    {
      title: 'Fresh, trusted meals',
      description: 'We partner with local restaurants that care about consistency, flavor, and thoughtful packing.',
    },
    {
      title: 'Fast neighborhood delivery',
      description: 'Orders are routed with nearby kitchens first, so food reaches your table warmer and quicker.',
    },
    {
      title: 'People-first support',
      description: 'From restaurant questions to delivery updates, NomNum keeps the ordering experience clear.',
    },
  ]

  const stats = [
    ['35+', 'restaurant partners'],
    ['25 min', 'average delivery target'],
    ['7 days', 'service every week'],
  ]

  return (
    <div className="min-h-screen bg-[#FFF8E7]">
      <section className="relative overflow-hidden px-4 py-16 sm:py-20">
        <div className="absolute left-0 top-0 h-full w-1/2 bg-[#D4E5CF]/30" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#FF8C42]">About NomNom</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight text-[#5C3D2E] sm:text-6xl">
              Good food should feel close, simple, and worth looking forward to.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-[#6B4423] sm:text-lg">
              NomNum connects hungry customers with reliable local restaurants across the city. We focus on clear menus,
              smooth ordering, careful delivery, and the small details that make a meal arrive the way it should.
            </p>
          </div>

          <div className="overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-[#6B4423]/10">
            <img
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80"
              alt="Restaurant team preparing food"
              className="h-[360px] w-full object-cover sm:h-[460px]"
            />
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-12">
        <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-3">
          {stats.map(([value, label]) => (
            <div key={label} className="rounded-2xl border border-[#F0D9C6] bg-[#FFF8E7] p-6 text-center">
              <p className="text-3xl font-extrabold text-[#FF8C42]">{value}</p>
              <p className="mt-2 text-sm font-semibold uppercase tracking-[0.16em] text-[#6B4423]">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#FF8C42]">What guides us</p>
            <h2 className="mt-3 text-3xl font-extrabold text-[#5C3D2E] sm:text-4xl">Built for better everyday ordering.</h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {values.map((item, index) => (
              <article key={item.title} className="rounded-2xl border border-[#F0D9C6] bg-white p-7 shadow-lg shadow-[#6B4423]/5">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FF8C42] text-lg font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="mt-6 text-xl font-bold text-[#5C3D2E]">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-gray-600">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-16">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] bg-[#5C3D2E] md:grid-cols-2">
          <div className="p-8 text-[#FFF8E7] sm:p-10 lg:p-14">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#FFB36B]">Our promise</p>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">Less waiting, fewer surprises, better meals.</h2>
            <p className="mt-5 leading-8 text-[#F5E6D3]">
              We keep the product focused on the full ordering journey: find a restaurant, choose confidently, check out
              quickly, and know where your food is headed.
            </p>
          </div>
          <div className="bg-[#FF8C42] p-8 sm:p-10 lg:p-14">
            <h3 className="text-2xl font-extrabold text-white">Serving customers and restaurants together.</h3>
            <p className="mt-4 leading-8 text-white/90">
              For customers, NomNum means reliable meals. For restaurants, it means a cleaner way to reach people nearby
              without losing the personality of their food.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
