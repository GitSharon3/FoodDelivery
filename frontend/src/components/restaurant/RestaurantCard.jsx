const RestaurantCard = ({ image, name, cuisine, rating, deliveryTime, distance, featured }) => {
  return (
    <div className="overflow-hidden rounded-lg border border-[#f1ddd7] bg-white shadow-lg shadow-[#f1b9aa]/20 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-52 overflow-hidden bg-[#fff1ec]">
        {image ? (
          <img src={image} alt={name} className="h-full w-full object-cover" loading="lazy" />
        ) : (
          <div className="flex h-full items-center justify-center text-[#746963]">Image unavailable</div>
        )}
        {featured ? (
          <span className="absolute left-4 top-4 rounded-full bg-[#e9866a] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-sm">
            Featured
          </span>
        ) : null}
      </div>

      <div className="space-y-4 p-5">
        <div>
          <h3 className="text-xl font-semibold text-[#3f342f]">{name}</h3>
          <p className="mt-2 text-sm text-[#746963]">{cuisine}</p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-[#746963]">
          <span className="inline-flex items-center rounded-full bg-[#fff1ec] px-3 py-1 font-semibold text-[#a85643]">
            Rating: {rating}
          </span>
          <span>{deliveryTime}</span>
          <span>{distance}</span>
        </div>

        <button className="w-full rounded-full bg-[#e9866a] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#d97358]">
          View Menu
        </button>
      </div>
    </div>
  )
}

export default RestaurantCard
