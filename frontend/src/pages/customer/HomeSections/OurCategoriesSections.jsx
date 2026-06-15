import CategoriesCard from '../../../components/menu/CategoriesCard';

// Keep category shape API-friendly so this array can be replaced by fetched data later.
const sampleCategories = [
  {
    id: 1,
    title: 'Nepali Street Styled',
    price: '6.19',
    oldPrice: '8.49',
    badge: 'New',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=70',
  },
  {
    id: 2,
    title: 'Pizza',
    price: '7.49',
    oldPrice: null,
    badge: 'Hot',
    image: 'https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=800&q=70',
  },
  {
    id: 3,
    title: 'Desserts',
    price: '4.99',
    oldPrice: '5.99',
    badge: '',
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=800&q=70',
  },
  {
    id: 4,
    title: 'Indian Cuisine',
    price: '4.99',
    oldPrice: '5.99',
    badge: '',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=70',
  },
  {
    id: 5,
    title: 'Chinese Cuisine',
    price: '4.99',
    oldPrice: '5.99',
    badge: '',
    image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=800&q=70',
  },
  {
    id: 6,
    title: 'Italian Cuisine',
    price: '4.99',
    oldPrice: '5.99',
    badge: '',
    image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=70',
  },
];

const OurCategoriesSections = () => {
  return (
    <section className="relative py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-8 flex flex-col gap-3 text-center sm:mb-10">
          <span className="mx-auto inline-flex rounded-full border border-[#d7c6ff] bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-[#6f5aa8] shadow-sm">
            Taste by mood
          </span>
          <h2 className="text-4xl font-bold tracking-tight text-[#3f342f] sm:text-5xl">
            Our Categories
          </h2>
          <p className="mx-auto max-w-2xl text-sm text-[#746963] sm:text-base">
            Scroll horizontally to browse clear, tappable food categories.
          </p>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#fffdf8] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#fffdf8] to-transparent" />
          <div
            className="category-scroll flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-2 py-5 sm:gap-5"
            aria-label="Food categories horizontal list"
          >
            {sampleCategories.map((cat) => (
              <CategoriesCard
                key={cat.id}
                image={cat.image}
                title={cat.title}
                price={cat.price}
                oldPrice={cat.oldPrice}
                badge={cat.badge}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurCategoriesSections;
