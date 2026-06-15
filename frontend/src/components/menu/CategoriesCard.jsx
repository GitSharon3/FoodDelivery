// Single category card used by horizontal category scrollers and future grids.
const CategoriesCard = ({ image, title, price, oldPrice, badge = '' }) => {
  return (
    <div
      className="w-[250px] shrink-0 snap-center rounded-lg border border-[#f1ddd7] bg-white/90 p-3 shadow-[0_18px_45px_rgba(169,111,86,0.12)] backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_55px_rgba(169,111,86,0.16)] sm:w-[270px]"
    >
      <div className="relative overflow-hidden rounded-lg bg-[#fff1ec]">
        {badge ? (
          <div
            className="absolute left-3 top-3 z-10 rounded-full bg-[#f6b7a6] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#59352b]"
          >
            {badge}
          </div>
        ) : null}

        {image ? (
          <img src={image} alt={title} className="h-40 w-full object-cover transition duration-700 hover:scale-105 sm:h-44" loading="lazy" />
        ) : (
          <div
            className="flex h-40 w-full items-center justify-center bg-[#fff1ec] text-sm text-[#746963] sm:h-44"
          >
            Image unavailable
          </div>
        )}
      </div>

      <div className="mt-4">
        <h3 className="text-lg font-semibold leading-tight text-[#3f342f]">
          {title}
        </h3>
        <p className="mt-2 text-sm text-[#746963]">Freshly prepared, tasty choice.</p>

        <div className="mt-4 flex items-center justify-between gap-4">
          <div className="flex flex-col">
            {oldPrice ? (
              <span className="text-sm text-[#9b8f89] line-through">₹{oldPrice}</span>
            ) : null}
            <span className="text-2xl font-bold text-[#d97358]">
              ₹{price}
            </span>
          </div>

          <button
            className="rounded-full bg-[#e9866a] px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-[#f1b9aa]/40 transition hover:-translate-y-0.5 hover:bg-[#d97358]"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default CategoriesCard;
