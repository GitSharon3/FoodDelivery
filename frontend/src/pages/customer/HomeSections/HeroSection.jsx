import { Link } from 'react-router-dom'
import bowlImage from '../../../assets/images/bowl.png'
import SearchBar from '../../../components/common/SearchBar'

export default function HeroSection() {
  const handleSearch = (query) => {
    if (query.trim()) {
      window.location.href = `/restaurants?search=${encodeURIComponent(query)}`
    }
  }

  return (
    <section className="relative overflow-hidden py-14 sm:py-18 lg:py-20">
      <div className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,#ffe8cc_0%,rgba(255,232,204,0)_100%)]" />

      <div className="relative mx-auto max-w-7xl px-4">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-6">
            <span className="inline-flex rounded-full border border-[#f3c6b8] bg-white/80 px-4 py-2 text-sm font-semibold text-[#a85643] shadow-sm">
              Fresh meals, faster delivery in Kathmandu
            </span>
            <h1 className="max-w-3xl text-5xl font-extrabold tracking-tight text-[#3f342f] sm:text-6xl lg:text-7xl">
              Food that arrives warm, fast, and ready to love.
            </h1>
            <p className="max-w-2xl text-base leading-8 text-[#73625a] sm:text-lg">
              Order from favorite neighborhood restaurants with clear choices, smooth browsing, and cozy meals curated for everyday cravings.
            </p>

            {/* Search Bar - Aesthetic integration */}
            <div className="py-2">
              <SearchBar
                placeholder="Search for restaurants, cuisines, or dishes..."
                onSearch={handleSearch}
                showFilterButton={false}
                showLocationButton={false}
                variant="default"
                className="mx-auto"
              />
            </div>

            <div className="flex flex-wrap gap-4">
              <Link to="/checkout" className="inline-flex items-center justify-center rounded-full bg-[#e9866a] px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-[#f1b9aa]/40 transition hover:-translate-y-0.5 hover:bg-[#d97358]">
                Order Now
              </Link>
              <Link to="/restaurants" className="inline-flex items-center justify-center rounded-full border border-[#f1c9bd] bg-white/90 px-8 py-3 text-sm font-semibold text-[#a85643] transition hover:bg-[#fff1ec]">
                Explore Restaurants
              </Link>
            </div>
          </div>

          <div className="relative mx-auto flex justify-center">
            <div className="relative flex h-[320px] w-[320px] items-center justify-center sm:h-[420px] sm:w-[420px]">
              <div className="absolute inset-0 rounded-[32px] bg-white/90 shadow-[0_36px_100px_rgba(169,111,86,0.18)]" />
              <div
                className="absolute inset-5 rounded-[28px]"
                style={{
                  background: 'linear-gradient(135deg, #fff3d9 0%, #f8cfc2 48%, #d9ecff 100%)',
                }}
              />
              <div className="relative h-[260px] w-[260px] overflow-hidden rounded-[26px] border border-white/80 bg-white sm:h-[350px] sm:w-[350px]">
                <img
                  src={bowlImage}
                  alt="Fresh food bowl"
                  className="h-full w-full object-cover object-center"
                  fetchPriority="high"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
