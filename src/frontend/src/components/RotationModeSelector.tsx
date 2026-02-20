import { Shuffle, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import type { RotationMode } from '../backend';

interface RotationModeSelectorProps {
  currentMode: RotationMode;
  onModeChange: (mode: RotationMode) => void;
  isLoading: boolean;
}

export default function RotationModeSelector({
  currentMode,
  onModeChange,
  isLoading,
}: RotationModeSelectorProps) {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold mb-2">Rotation Mode</h3>
        <p className="text-sm text-muted-foreground">
          Choose how links are selected when visitors use the /go endpoint
        </p>
      </div>

      <RadioGroup
        value={currentMode}
        onValueChange={(value) => onModeChange(value as RotationMode)}
        disabled={isLoading}
        className="grid gap-4"
      >
        <Card className={currentMode === 'random' ? 'border-primary' : ''}>
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Shuffle className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-base">Random</CardTitle>
                  </div>
                  <CardDescription className="mt-1">
                    Randomly select a link from your collection
                  </CardDescription>
                </div>
              </div>
              <RadioGroupItem value="random" id="random" />
            </div>
          </CardHeader>
          <CardContent>
            <Label htmlFor="random" className="text-sm text-muted-foreground cursor-pointer">
              Each visitor gets redirected to a randomly chosen link. Great for A/B testing
              or distributing traffic evenly.
            </Label>
          </CardContent>
        </Card>

        <Card className={currentMode === 'sequential' ? 'border-primary' : ''}>
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                  <ArrowRight className="h-5 w-5 text-accent-foreground" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-base">Sequential</CardTitle>
                  </div>
                  <CardDescription className="mt-1">
                    Rotate through links in order, one after another
                  </CardDescription>
                </div>
              </div>
              <RadioGroupItem value="sequential" id="sequential" />
            </div>
          </CardHeader>
          <CardContent>
            <Label htmlFor="sequential" className="text-sm text-muted-foreground cursor-pointer">
              Links are served in order from first to last, then cycles back to the beginning.
              Perfect for round-robin distribution.
            </Label>
          </CardContent>
        </Card>
      </RadioGroup>
    </div>
  );
}
