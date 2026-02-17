import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Button } from '@/components/ui/button';
import { Sprout, Droplets, Sun, Cloud } from 'lucide-react';

export default function AuthGate() {
  const { login, loginStatus } = useInternetIdentity();

  const isLoggingIn = loginStatus === 'logging-in';

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50 dark:from-green-950 dark:via-emerald-950 dark:to-lime-950 flex flex-col items-center justify-center p-4">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <Sprout className="absolute top-20 left-10 w-16 h-16 text-green-200/30 dark:text-green-800/30" />
        <Droplets className="absolute top-40 right-20 w-12 h-12 text-blue-200/30 dark:text-blue-800/30" />
        <Sun className="absolute bottom-40 left-20 w-20 h-20 text-yellow-200/30 dark:text-yellow-800/30" />
        <Cloud className="absolute bottom-20 right-10 w-16 h-16 text-gray-200/30 dark:text-gray-800/30" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <img
            src="/assets/generated/app-logo.dim_512x512.png"
            alt="AgriSense Logo"
            className="w-24 h-24 mx-auto mb-4"
          />
          <h1 className="text-4xl font-bold text-green-800 dark:text-green-200 mb-2">
            AgriSense
          </h1>
          <p className="text-lg text-green-700 dark:text-green-300">
            Smart Farming Intelligence
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-green-200 dark:border-green-800">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Welcome Back
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Sign in to access your farm dashboard and AI-powered insights.
          </p>

          <Button
            onClick={login}
            disabled={isLoggingIn}
            className="w-full h-12 text-lg bg-green-600 hover:bg-green-700 text-white rounded-xl"
          >
            {isLoggingIn ? (
              <>
                <div className="mr-2 h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                Signing in...
              </>
            ) : (
              'Sign In'
            )}
          </Button>

          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
              Secure authentication powered by Internet Identity
            </p>
          </div>
        </div>

        {/* Features */}
        <div className="mt-8 grid grid-cols-2 gap-4 text-center">
          <div className="bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm rounded-xl p-4 border border-green-100 dark:border-green-900">
            <Sprout className="w-8 h-8 text-green-600 dark:text-green-400 mx-auto mb-2" />
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Crop Advisory
            </p>
          </div>
          <div className="bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm rounded-xl p-4 border border-blue-100 dark:border-blue-900">
            <Droplets className="w-8 h-8 text-blue-600 dark:text-blue-400 mx-auto mb-2" />
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Smart Irrigation
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
