import { useState, useContext, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const auth = useContext(AuthContext)
  const user = auth ? auth.user : null
  const isLoading = auth ? auth.isLoading : false
  const navigate = useNavigate()
  const location = useLocation()

  // Preserved destination or default to home
  const destination = location.state?.from?.pathname || '/'

  // Redirect if already authenticated
  useEffect(() => {
    if (!isLoading && user) {
      navigate(destination, { replace: true })
    }
  }, [user, isLoading, navigate, destination])

  async function handleSubmit(e) {
    e.preventDefault()
    setErrorMessage('')

    const trimmedEmail = email.trim()

    // Basic frontend validation
    if (!trimmedEmail) {
      setErrorMessage('Please enter your email address.')
      return
    }
    if (!password) {
      setErrorMessage('Please enter your password.')
      return
    }

    try {
      setIsSubmitting(true)
      if (auth?.login) {
        await auth.login({ email: trimmedEmail, password })
      }
      navigate(destination, { replace: true })
    } catch (err) {
      const serverMessage = err.response?.data?.message || 'Failed to log in. Please check your credentials.'
      setErrorMessage(serverMessage)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="flex-1 flex items-center justify-center py-8 sm:py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 border border-gray-100">
        {/* Left Column: Editorial Brand Capsule (Desktop / Large Viewports) */}
        <div className="hidden lg:flex lg:col-span-5 bg-[#0F0F11] text-white p-8 sm:p-10 flex-col justify-between relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black/80 pointer-events-none" />

          {/* Upper Brand Metadata */}
          <div className="relative z-10 flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded text-[11px] font-bold tracking-widest uppercase bg-[#ff6f61] text-white">
                ShopVerse
              </span>
              <span className="text-[11px] font-semibold text-gray-400 tracking-wider uppercase">
                Streetwear
              </span>
            </div>
            <h2 className="text-2xl font-bold uppercase tracking-tight text-white mt-2">
              Shop<span className="text-[#ff6f61]">Verse</span> Store
            </h2>
            <p className="text-sm text-gray-300 leading-relaxed mt-1">
              Discover quality streetwear, graphic tees, hoodies, and artist-designed apparel.
            </p>
          </div>

          {/* Lower Editorial Data */}
          <div className="relative z-10 flex flex-col gap-4 pt-10">
            <div className="p-4 rounded-xl bg-neutral-900/80 border border-neutral-800 text-xs text-gray-400 flex flex-col gap-2">
              <div className="flex justify-between items-center text-gray-300 font-semibold uppercase tracking-wider">
                <span>Account Access</span>
                <span className="text-[#ff6f61]">Ready</span>
              </div>
              <div className="w-full h-1 bg-neutral-800 rounded-full overflow-hidden">
                <div className="h-full bg-[#ff6f61] w-full rounded-full" />
              </div>
              <div className="flex justify-between text-[11px]">
                <span>Orders &amp; Profile</span>
                <span>Customer Portal</span>
              </div>
            </div>
            <div className="flex items-center justify-between text-[11px] text-gray-400 tracking-widest uppercase">
              <span>TOKYO // BERLIN // NYC</span>
              <span>&copy; ShopVerse</span>
            </div>
          </div>
        </div>

        {/* Right Column: Authentication Form Panel */}
        <div className="lg:col-span-7 p-6 sm:p-10 md:p-12 flex flex-col justify-between">
          <div>
            {/* Top Return Link */}
            <div className="flex items-center justify-between mb-8">
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-500 hover:text-black transition-colors min-h-[44px]"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                <span>Back to Shop</span>
              </Link>
              <span className="text-[11px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded bg-gray-100 text-gray-600">
                Account Sign In
              </span>
            </div>

            {/* Header */}
            <div className="mb-6">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 uppercase tracking-tight">
                Welcome Back
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                Sign in to manage your account and orders.
              </p>
            </div>

            {/* Error Message Box */}
            {errorMessage && (
              <div
                role="alert"
                className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm flex items-start gap-2.5"
              >
                <svg className="w-5 h-5 flex-shrink-0 mt-0.5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* Email Field */}
              <div>
                <label
                  htmlFor="email-input"
                  className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="email-input"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@domain.com"
                  required
                  disabled={isSubmitting}
                  className="w-full h-12 px-4 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff6f61] focus:border-transparent transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
                />
              </div>

              {/* Password Field */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="password-input"
                    className="block text-xs font-bold uppercase tracking-wider text-gray-700"
                  >
                    Password
                  </label>
                </div>
                <div className="relative flex items-center">
                  <input
                    id="password-input"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    disabled={isSubmitting}
                    className="w-full h-12 pl-4 pr-12 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff6f61] focus:border-transparent transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-2 p-2 text-gray-400 hover:text-gray-700 focus:outline-none min-h-[44px] min-w-[44px] flex items-center justify-center"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-12 rounded-lg bg-[#ff6f61] hover:bg-[#e85b4d] text-white font-bold text-sm uppercase tracking-wider transition-all duration-200 active:scale-[0.99] shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed min-h-[44px]"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Logging In...</span>
                    </>
                  ) : (
                    <>
                      <span>Log In</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Register Link Switcher */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Don&apos;t have an account?{' '}
                <Link
                  to="/register"
                  className="font-bold text-gray-900 hover:text-[#ff6f61] underline underline-offset-4 transition-colors ml-1"
                >
                  Create an account
                </Link>
              </p>
            </div>
          </div>

          {/* Bottom Branding Note */}
          <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-center gap-2 text-gray-400 text-xs uppercase tracking-widest">
            <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <span>ShopVerse Official Store</span>
          </div>
        </div>
      </div>
    </div>
  )
}
