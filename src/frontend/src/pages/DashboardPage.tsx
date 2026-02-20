import { useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import LinkManager from '../components/LinkManager';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LogIn, Shield } from 'lucide-react';

export default function DashboardPage() {
  const { identity, loginStatus, login } = useInternetIdentity();
  const navigate = useNavigate();
  const isAuthenticated = !!identity;
  const isInitializing = loginStatus === 'initializing';

  // Show loading state while initializing
  if (isInitializing) {
    return (
      <div className="container flex min-h-[calc(100vh-8rem)] items-center justify-center">
        <div className="text-center">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto mb-4" />
          <p className="text-sm text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // Show authentication required message if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="container flex min-h-[calc(100vh-8rem)] items-center justify-center py-8">
        <Card className="max-w-md w-full">
          <CardContent className="pt-6">
            <div className="text-center space-y-6">
              <div className="flex justify-center">
                <div className="rounded-full bg-primary/10 p-4">
                  <Shield className="h-12 w-12 text-primary" />
                </div>
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-bold">Authentication Required</h2>
                <p className="text-muted-foreground">
                  You need to be logged in to access the dashboard and manage your links.
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <Button onClick={login} className="gap-2 w-full">
                  <LogIn className="h-4 w-4" />
                  Login with Internet Identity
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => navigate({ to: '/' })}
                  className="w-full"
                >
                  Back to Home
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return <LinkManager />;
}
