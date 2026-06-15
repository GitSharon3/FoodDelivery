import { colors } from '../../../constants/colors';

/**
 * WhyChooseUsSection Component
 *
 * Provides a polished and inviting feature section for the homepage.
 * The design uses soft background tones, spaced cards, and smooth hover motion.
 */
export default function WhyChooseUsSection() {
  return (
    <section
      className="relative overflow-hidden py-20 px-4 sm:px-6 lg:px-8"
      style={{ backgroundColor: colors.secondary.beige }}
    >
      {/* Soft floating circles for a subtle decorative background */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-48 w-48 -translate-x-1/2 rounded-full bg-[#FFE6C6] opacity-70 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-8 top-24 h-28 w-28 rounded-full bg-[#D9E5C8] opacity-75 blur-2xl"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto">

        {/* Trust section with soft callout */}
        <div
          className="mt-16 rounded-[2rem] border border-[#DFD4C4] bg-[#F6F0E8] px-8 py-10 shadow-sm"
          style={{ boxShadow: '0 20px 50px rgba(107,68,35,0.08)' }}
        >
          <div className="grid gap-10 lg:grid-cols-[1.8fr_1fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em]" style={{ color: colors.primary.greenMuted }}>
                Trusted by thousands
              </p>
              <h3
                className="mt-4 text-3xl font-bold leading-tight sm:text-4xl"
                style={{ color: colors.primary.brownDark }}
              >
                Fast, reliable, and highly rated food delivery.
              </h3>
              <p
                className="mt-4 max-w-xl text-base leading-7"
                style={{ color: colors.neutral.gray600 }}
              >
                From hungry evenings to celebration moments, we make every order feel effortless with trusted delivery and quality service.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-3">
              <div className="rounded-3xl bg-white p-6 text-center shadow-sm transition-transform duration-300 hover:-translate-y-1">
                <p
                  className="text-3xl font-bold"
                  style={{ color: colors.primary.orange }}
                >
                  50K+
                </p>
                <p className="mt-2 text-sm" style={{ color: colors.neutral.gray600 }}>
                  Orders Delivered
                </p>
              </div>
              <div className="rounded-3xl bg-white p-6 text-center shadow-sm transition-transform duration-300 hover:-translate-y-1">
                <p
                  className="text-3xl font-bold"
                  style={{ color: colors.primary.orange }}
                >
                  500+
                </p>
                <p className="mt-2 text-sm" style={{ color: colors.neutral.gray600 }}>
                  Partner Restaurants
                </p>
              </div>
              <div className="rounded-3xl bg-white p-6 text-center shadow-sm transition-transform duration-300 hover:-translate-y-1">
                <p
                  className="text-3xl font-bold"
                  style={{ color: colors.primary.orange }}
                >
                  4.8★
                </p>
                <p className="mt-2 text-sm" style={{ color: colors.neutral.gray600 }}>
                  Average Rating
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
