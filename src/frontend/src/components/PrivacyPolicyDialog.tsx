import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';

interface PrivacyPolicyDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function PrivacyPolicyDialog({ open, onOpenChange }: PrivacyPolicyDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle>Privacy Policy</DialogTitle>
          <DialogDescription>
            Last updated: December 18, 2025
          </DialogDescription>
        </DialogHeader>
        
        <ScrollArea className="h-[60vh] pr-4">
          <div className="space-y-4 text-sm">
            <section>
              <h3 className="font-semibold text-base mb-2">1. Introduction</h3>
              <p className="text-muted-foreground">
                Welcome to Link Rotator. This privacy policy explains how we collect, use, and protect your information when you use our link management and rotation service.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-base mb-2">2. Information We Collect</h3>
              <p className="text-muted-foreground mb-2">
                We collect the following types of information:
              </p>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                <li>Links and titles you add to your collection</li>
                <li>Visit statistics for your links</li>
                <li>Rotation mode preferences</li>
                <li>Usage data and analytics</li>
              </ul>
            </section>

            <section>
              <h3 className="font-semibold text-base mb-2">3. How We Use Your Information</h3>
              <p className="text-muted-foreground mb-2">
                We use the collected information to:
              </p>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                <li>Provide and maintain the link rotation service</li>
                <li>Track visit statistics for your links</li>
                <li>Improve and optimize our service</li>
                <li>Ensure the security and integrity of the platform</li>
              </ul>
            </section>

            <section>
              <h3 className="font-semibold text-base mb-2">4. Data Storage</h3>
              <p className="text-muted-foreground">
                All data is stored securely on the Internet Computer blockchain. Your link collection and settings are associated with your account and are not shared with third parties.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-base mb-2">5. Data Security</h3>
              <p className="text-muted-foreground">
                We implement appropriate technical and organizational measures to protect your data against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-base mb-2">6. Your Rights</h3>
              <p className="text-muted-foreground mb-2">
                You have the right to:
              </p>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                <li>Access your personal data</li>
                <li>Correct inaccurate data</li>
                <li>Delete your data</li>
                <li>Export your data</li>
              </ul>
            </section>

            <section>
              <h3 className="font-semibold text-base mb-2">7. Cookies and Tracking</h3>
              <p className="text-muted-foreground">
                We use minimal cookies and tracking technologies necessary for the functionality of the service, including session management and user preferences.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-base mb-2">8. Third-Party Services</h3>
              <p className="text-muted-foreground">
                Our service is built on the Internet Computer blockchain. Please refer to the Internet Computer's privacy policy for information about how they handle data.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-base mb-2">9. Changes to This Policy</h3>
              <p className="text-muted-foreground">
                We may update this privacy policy from time to time. We will notify you of any changes by posting the new privacy policy on this page and updating the "Last updated" date.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-base mb-2">10. Contact Us</h3>
              <p className="text-muted-foreground">
                If you have any questions about this privacy policy or our data practices, please contact us through our support channels.
              </p>
            </section>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
