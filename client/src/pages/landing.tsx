import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Layers, Grid3X3, Sofa, Camera, Wand2, FileText, ArrowRight, CheckCircle, Sparkles, TreeDeciduous } from "lucide-react";

const features = [
  {
    icon: Camera,
    title: "Upload or Capture",
    description: "Take a photo of your room or upload an existing image",
  },
  {
    icon: Wand2,
    title: "AI Floor Detection",
    description: "Our local AI automatically detects your floor area",
  },
  {
    icon: Layers,
    title: "Preview Flooring",
    description: "See realistic previews of 35+ flooring options",
  },
  {
    icon: FileText,
    title: "Get Proposals",
    description: "Generate professional PDF proposals for clients",
  },
];

const flooringTypes = [
  {
    icon: Layers,
    type: "Hardwood",
    description: "16 Wood Species: Oak, Maple, Walnut & more",
    count: "20+ options",
  },
  {
    icon: Grid3X3,
    type: "Tile",
    description: "7 Tile Types: Ceramic, Porcelain, Stone & more",
    count: "50+ options",
  },
  {
    icon: Sofa,
    type: "Carpet",
    description: "5 Fiber Types: Nylon, Wool, Triexta & more",
    count: "25+ options",
  },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-background" />
        <div className="relative max-w-6xl mx-auto px-4 py-16 sm:py-24">
          <div className="text-center space-y-6">
            <Badge variant="secondary" className="text-sm px-4 py-1">
              <Sparkles className="w-3 h-3 mr-1" />
              100% Local AI - No API Keys Required
            </Badge>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
              Visualize Your <span className="text-primary">Dream Floors</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Upload a photo of any room and instantly preview how different flooring options will look. 
              Perfect for homeowners and contractors alike.
            </p>
            
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <a href="/api/login">
                <Button size="lg" className="gap-2" data-testid="button-get-started">
                  Get Started
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </a>
              <Link href="/wood-species">
                <Button size="lg" variant="outline" className="gap-2" data-testid="button-wood-species-guide">
                  <TreeDeciduous className="w-4 h-4" />
                  Wood Species Guide
                </Button>
              </Link>
              <a href="/api/login">
                <Button size="lg" variant="outline" data-testid="button-login">
                  Log In
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Flooring Types Section */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold">Choose Your Perfect Floor</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Browse our extensive library of flooring options across three categories
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {flooringTypes.map(({ icon: Icon, type, description, count }) => (
            <Card key={type} className="hover-elevate" data-testid={`card-flooring-${type.toLowerCase()}`}>
              <CardContent className="p-6 text-center space-y-4">
                <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">{type}</h3>
                <p className="text-muted-foreground text-sm">{description}</p>
                <Badge variant="secondary">{count}</Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* How It Works Section */}
      <div className="bg-muted/30">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl font-bold">How It Works</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Get a realistic preview of your new floors in just a few simple steps
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map(({ icon: Icon, title, description }, index) => (
              <div key={title} className="text-center space-y-3">
                <div className="mx-auto w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
                  {index + 1}
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Icon className="w-5 h-5 text-primary" />
                  <h3 className="font-semibold">{title}</h3>
                </div>
                <p className="text-muted-foreground text-sm">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Why Choose FloorVision?</h2>
            <div className="space-y-4">
              {[
                "100% privacy - all processing happens locally in your browser",
                "No API keys or subscriptions required",
                "35+ realistic flooring textures across all categories",
                "Professional PDF proposals for contractors",
                "Works on desktop and mobile devices",
                "Before/after comparison slider",
              ].map((benefit) => (
                <div key={benefit} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>
          
          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-muted flex items-center justify-center">
                <div className="text-center space-y-2">
                  <Layers className="w-16 h-16 mx-auto text-primary" />
                  <p className="text-muted-foreground">Preview your floors instantly</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-6">
          <h2 className="text-3xl font-bold">Ready to Transform Your Space?</h2>
          <p className="text-lg opacity-90">
            Join thousands of homeowners and contractors who trust FloorVision
          </p>
          <a href="/api/login">
            <Button size="lg" variant="secondary" className="gap-2" data-testid="button-cta-start">
              Start Visualizing Now
              <ArrowRight className="w-4 h-4" />
            </Button>
          </a>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Layers className="w-6 h-6 text-primary" />
              <span className="font-bold">FloorVision</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Powered by local AI - Your data stays on your device
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
