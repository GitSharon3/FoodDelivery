import { Link } from 'react-router-dom';

const appStoreButtons = [
  {
    label: 'App Store',
    eyebrow: 'Download on the',
    to: '#',
    icon: (
      <svg className="h-7 w-7 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.53 4.08zM12.03 7.25C11.88 5.02 13.69 3.18 15.77 3c.29 2.58-2.34 4.5-3.74 4.25z" />
      </svg>
    ),
  },
  {
    label: 'Google Play',
    eyebrow: 'Get it on',
    to: '#',
    icon: (
      <svg className="h-7 w-7 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3.61 1.81 13.79 12 3.61 22.19A1 1 0 0 1 3 21.27V2.73a1 1 0 0 1 .61-.92zm10.89 10.9 2.3 2.3L5.86 21.34l8.64-8.63zm3.2-3.2 2.81 1.62a1 1 0 0 1 0 1.74l-2.81 1.62L15.21 12l2.49-2.49zM5.86 2.66 16.8 8.99l-2.3 2.3-8.64-8.63z" />
      </svg>
    ),
  },
];

const categories = [
  { name: 'Restaurants', icon: '🍽️' },
  { name: 'Groceries', icon: '🥦' },
  { name: 'Bakeries', icon: '🧁' },
  { name: 'Refreshment', icon: '🍹' },
];

const menuPreview = [
  { name: 'Buff Burgers', price: 'Rs. 520' },
  { name: 'Chicken Momo', price: 'Rs. 240' },
  { name: 'Veg Chowmein', price: 'Rs. 180' },
];

function StoreButton({ store }) {
  return (
    <Link
      to={store.to}
      aria-label={`${store.eyebrow} ${store.label}`}
      className="inline-flex min-h-12 items-center gap-2 rounded-md bg-black px-4 py-2 text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#202020] focus:outline-none focus:ring-2 focus:ring-[#ff8c42] focus:ring-offset-2"
    >
      {store.icon}
      <span className="leading-none">
        <span className="block text-[9px] font-medium uppercase tracking-wide">
          {store.eyebrow}
        </span>
        <span className="block text-base font-semibold">{store.label}</span>
      </span>
    </Link>
  );
}

function MainAppScreen() {
  return (
    <div className="h-full bg-[#f7f7f4] text-[#333333]">
      <div className="flex items-center justify-between px-4 pt-4 text-[10px] font-bold">
        <span>5:39</span>
        <span>•••</span>
      </div>
      <div className="px-4 pt-3 text-center">
        <p className="text-[10px] font-extrabold uppercase tracking-wide text-[#4f6f45]">
          Map Location
        </p>
        <p className="text-[8px] font-medium text-[#669b57]">
          Naryanpath, Kathmandu 44600, Nepal
        </p>
      </div>

      {/* Category shortcuts keep the phone mockup close to a real food app home screen. */}
      <div className="mt-4 grid grid-cols-4 gap-2 px-3">
        {categories.map((category) => (
          <div key={category.name} className="rounded-xl bg-white p-2 text-center shadow-sm">
            <div className="mx-auto grid h-8 w-8 place-items-center rounded-full bg-[#eef5e8] text-base">
              {category.icon}
            </div>
            <p className="mt-1 truncate text-[7px] font-semibold text-[#777777]">
              {category.name}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 grid min-h-28 grid-cols-[0.9fr_1fr] items-center bg-white px-4 py-3">
        <div>
          <p className="text-4xl font-black leading-none text-[#13213d]">20%</p>
          <p className="-mt-1 text-xl font-black leading-none text-[#13213d]">OFF</p>
          <p className="mt-1 text-[9px] font-semibold text-[#555555]">on entire menu</p>
          <span className="mt-3 inline-flex rounded-full bg-[#f3c800] px-3 py-1 text-[8px] font-bold text-[#6b4a00]">
            Order Now
          </span>
        </div>
        <div className="grid h-24 place-items-center rounded-full bg-[#fff1d2] text-6xl">
          🍕
        </div>
      </div>

      <div className="px-4 py-4">
        <h3 className="text-sm font-extrabold">Exclusively at FoodDelivery</h3>
        <p className="mt-1 text-[10px] text-[#777777]">
          Explore fresh meals from the best eateries in town.
        </p>
        <div className="mt-3 h-24 rounded-xl bg-[linear-gradient(135deg,#5c2b1a,#d76f3c_58%,#ffe0af)] p-3 text-white shadow-sm">
          <p className="text-xs font-bold">Chef special biryani</p>
          <p className="mt-1 max-w-28 text-[9px] leading-4 opacity-85">Warm, spicy, and delivered fast.</p>
        </div>
      </div>
    </div>
  );
}

function RestaurantAppScreen() {
  return (
    <div className="h-full bg-white text-[#2f2f2f]">
      <div className="h-28 bg-[linear-gradient(135deg,#fe986f,#fff0db)] p-3">
        <div className="ml-auto grid h-20 w-20 place-items-center rounded-full bg-white/70 text-5xl shadow-sm">
          🥪
        </div>
      </div>
      <div className="-mt-5 mx-3 rounded-lg bg-white p-3 shadow-md">
        <h3 className="text-xs font-extrabold">Workshop Eatery</h3>
        <p className="mt-1 text-[8px] text-[#777777]">Lalitpur (3.97 km)</p>
        <p className="mt-1 text-[9px] font-bold text-[#555555]">Delivery from Rs. 500</p>
      </div>
      <div className="mt-3 flex justify-center gap-3 px-3 text-[#777777]">
        {['♡', '⌖', '⌘', '↗'].map((item) => (
          <span key={item} className="grid h-7 w-7 place-items-center rounded-full bg-[#f1f1f1] text-xs">
            {item}
          </span>
        ))}
      </div>
      <div className="mx-3 mt-4 rounded-lg bg-[#f7f7f7] p-3 text-center">
        <p className="text-[9px] font-bold">Delivery Hours</p>
        <p className="mt-1 text-[8px] text-[#777777]">Monday: 08:00 AM - 07:30 PM</p>
      </div>
      <div className="px-3 pt-4">
        <h3 className="text-center text-xs font-extrabold">Menu</h3>
        <div className="mt-3 space-y-2">
          {menuPreview.map((item) => (
            <div key={item.name} className="flex justify-between border-b border-[#eeeeee] pb-2 text-[9px]">
              <span className="font-semibold">{item.name}</span>
              <span className="text-[#777777]">{item.price}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PhoneMockup({ variant = 'main', children }) {
  const isMain = variant === 'main';

  return (
    <div
      className={[
        'relative shrink-0 overflow-hidden border-[6px] border-[#171717] bg-[#171717] shadow-[0_18px_45px_rgba(0,0,0,0.18)]',
        isMain
          ? 'h-[430px] w-[214px] rounded-[2rem] sm:h-[520px] sm:w-[258px]'
          : 'h-[330px] w-[164px] rounded-[1.6rem] sm:h-[410px] sm:w-[204px]',
      ].join(' ')}
    >
      <div className="absolute left-1/2 top-0 z-10 h-5 w-24 -translate-x-1/2 rounded-b-2xl bg-[#171717] sm:h-6 sm:w-28" />
      <div className="h-full overflow-hidden rounded-[1.45rem] bg-white">{children}</div>
    </div>
  );
}

/**
 * MobileAppDownload Component
 *
 * Displays a clean app promotion section for the home page with store CTAs
 * and responsive phone mockups inspired by the provided reference design.
 */
export default function MobileAppDownload() {
  return (
    <section className="overflow-hidden bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="mx-auto max-w-xl text-center lg:mx-0 lg:text-left">
          <h2 className="text-4xl font-semibold tracking-tight text-[#333333] sm:text-5xl lg:text-6xl">
            Download the app
          </h2>
          <p className="mt-6 text-xl leading-8 text-[#555555]">Always on the go.</p>
          <p className="mt-6 text-xl leading-8 text-[#555555]">
            Food - whenever and wherever you want it!
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-4 lg:justify-start">
            {appStoreButtons.map((store) => (
              <StoreButton key={store.label} store={store} />
            ))}
          </div>
        </div>

        <div className="relative mx-auto flex min-h-[450px] w-full max-w-2xl items-end justify-center pt-4 sm:min-h-[560px] lg:justify-end">
          {/* The overlapped phone pair recreates the reference layout while remaining responsive. */}
          <div className="relative z-10 translate-x-8 sm:translate-x-12">
            <PhoneMockup>
              <MainAppScreen />
            </PhoneMockup>
          </div>
          <div className="relative z-0 -ml-4 mb-1 translate-y-4 sm:-ml-6 sm:translate-y-8">
            <PhoneMockup variant="secondary">
              <RestaurantAppScreen />
            </PhoneMockup>
          </div>
        </div>
      </div>
    </section>
  );
}
