import { useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  ArrowLeft, 
  Layers, 
  FileText, 
  LogOut, 
  Menu,
  Star,
  MapPin,
  Phone,
  Mail,
  CheckCircle,
  Clock,
  DollarSign,
  Users,
  Send,
} from "lucide-react";
import { useAppStore } from "@/lib/project-store";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import type { FlooringType } from "@shared/schema";

interface Contractor {
  id: string;
  name: string;
  company: string;
  specialty: FlooringType[];
  rating: number;
  reviews: number;
  location: string;
  phone: string;
  email: string;
  yearsExperience: number;
  priceRange: string;
  availability: string;
  verified: boolean;
}

const mockContractors: Contractor[] = [
  {
    id: "1",
    name: "Mike Johnson",
    company: "Premium Floor Masters",
    specialty: ["wood", "tile"],
    rating: 4.9,
    reviews: 127,
    location: "Los Angeles, CA",
    phone: "(555) 123-4567",
    email: "mike@premiumfloors.com",
    yearsExperience: 15,
    priceRange: "$$$",
    availability: "Available next week",
    verified: true,
  },
  {
    id: "2",
    name: "Sarah Williams",
    company: "Flooring Experts Inc.",
    specialty: ["wood", "carpet", "tile"],
    rating: 4.8,
    reviews: 89,
    location: "Los Angeles, CA",
    phone: "(555) 234-5678",
    email: "sarah@flooringexperts.com",
    yearsExperience: 12,
    priceRange: "$$",
    availability: "Available in 2 weeks",
    verified: true,
  },
  {
    id: "3",
    name: "David Chen",
    company: "Chen's Carpet & Tile",
    specialty: ["carpet", "tile"],
    rating: 4.7,
    reviews: 64,
    location: "Los Angeles, CA",
    phone: "(555) 345-6789",
    email: "david@chenflooring.com",
    yearsExperience: 8,
    priceRange: "$$",
    availability: "Available now",
    verified: false,
  },
  {
    id: "4",
    name: "Maria Garcia",
    company: "Garcia Hardwood Specialists",
    specialty: ["wood"],
    rating: 5.0,
    reviews: 45,
    location: "Los Angeles, CA",
    phone: "(555) 456-7890",
    email: "maria@garciahardwood.com",
    yearsExperience: 20,
    priceRange: "$$$",
    availability: "Available in 3 weeks",
    verified: true,
  },
];

export default function Contractors() {
  const [, navigate] = useLocation();
  const { user } = useAuth();
  const { toast } = useToast();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedContractor, setSelectedContractor] = useState<Contractor | null>(null);
  const [contactMessage, setContactMessage] = useState("");
  const { selectedType, selectedTexture, projects } = useAppStore();

  const handleBack = () => {
    navigate("/visualizer");
  };

  const handleContactContractor = (contractor: Contractor) => {
    setSelectedContractor(contractor);
  };

  const handleSendMessage = () => {
    if (!selectedContractor || !contactMessage.trim()) return;
    
    toast({
      title: "Message Sent",
      description: `Your message has been sent to ${selectedContractor.name}. They will contact you soon!`,
    });
    
    setSelectedContractor(null);
    setContactMessage("");
  };

  const firstName = user?.firstName || "Guest";

  const filteredContractors = selectedType 
    ? mockContractors.filter(c => c.specialty.includes(selectedType))
    : mockContractors;

  const SidebarContent = () => (
    <>
      <div className="p-4 border-b">
        <div className="flex items-center gap-2">
          <Layers className="w-6 h-6 text-primary" />
          <span className="font-bold text-lg">FloorVision</span>
        </div>
      </div>
      
      <div className="p-4 flex-1">
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Drafts
        </h3>
        <ScrollArea className="h-48">
          {projects.length > 0 ? (
            <div className="space-y-2">
              {projects.map(project => (
                <button
                  key={project.id}
                  className="w-full text-left p-2 rounded-lg hover-elevate text-sm"
                >
                  <FileText className="w-4 h-4 inline mr-2" />
                  {project.name}
                </button>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No drafts yet</p>
          )}
        </ScrollArea>
      </div>

      <div className="mt-auto p-4 border-t">
        <a href="/api/logout">
          <Button variant="ghost" className="w-full justify-start gap-2">
            <LogOut className="w-4 h-4" />
            Sign Out
          </Button>
        </a>
      </div>
    </>
  );

  return (
    <div className="flex h-screen bg-background">
      {/* Desktop Left Sidebar */}
      <div className="hidden md:flex w-64 border-r bg-card flex-col">
        <SidebarContent />
      </div>

      {/* Mobile Sidebar Sheet */}
      <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
        <SheetContent side="left" className="w-64 p-0 flex flex-col">
          <SidebarContent />
        </SheetContent>
      </Sheet>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="border-b p-3 md:p-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="icon" 
              className="md:hidden"
              onClick={() => setSidebarOpen(true)}
              data-testid="button-sidebar-toggle"
            >
              <Menu className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="sm" onClick={handleBack} className="gap-1" data-testid="button-back">
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back</span>
            </Button>
            <h1 className="text-lg md:text-2xl font-bold hidden sm:block">FIND CONTRACTORS</h1>
          </div>
          <div className="flex items-center gap-2">
            <Avatar className="h-8 w-8">
              <AvatarImage src={user?.profileImageUrl || undefined} />
              <AvatarFallback>{firstName[0]}</AvatarFallback>
            </Avatar>
          </div>
        </div>

        {/* Content */}
        <ScrollArea className="flex-1 p-4 md:p-6">
          <div className="max-w-3xl mx-auto space-y-4 md:space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold">FIND A CONTRACTOR</h2>
              <p className="text-sm text-muted-foreground">
                Connect with verified flooring professionals in your area
              </p>
              {selectedType && (
                <Badge variant="secondary" className="capitalize">
                  Showing {selectedType} specialists
                </Badge>
              )}
            </div>

            {/* Contact Modal */}
            {selectedContractor && (
              <Card className="border-primary">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base md:text-lg flex items-center justify-between gap-2">
                    <span>Contact {selectedContractor.name}</span>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => setSelectedContractor(null)}
                    >
                      Cancel
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-sm">Your Message</Label>
                    <Textarea
                      placeholder={`Hi ${selectedContractor.name}, I'm interested in ${selectedType || "flooring"} installation...`}
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      className="mt-1"
                      rows={4}
                    />
                  </div>
                  {selectedTexture && (
                    <p className="text-xs text-muted-foreground">
                      Your flooring selection ({selectedTexture.name}) will be shared with the contractor.
                    </p>
                  )}
                  <Button onClick={handleSendMessage} className="w-full gap-2">
                    <Send className="w-4 h-4" />
                    Send Message
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Contractor List */}
            <div className="space-y-4">
              {filteredContractors.map((contractor) => (
                <Card key={contractor.id} className="hover-elevate">
                  <CardContent className="p-4">
                    <div className="flex flex-col sm:flex-row gap-4">
                      {/* Avatar & Basic Info */}
                      <div className="flex items-start gap-3 flex-1">
                        <Avatar className="h-12 w-12 shrink-0">
                          <AvatarFallback className="text-lg">
                            {contractor.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="font-semibold">{contractor.name}</h3>
                            {contractor.verified && (
                              <Badge variant="secondary" className="gap-1 text-xs">
                                <CheckCircle className="w-3 h-3" />
                                Verified
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">{contractor.company}</p>
                          
                          {/* Rating */}
                          <div className="flex items-center gap-2 mt-1">
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              <span className="text-sm font-medium">{contractor.rating}</span>
                            </div>
                            <span className="text-xs text-muted-foreground">
                              ({contractor.reviews} reviews)
                            </span>
                          </div>

                          {/* Specialties */}
                          <div className="flex flex-wrap gap-1 mt-2">
                            {contractor.specialty.map(spec => (
                              <Badge key={spec} variant="outline" className="text-xs capitalize">
                                {spec}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Details & Action */}
                      <div className="flex flex-col gap-2 sm:items-end sm:text-right">
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <MapPin className="w-3 h-3" />
                          {contractor.location}
                        </div>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Users className="w-3 h-3" />
                          {contractor.yearsExperience} years exp.
                        </div>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <DollarSign className="w-3 h-3" />
                          {contractor.priceRange}
                        </div>
                        <div className="flex items-center gap-1 text-sm">
                          <Clock className="w-3 h-3 text-primary" />
                          <span className="text-primary">{contractor.availability}</span>
                        </div>
                        <Button 
                          size="sm" 
                          className="mt-2"
                          onClick={() => handleContactContractor(contractor)}
                          data-testid={`button-contact-${contractor.id}`}
                        >
                          <Mail className="w-4 h-4 mr-1" />
                          Contact
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredContractors.length === 0 && (
              <Card>
                <CardContent className="p-8 text-center">
                  <Users className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="font-semibold mb-2">No Contractors Found</h3>
                  <p className="text-sm text-muted-foreground">
                    We couldn't find contractors specializing in {selectedType} in your area. 
                    Try expanding your search or check back later.
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Info Card */}
            <Card className="bg-muted/50">
              <CardContent className="p-4 text-sm">
                <h4 className="font-semibold mb-2">How it works:</h4>
                <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
                  <li>Browse verified contractors in your area</li>
                  <li>Contact them with your flooring selection</li>
                  <li>Get free quotes and schedule consultations</li>
                  <li>Choose the best contractor for your project</li>
                </ol>
              </CardContent>
            </Card>
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
