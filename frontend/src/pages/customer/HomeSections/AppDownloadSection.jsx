import { Link } from 'react-router-dom';

/**
 * AppDownloadSection Component
 *
 * Promotes downloading the mobile app with a multi-device mockup preview
 * (iPhone and Tablet) and store download buttons.
 * Device mockups use CSS classes defined in App.css for 3D floating effects.
 */
const AppStoreIcon = () => (
  <svg className="h-8 w-8 fill-current" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
  </svg>
);

const PlayStoreIcon = () => (
  <svg className="h-8 w-8 fill-current" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.807 1.626a1 1 0 0 1 0 1.732l-2.807 1.626L15.206 12l2.492-2.492zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
  </svg>
);

/** iPhone mockup screen content */
function IPhoneScreen() {
  return (
    <>
      <div className="mb-2 flex items-center justify-between px-1 text-[10px] font-semibold text-[#60706b]">
        <span>9:41</span>
        <div className="flex items-center gap-1">
          <span className="inline-block h-2 w-3 rounded-sm border border-current" />
          <span className="inline-block h-2 w-3 rounded-sm bg-current" />
        </div>
      </div>
      <p className="phone-location">📍 Kathmandu, Nepal</p>
      <div className="phone-category-row">
        <span className="flex items-center gap-0.5">🍕 Pizza</span>
        <span className="flex items-center gap-0.5">🍔 Burger</span>
        <span className="flex items-center gap-0.5">🥗 Salad</span>
        <span className="flex items-center gap-0.5">🍜 Noodle</span>
      </div>
      <div className="phone-offer-card">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-wide text-[#8B6B3D]">
            Today's Offer
          </span>
          <strong className="mt-0.5">30% OFF</strong>
          <span className="mt-0.5 block text-[10px]">First order discount</span>
        </div>
        <div className="flex items-center justify-center rounded-xl bg-[#FFE6C6] text-4xl">
          🎉
        </div>
      </div>
      <h3 className="mt-4 text-sm font-bold text-[#1f2f2a]">Popular near you</h3>
      <div className="phone-food-grid mt-2">
        <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-[#f5ebe0] to-[#efe3d5] p-3">
          <span className="text-3xl">🍝</span>
          <span className="text-[10px] font-semibold text-[#7A665C]">Pasta</span>
        </div>
        <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-[#eaf7ee] to-[#d4eadb] p-3">
          <span className="text-3xl">🥟</span>
          <span className="text-[10px] font-semibold text-[#4A7C63]">Dumplings</span>
        </div>
      </div>
    </>
  );
}

/** Tablet mockup screen content */
function TabletScreen() {
  return (
    <>
      <div className="mb-2 flex items-center justify-between px-1 text-[10px] font-semibold text-[#60706b]">
        <span>9:41</span>
        <div className="flex items-center gap-1">
          <span className="inline-block h-2 w-3 rounded-sm border border-current" />
          <span className="inline-block h-2 w-3 rounded-sm bg-current" />
        </div>
      </div>
      <p className="phone-location">📍 Kathmandu, Nepal</p>
      <div className="phone-category-row">
        <span className="flex items-center gap-0.5">🍕 Pizza</span>
        <span className="flex items-center gap-0.5">🍔 Burger</span>
        <span className="flex items-center gap-0.5">🥗 Salad</span>
        <span className="flex items-center gap-0.5">🍜 Noodle</span>
      </div>
      <div className="phone-offer-card">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-wide text-[#8B6B3D]">
            Today's Offer
          </span>
          <strong className="mt-0.5">30% OFF</strong>
          <span className="mt-0.5 block text-[10px]">First order discount</span>
        </div>
        <div className="flex items-center justify-center rounded-xl bg-[#FFE6C6] text-4xl">
          🎉
        </div>
      </div>
    </>
  );
}

/** Android mockup screen content */
function AndroidScreen() {
  return (
    <>
      <div className="mb-2 flex items-center justify-between px-1 text-[10px] font-semibold text-[#60706b]">
        <span>9:41</span>
        <div className="flex items-center gap-1">
          <span className="inline-block h-2 w-2 rounded-full border border-current" />
          <span className="inline-block h-2 w-2 rounded-full bg-current" />
        </div>
      </div>
      <p className="phone-location">📍 Kathmandu, Nepal</p>
      <div className="phone-category-row">
        <span className="flex items-center gap-0.5">🍕 Pizza</span>
        <span className="flex items-center gap-0.5">🍔 Burger</span>
        <span className="flex items-center gap-0.5">🥗 Salad</span>
        <span className="flex items-center gap-0.5">🍜 Noodle</span>
      </div>
      <div className="phone-offer-card">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-wide text-[#8B6B3D]">
            Today's Offer
          </span>
          <strong className="mt-0.5">30% OFF</strong>
          <span className="mt-0.5 block text-[10px]">First order discount</span>
        </div>
        <div className="flex items-center justify-center rounded-xl bg-[#FFE6C6] text-4xl">
          🎉
        </div>
      </div>
    </>
  );
}

/**
 * Main AppDownloadSection component.
 * @param {{ compact?: boolean }} props - If compact, renders a simplified banner.
 */
export default function AppDownloadSection({ compact }) {
  if (compact) {
    return (
      <section className="px-4 py-10 sm:py-12">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-lg border border-[#f1ddd7] bg-[linear-gradient(135deg,#fff1ec_0%,#fffaf2_54%,#eef6ff_100%)] shadow-[0_22px_70px_rgba(169,111,86,0.12)]">
          <div className="flex flex-col items-center gap-6 p-6 text-center sm:flex-row sm:text-left lg:p-8">
            <div className="flex-1">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#a85643]">
                Mobile app
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[#3f342f] sm:text-3xl">
                Get the app
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#746963]">
                Order on the go — download our app for exclusive deals and faster checkout.
              </p>
            </div>
            <div className="flex shrink-0 gap-3">
              <Link
                to="#"
                className="inline-flex items-center gap-2 rounded-full bg-[#121816] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#2a3a34]"
              >
                <AppStoreIcon />
                App Store
              </Link>
              <Link
                to="#"
                className="inline-flex items-center gap-2 rounded-full bg-[#121816] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#2a3a34]"
              >
                <PlayStoreIcon />
                Play Store
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="overflow-hidden bg-gradient-to-b from-white to-[#f7faf5] px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
          {/* Text side */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#4A7C63]">
              Download app
            </p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#3f342f] sm:text-4xl lg:text-5xl">
              Order food anytime, <br />
              <span className="text-[#e9866a]">anywhere</span>
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#746963]">
              Get exclusive offers, track your delivery in real-time, and enjoy a
              seamless ordering experience right from your phone.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3 text-sm sm:flex sm:flex-wrap">
              <span className="flex items-center gap-2 rounded-full bg-white px-4 py-2 font-semibold text-[#3f342f] shadow-sm">
                <span className="text-[#4A7C63]">✓</span> Real-time tracking
              </span>
              <span className="flex items-center gap-2 rounded-full bg-white px-4 py-2 font-semibold text-[#3f342f] shadow-sm">
                <span className="text-[#4A7C63]">✓</span> Exclusive offers
              </span>
              <span className="flex items-center gap-2 rounded-full bg-white px-4 py-2 font-semibold text-[#3f342f] shadow-sm">
                <span className="text-[#4A7C63]">✓</span> Easy checkout
              </span>
              <span className="flex items-center gap-2 rounded-full bg-white px-4 py-2 font-semibold text-[#3f342f] shadow-sm">
                <span className="text-[#4A7C63]">✓</span> 24/7 support
              </span>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="#"
                className="inline-flex items-center gap-3 rounded-full bg-[#121816] px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[#2a3a34]"
              >
                <AppStoreIcon />
                <span>
                  <span className="block text-[9px] font-normal opacity-70">Download on the</span>
                  <span className="text-base">App Store</span>
                </span>
              </Link>
              <Link
                to="#"
                className="inline-flex items-center gap-3 rounded-full border-2 border-[#121816] bg-white px-6 py-3 text-sm font-semibold text-[#121816] shadow-lg transition hover:bg-[#f7faf5]"
              >
                <PlayStoreIcon />
                <span>
                  <span className="block text-[9px] font-normal opacity-70">Get it on</span>
                  <span className="text-base">Google Play</span>
                </span>
              </Link>
            </div>
          </div>

          {/* Device mockups side */}
          <div className="app-download-3d device-stack">
            {/* iPhone */}
            <div className="phone-mockup w-[220px] sm:w-[250px] device-iphone">
              <div className="phone-notch" />
              <div className="phone-shell">
                <div className="phone-screen">
                  <IPhoneScreen />
                </div>
              </div>
            </div>

            {/* Android phone */}
            <div className="phone-mockup phone-mockup-side android-phone w-[180px] sm:w-[200px] device-android">
              <div className="android-notch" />
              <div className="phone-shell android-phone">
                <div className="android-screen">
                  <AndroidScreen />
                </div>
              </div>
            </div>

            {/* Tablet */}
            <div className="tablet-mockup w-[200px] sm:w-[240px] device-tablet">
              <div className="phone-notch" />
              <div className="tablet-shell">
                <div className="tablet-screen">
                  <TabletScreen />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}