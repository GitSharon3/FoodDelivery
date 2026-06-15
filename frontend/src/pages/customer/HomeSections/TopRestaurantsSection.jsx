import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import RestaurantCard from '../../../components/restaurant/RestaurantCard'

const featuredRestaurants = [
  {
    id: 1,
    name: 'The Spice Route',
    cuisine: 'Nepali • Indian',
    rating: 4.9,
    deliveryTime: '20-30 min',
    distance: '1.2 km',
    image: 'https://images.unsplash.com/photo-1555992336-03a23c20c763?auto=format&fit=crop&w=900&q=80',
    featured: true,
  },
  {
    id: 2,
    name: 'Bella Pasta House',
    cuisine: 'Italian • Pasta',
    rating: 4.7,
    deliveryTime: '25-35 min',
    distance: '2.1 km',
    image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=900&q=80',
    featured: true,
  },
  {
    id: 3,
    name: 'Sizzle & Smoke',
    cuisine: 'BBQ • Grill',
    rating: 4.8,
    deliveryTime: '30-40 min',
    distance: '1.8 km',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
    featured: false,
  },
  {
    id: 4,
    name: 'Dragon Wok',
    cuisine: 'Chinese • Asian',
    rating: 4.6,
    deliveryTime: '20-25 min',
    distance: '0.9 km',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80',
    featured: true,
  },
  {
    id: 5,
    name: 'Veggie Haven',
    cuisine: 'Vegetarian • Health',
    rating: 4.9,
    deliveryTime: '25-30 min',
    distance: '1.5 km',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80',
    featured: true,
  },
]

const TopRestaurantsSection = () => {
  return (
    <section className="bg-gradient-to-b from-transparent to-[#fff3f0]/60 pb-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#a85643]">Top Restaurants</p>
          <h2 className="mt-3 text-4xl font-bold text-[#3f342f]">Most Featured Restaurants</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#746963] sm:text-base">
            Discover the restaurants your neighbors love most. Each restaurant is handpicked for taste, speed and quality.
          </p>
        </div>

        <div className="relative group">
          <Swiper
            modules={[Navigation, Pagination]}
            slidesPerView={1}
            centeredSlides={true}
            spaceBetween={14}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            navigation={{
              prevEl: '.top-restaurants-prev',
              nextEl: '.top-restaurants-next',
            }}
            breakpoints={{
              640: {
                slidesPerView: 1,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 1.7,
                spaceBetween: 18,
              },
              1024: {
                slidesPerView: 2.4,
                spaceBetween: 20,
              },
              1280: {
                slidesPerView: 3,
                spaceBetween: 22,
              },
            }}
            className="featured-restaurants-swiper pb-14"
          >
            {featuredRestaurants.map((restaurant) => (
              <SwiperSlide key={restaurant.id} className="flex justify-center py-8">
                <div className="featured-restaurant-slide w-full max-w-xs">
                  <RestaurantCard {...restaurant} />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Swiper navigation keeps carousel behavior discoverable on desktop and touch devices. */}
          <button
            className="top-restaurants-prev absolute left-0 top-1/2 z-10 -translate-x-2 -translate-y-1/2 rounded-full bg-white p-3 text-[#a85643] shadow-lg transition-all duration-300 hover:-translate-y-[52%] hover:bg-[#e9866a] hover:text-white md:-translate-x-4"
            aria-label="Previous slide"
          >
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            className="top-restaurants-next absolute right-0 top-1/2 z-10 -translate-y-1/2 translate-x-2 rounded-full bg-white p-3 text-[#a85643] shadow-lg transition-all duration-300 hover:-translate-y-[52%] hover:bg-[#e9866a] hover:text-white md:translate-x-4"
            aria-label="Next slide"
          >
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <style>{`
        .featured-restaurants-swiper .swiper-slide {
          opacity: 0.58;
          transform: scale(0.86);
          transition: transform 320ms ease, opacity 320ms ease;
        }

        .featured-restaurants-swiper .swiper-slide-active {
          opacity: 1;
          transform: scale(1.06);
          z-index: 2;
        }

        .swiper-pagination-bullet {
          background-color: rgba(168, 86, 67, 0.28) !important;
          width: 8px;
          height: 8px;
        }
        .swiper-pagination-bullet-active {
          background-color: rgb(168, 86, 67) !important;
        }
      `}</style>
    </section>
  )
}

export default TopRestaurantsSection
