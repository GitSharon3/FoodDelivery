import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import useAuth from '../../hooks/useAuth'

export default function Register() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { register } = useAuth()
  const redirectTo = searchParams.get('redirect') || '/checkout'

  const handleSubmit = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    register({
      fullName: formData.get('fullName').trim(),
      email: formData.get('email').trim(),
    })
    navigate(redirectTo, { replace: true })
  }

  return (
    <div className="min-h-screen bg-[#FFF8E7] px-4 py-12">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-[#6B4423]/10 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="flex items-center px-6 py-10 sm:px-10 lg:px-14">
          <div className="w-full">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#FF8C42]">Create account</p>
            <h1 className="mt-3 text-3xl font-extrabold text-[#5C3D2E] sm:text-4xl">Start ordering with NomNom</h1>
            <p className="mt-3 text-sm leading-6 text-gray-600">
              Join once, then move from menu to checkout without repeating your details every time.
            </p>

            <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
              <label className="block">
                <span className="text-sm font-semibold text-[#6B4423]">Full name</span>
                <input
                  name="fullName"
                  type="text"
                  required
                  placeholder="Your name"
                  className="mt-2 w-full rounded-2xl border border-[#F0D9C6] bg-[#FFF8E7] px-4 py-3 text-[#5C3D2E] outline-none transition focus:border-[#FF8C42] focus:bg-white focus:ring-4 focus:ring-[#FF8C42]/15"
                />
              </label>

              <label className="block">
                <span className="text-sm font-semibold text-[#6B4423]">Email address</span>
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-2xl border border-[#F0D9C6] bg-[#FFF8E7] px-4 py-3 text-[#5C3D2E] outline-none transition focus:border-[#FF8C42] focus:bg-white focus:ring-4 focus:ring-[#FF8C42]/15"
                />
              </label>

              <label className="block">
                <span className="text-sm font-semibold text-[#6B4423]">Password</span>
                <input
                  name="password"
                  type="password"
                  required
                  minLength="6"
                  placeholder="Create a password"
                  className="mt-2 w-full rounded-2xl border border-[#F0D9C6] bg-[#FFF8E7] px-4 py-3 text-[#5C3D2E] outline-none transition focus:border-[#FF8C42] focus:bg-white focus:ring-4 focus:ring-[#FF8C42]/15"
                />
              </label>

              <label className="flex items-start gap-3 text-sm leading-6 text-gray-600">
                <input type="checkbox" required className="mt-1 h-4 w-4 rounded border-[#F0D9C6] accent-[#FF8C42]" />
                I agree to receive order updates and understand this demo stores my session locally.
              </label>

              <button
                type="submit"
                className="w-full rounded-2xl bg-[#FF8C42] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#FF8C42]/25 transition hover:bg-[#E67E33] active:scale-[0.99]"
              >
                Register and Continue
              </button>
            </form>

            <p className="mt-7 text-center text-sm text-gray-600">
              Already have an account?{' '}
              <Link to={`/login?redirect=${encodeURIComponent(redirectTo)}`} className="font-bold text-[#FF8C42] hover:text-[#E67E33]">
                Login
              </Link>
            </p>
          </div>
        </section>

        <section className="relative hidden min-h-[620px] overflow-hidden bg-[#5C3D2E] p-10 text-white lg:block">
          <img
            src="https://images.unsplash.com/photo-1543352634-a1c51d9f1fa7?auto=format&fit=crop&w=1200&q=80"
            alt="Fresh colorful meal"
            className="absolute inset-0 h-full w-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2D1D16] via-[#5C3D2E]/35 to-transparent" />
          <div className="relative flex h-full flex-col justify-between">
            <Link to="/" className="text-2xl font-extrabold tracking-tight">NomNom</Link>
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#FFB36B]">Fresh start</p>
              <h2 className="mt-4 text-5xl font-extrabold leading-tight">Order smarter from day one.</h2>
              <p className="mt-5 max-w-md leading-8 text-[#FFF8E7]">
                Save your customer profile and move through checkout with fewer steps the next time hunger calls.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
