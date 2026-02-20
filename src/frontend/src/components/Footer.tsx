import { Heart } from 'lucide-react';
import { useState } from 'react';
import PrivacyPolicyDialog from './PrivacyPolicyDialog';

export default function Footer() {
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);

  return (
    <>
      <footer className="border-t border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-center">
          <div className="flex flex-col items-center gap-1 sm:flex-row sm:gap-2">
            <p className="text-sm text-muted-foreground">
              © 2025. Built with{' '}
              <Heart className="inline h-3.5 w-3.5 fill-destructive text-destructive" />{' '}
              using{' '}
              <a
                href="https://caffeine.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground underline-offset-4 hover:underline"
              >
                caffeine.ai
              </a>
            </p>
            <span className="hidden sm:inline text-muted-foreground">•</span>
            <button
              onClick={() => setIsPrivacyOpen(true)}
              className="text-sm text-muted-foreground underline-offset-4 hover:underline"
            >
              Privacy Policy
            </button>
          </div>
        </div>
      </footer>
      
      <PrivacyPolicyDialog open={isPrivacyOpen} onOpenChange={setIsPrivacyOpen} />
    </>
  );
}
