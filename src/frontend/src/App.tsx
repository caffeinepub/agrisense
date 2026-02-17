import { useEffect, useState } from 'react';
import { useInternetIdentity } from './hooks/useInternetIdentity';
import { useActor } from './hooks/useActor';
import { useFarmProfile } from './hooks/useFarmProfile';
import { useQueryClient } from '@tanstack/react-query';
import AuthGate from './components/AuthGate';
import OnboardingScreen from './screens/OnboardingScreen';
import AppShell from './components/AppShell';
import { Toaster } from '@/components/ui/sonner';
import { ThemeProvider } from 'next-themes';

export default function App() {
  const { identity, loginStatus } = useInternetIdentity();
  const { actor } = useActor();
  const { hasProfile, isLoading: profileLoading, isFetched } = useFarmProfile();
  const queryClient = useQueryClient();
  const [showOnboarding, setShowOnboarding] = useState(false);

  const isAuthenticated = !!identity;

  // Determine if we should show onboarding
  useEffect(() => {
    if (isAuthenticated && !profileLoading && isFetched) {
      setShowOnboarding(!hasProfile);
    }
  }, [isAuthenticated, hasProfile, profileLoading, isFetched]);

  const handleOnboardingComplete = () => {
    setShowOnboarding(false);
    queryClient.invalidateQueries({ queryKey: ['farmProfile'] });
  };

  // Show auth gate if not authenticated
  if (!isAuthenticated) {
    return (
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
        <AuthGate />
        <Toaster />
      </ThemeProvider>
    );
  }

  // Show loading while checking profile
  if (profileLoading || !isFetched) {
    return (
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
        <div className="flex h-screen items-center justify-center bg-background">
          <div className="text-center">
            <div className="mb-4 h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto" />
            <p className="text-muted-foreground">Loading your farm...</p>
          </div>
        </div>
        <Toaster />
      </ThemeProvider>
    );
  }

  // Show onboarding if no profile
  if (showOnboarding) {
    return (
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
        <OnboardingScreen onComplete={handleOnboardingComplete} />
        <Toaster />
      </ThemeProvider>
    );
  }

  // Show main app
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <AppShell />
      <Toaster />
    </ThemeProvider>
  );
}
