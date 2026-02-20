import { ArrowRight, Link2, Shuffle, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useNavigate } from '@tanstack/react-router';

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="container">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-gradient-to-br from-primary/20 via-accent/20 to-transparent blur-3xl" />
        </div>
        
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            {/* Left Column - Text Content */}
            <div className="space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                <Link2 className="h-4 w-4" />
                Link Management Made Simple
              </div>
              
              <div className="space-y-4">
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent">
                  Easily Rotate and Manage Your Favorite Links
                </h1>
                <p className="text-lg text-muted-foreground md:text-xl">
                  Create a collection of links and let Link Rotator handle the rest. 
                  Perfect for A/B testing, load distribution, or cycling through multiple destinations.
                </p>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row lg:justify-start justify-center">
                <Button 
                  size="lg" 
                  className="gap-2 text-base"
                  onClick={() => navigate({ to: '/dashboard' })}
                >
                  Get Started
                  <ArrowRight className="h-5 w-5" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  className="gap-2 text-base"
                  onClick={() => navigate({ to: '/dashboard' })}
                >
                  View Dashboard
                </Button>
              </div>
            </div>

            {/* Right Column - Hero Image */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-2xl" />
              <div className="relative rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm p-8 shadow-2xl">
                <img 
                  src="/assets/generated/hero-links-illustration.dim_800x600.png" 
                  alt="Link rotation illustration"
                  className="w-full h-auto rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 border-t border-border/40">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              Powerful Features
            </h2>
            <p className="text-lg text-muted-foreground">
              Everything you need to manage and rotate your links effectively
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Shuffle className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Smart Rotation</CardTitle>
                <CardDescription>
                  Choose between random or sequential rotation modes to control how your links are served
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                  <BarChart3 className="h-6 w-6 text-accent" />
                </div>
                <CardTitle>Visit Analytics</CardTitle>
                <CardDescription>
                  Track visit counts for each link to understand which destinations are most popular
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Link2 className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Easy Management</CardTitle>
                <CardDescription>
                  Add, edit, and delete links with a simple interface. Manage up to 20 links in your collection
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 border-t border-border/40">
        <div className="mx-auto max-w-3xl text-center">
          <div className="rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5 p-12">
            <h2 className="text-3xl font-bold tracking-tight mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Start managing your links today. It's simple, fast, and powerful.
            </p>
            <Button 
              size="lg" 
              className="gap-2"
              onClick={() => navigate({ to: '/dashboard' })}
            >
              Go to Dashboard
              <ArrowRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
