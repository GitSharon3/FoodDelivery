import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import useAuth from '../../hooks/useAuth'

export default function Login() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { login } = useAuth()
  const redirectTo = searchParams.get('redirect') || '/checkout'

  const handleSubmit = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    login({
      email: formData.get('email').trim(),
      name: formData.get('name')?.trim(),
    })
    navigate(redirectTo, { replace: true })
  }

  return (
    <div className="min-h-screen bg-[#FFF8E7] px-4 py-12">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-[#6B4423]/10 lg:grid-cols-[0.95fr_1.05fr]">
        <section className="relative hidden min-h-[620px] overflow-hidden bg-[#5C3D2E] p-10 text-white lg:block">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80"
            alt="Dinner table with fresh food"
            className="absolute inset-0 h-full w-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2D1D16] via-[#5C3D2E]/45 to-transparent" />
          <div className="relative flex h-full flex-col justify-between">
            <Link to="/" className="text-2xl font-extrabold tracking-tight">NomNom</Link>
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#FFB36B]">Welcome back</p>
              <h1 className="mt-4 text-5xl font-extrabold leading-tight">Your next favorite meal is close.</h1>
              <p className="mt-5 max-w-md leading-8 text-[#FFF8E7]">
                Sign in to continue ordering, save delivery details, and get back to checkout quickly.
              </p>
            </div>
          </div>
        </section>

        <section className="flex items-center px-6 py-10 sm:px-10 lg:px-14">
          <div className="w-full">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#FF8C42]">Customer login</p>
            <h2 className="mt-3 text-3xl font-extrabold text-[#5C3D2E] sm:text-4xl">Sign in to NomNom</h2>
            <p className="mt-3 text-sm leading-6 text-gray-600">
              Use your email to continue. This demo stores your session locally in the browser.
            </p>

            <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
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
                  placeholder="Enter your password"
                  className="mt-2 w-full rounded-2xl border border-[#F0D9C6] bg-[#FFF8E7] px-4 py-3 text-[#5C3D2E] outline-none transition focus:border-[#FF8C42] focus:bg-white focus:ring-4 focus:ring-[#FF8C42]/15"
                />
              </label>

              <div className="flex items-center justify-between gap-4 text-sm">
                <label className="flex items-center gap-2 text-gray-600">
                  <input type="checkbox" className="h-4 w-4 rounded border-[#F0D9C6] accent-[#FF8C42]" />
                  Remember me
                </label>
                <a href="mailto:support@nomnom.com" className="font-semibold text-[#FF8C42] hover:text-[#E67E33]">
                  Need help?
                </a>
              </div>

              <button
                type="submit"
                className="w-full rounded-2xl bg-[#FF8C42] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#FF8C42]/25 transition hover:bg-[#E67E33] active:scale-[0.99]"
              >
                Login and Continue
              </button>
            </form>

            <p className="mt-7 text-center text-sm text-gray-600">
              New to NomNom?{' '}
              <Link to={`/register?redirect=${encodeURIComponent(redirectTo)}`} className="font-bold text-[#FF8C42] hover:text-[#E67E33]">
                Create an account
              </Link>
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}
