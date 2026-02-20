import { useState, useEffect } from 'react';
import { Plus, Shuffle, ArrowRight, ExternalLink, Copy, Check, Link2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { toast } from 'sonner';
import { useGetLinks, useGetRotationMode, useSetRotationMode, useLogin } from '../hooks/useQueries';
import { RotationMode } from '../backend';
import LinkTable from './LinkTable';
import AddLinkDialog from './AddLinkDialog';
import RotationModeSelector from './RotationModeSelector';

export default function LinkManager() {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  
  const loginMutation = useLogin();
  const { data: links = [], isLoading: linksLoading, error: linksError } = useGetLinks();
  const { data: rotationMode = 'random' as RotationMode } = useGetRotationMode();
  const setRotationModeMutation = useSetRotationMode();

  // Initialize user state on mount
  useEffect(() => {
    loginMutation.mutate();
  }, []);

  const handleModeChange = (mode: RotationMode) => {
    setRotationModeMutation.mutate(mode, {
      onSuccess: () => {
        toast.success(`Rotation mode changed to ${mode}`);
      },
      onError: () => {
        toast.error('Failed to change rotation mode');
      },
    });
  };

  const copyRedirectUrl = () => {
    const url = `${window.location.origin}/go`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    toast.success('Redirect URL copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  const totalVisits = links.reduce((sum, link) => sum + Number(link.visits), 0);

  // Show loading state while initializing user
  if (loginMutation.isPending) {
    return (
      <div className="container flex min-h-[calc(100vh-8rem)] items-center justify-center">
        <div className="text-center">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto mb-4" />
          <p className="text-sm text-muted-foreground">Initializing your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Links</CardTitle>
              <Badge variant="secondary" className="h-6 px-2">
                {links.length}/20
              </Badge>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{links.length}</div>
              <p className="text-xs text-muted-foreground">
                {20 - links.length} slots remaining
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Visits</CardTitle>
              <ExternalLink className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalVisits}</div>
              <p className="text-xs text-muted-foreground">
                Across all links
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Rotation Mode</CardTitle>
              {rotationMode === 'random' ? (
                <Shuffle className="h-4 w-4 text-muted-foreground" />
              ) : (
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
              )}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold capitalize">{rotationMode}</div>
              <p className="text-xs text-muted-foreground">
                Current mode
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Redirect URL Card */}
        <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ExternalLink className="h-5 w-5" />
              Redirect Endpoint
            </CardTitle>
            <CardDescription>
              Use this URL to redirect visitors to your rotated links
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <code className="flex-1 rounded-md bg-muted px-4 py-3 text-sm font-mono">
                {window.location.origin}/go
              </code>
              <Button
                variant="outline"
                size="icon"
                onClick={copyRedirectUrl}
                className="shrink-0"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-green-500" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
            <Alert className="mt-4 border-amber-500/20 bg-amber-500/5">
              <AlertDescription className="text-sm">
                <strong>Note:</strong> The /go endpoint is not yet implemented in the backend. 
                This URL will be functional once the redirect logic is added to the Motoko backend.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>

        {/* Main Content */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Link Management</CardTitle>
                <CardDescription>
                  Add, edit, and manage your links with rotation settings
                </CardDescription>
              </div>
              <Button
                onClick={() => setIsAddDialogOpen(true)}
                disabled={links.length >= 20}
                className="gap-2"
              >
                <Plus className="h-4 w-4" />
                Add Link
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="links" className="space-y-4">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="links">Links ({links.length})</TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
              </TabsList>

              <TabsContent value="links" className="space-y-4">
                {linksLoading ? (
                  <div className="flex items-center justify-center py-12">
                    <div className="text-center">
                      <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto mb-4" />
                      <p className="text-sm text-muted-foreground">Loading links...</p>
                    </div>
                  </div>
                ) : links.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="rounded-full bg-muted p-4 mb-4">
                      <Link2 className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">No links yet</h3>
                    <p className="text-sm text-muted-foreground mb-4 max-w-sm">
                      Get started by adding your first link. You can add up to 20 links.
                    </p>
                    <Button onClick={() => setIsAddDialogOpen(true)} className="gap-2">
                      <Plus className="h-4 w-4" />
                      Add Your First Link
                    </Button>
                  </div>
                ) : (
                  <LinkTable links={links} />
                )}
              </TabsContent>

              <TabsContent value="settings" className="space-y-4">
                <RotationModeSelector
                  currentMode={rotationMode}
                  onModeChange={handleModeChange}
                  isLoading={setRotationModeMutation.isPending}
                />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      <AddLinkDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
      />
    </div>
  );
}
