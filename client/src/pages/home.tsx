import { useState } from "react";
import { useLocation, Link } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { 
  Layers, 
  Grid3X3, 
  Sofa, 
  FileText, 
  ChevronRight,
  HelpCircle,
  LogOut,
  Sparkles,
  Menu,
  CheckCircle,
  Info,
  TreeDeciduous,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { 
  flooringTypeDescriptions, 
  woodSubTypeDescriptions,
  tileSubTypeDescriptions,
  carpetSubTypeDescriptions,
  woodSpecies,
  woodSpeciesLabels,
  woodSpeciesDescriptions,
  woodSpeciesCategories,
  type FlooringType,
  type WoodSubType,
  type TileSubType,
  type CarpetSubType,
  type WoodSpecies,
} from "@shared/schema";
import { woodSubTypeLabels, tileSubTypeLabels, carpetSubTypeLabels } from "@/lib/flooring-textures";
import { useAppStore } from "@/lib/project-store";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import woodFloorImage from "@assets/stock_images/beautiful_hardwood_o_9d785241.jpg";
import tileFloorImage from "@assets/stock_images/elegant_ceramic_tile_3e7a502b.jpg";
import carpetFloorImage from "@assets/stock_images/soft_plush_carpet_fl_368f772d.jpg";
import porcelainTileImage from "@assets/stock_images/polished_porcelain_f_8fd93ce6.jpg";
import ceramicTileImage from "@assets/stock_images/white_ceramic_subway_1c7ad42e.jpg";
import naturalStoneImage from "@assets/stock_images/natural_marble_stone_ff13dd9e.jpg";
import glassTileImage from "@assets/stock_images/blue_glass_mosaic_ti_3e069226.jpg";
import mosaicTileImage from "@assets/stock_images/hexagon_mosaic_tile__4e29dcd0.jpg";
import lvtTileImage from "@assets/stock_images/luxury_vinyl_tile_fl_e1cff279.jpg";
import cementTileImage from "@assets/stock_images/cement_encaustic_til_3178e1e4.jpg";
import nylonCarpetImage from "@assets/stock_images/nylon_carpet_floorin_ab9514fd.jpg";
import polyesterCarpetImage from "@assets/stock_images/soft_polyester_carpe_59db4943.jpg";
import olefinCarpetImage from "@assets/stock_images/olefin_polypropylene_48fcfd8b.jpg";
import woolCarpetImage from "@assets/stock_images/luxury_wool_carpet_n_e14a0b5f.jpg";
import triextaCarpetImage from "@assets/stock_images/triexta_carpet_soft__b79556ff.jpg";
import prefinishedWoodImage from "@assets/stock_images/prefinished_hardwood_b3b925fa.jpg";
import unfinishedWoodImage from "@assets/stock_images/unfinished_raw_hardw_9ea263b4.jpg";
import engineeredWoodImage from "@assets/stock_images/engineered_hardwood__3022b39f.jpg";
import lvpWoodImage from "@assets/stock_images/luxury_vinyl_plank_l_71d7ef0e.jpg";

// Wood species images
import corkImage from "@assets/stock_images/cork_flooring_wood_f_e5c0adc4.jpg";
import hickoryImage from "@assets/stock_images/hickory_hardwood_flo_020cfcb1.jpg";
import mapleImage from "@assets/stock_images/maple_hardwood_floor_42c36933.jpg";
import walnutImage from "@assets/stock_images/walnut_dark_wood_flo_b964b2fb.jpg";
import bambooImage from "@assets/stock_images/bamboo_floor_planks__e6bd3208.jpg";
import cherryImage from "@assets/stock_images/cherry_hardwood_floo_08dc306c.jpg";
import pineImage from "@assets/stock_images/pine_wood_floor_plan_706cabb0.jpg";
import brazilianCherryImage from "@assets/stock_images/brazilian_cherry_jat_8b74a1be.jpg";
import redOakImage from "@assets/stock_images/red_oak_hardwood_flo_baf8d7b8.jpg";
import whiteOakImage from "@assets/stock_images/white_oak_hardwood_f_f6cba470.jpg";
import parquetImage from "@assets/stock_images/parquet_wood_floor_g_ac6d1bf5.jpg";
import mahoganyImage from "@assets/stock_images/mahogany_hardwood_fl_5eb05e12.jpg";
import ashImage from "@assets/stock_images/ash_wood_floor_light_5dc7b3f5.jpg";
import wengeImage from "@assets/stock_images/wenge_dark_exotic_ha_eca07467.jpg";
import bubingaImage from "@assets/stock_images/bubinga_exotic_afric_48b38708.jpg";
import teakImage from "@assets/stock_images/teak_hardwood_floor__9333995d.jpg";

const woodSpeciesImages: Record<WoodSpecies, string> = {
  cork: corkImage,
  hickory: hickoryImage,
  maple: mapleImage,
  walnut: walnutImage,
  bamboo: bambooImage,
  cherry: cherryImage,
  pine: pineImage,
  "brazilian-cherry": brazilianCherryImage,
  "red-oak": redOakImage,
  "white-oak": whiteOakImage,
  parquet: parquetImage,
  mahogany: mahoganyImage,
  ash: ashImage,
  wenge: wengeImage,
  bubinga: bubingaImage,
  teak: teakImage,
};

const speciesCategoryColors: Record<string, string> = {
  Hardwood: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  Softwood: "bg-green-500/10 text-green-600 dark:text-green-400",
  Exotic: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
  Sustainable: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  Patterned: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
};

const woodSubTypeImages: Record<WoodSubType, string> = {
  prefinished: prefinishedWoodImage,
  unfinished: unfinishedWoodImage,
  engineered: engineeredWoodImage,
  lvp: lvpWoodImage,
};

const carpetSubTypeImages: Record<CarpetSubType, string> = {
  nylon: nylonCarpetImage,
  polyester: polyesterCarpetImage,
  olefin: olefinCarpetImage,
  wool: woolCarpetImage,
  triexta: triextaCarpetImage,
};

const tileSubTypeImages: Record<TileSubType, string> = {
  porcelain: porcelainTileImage,
  ceramic: ceramicTileImage,
  "natural-stone": naturalStoneImage,
  glass: glassTileImage,
  mosaic: mosaicTileImage,
  lvt: lvtTileImage,
  cement: cementTileImage,
};

const flooringTypeIcons: Record<FlooringType, typeof Layers> = {
  wood: Layers,
  tile: Grid3X3,
  carpet: Sofa,
};

const flooringImages: Record<FlooringType, string> = {
  wood: woodFloorImage,
  tile: tileFloorImage,
  carpet: carpetFloorImage,
};

const flooringBenefits: Record<FlooringType, string[]> = {
  wood: [
    "Adds natural warmth and elegance to any room",
    "Increases home value and appeals to buyers",
    "Can be refinished multiple times over decades",
    "Hypoallergenic - doesn't trap dust or allergens",
    "Wide variety of species, stains, and finishes",
  ],
  tile: [
    "Extremely durable and water-resistant",
    "Perfect for kitchens, bathrooms, and entryways",
    "Easy to clean and maintain",
    "Available in countless styles, colors, and patterns",
    "Cool underfoot - great for warm climates",
  ],
  carpet: [
    "Soft and comfortable underfoot",
    "Excellent sound absorption and insulation",
    "Adds warmth and coziness to bedrooms",
    "Non-slip surface - safe for families",
    "Available in many textures and colors",
  ],
};

const flooringDetails: Record<FlooringType, { ideal: string; maintenance: string; lifespan: string }> = {
  wood: {
    ideal: "Living rooms, bedrooms, dining rooms, hallways",
    maintenance: "Sweep regularly, damp mop monthly, refinish every 10-15 years",
    lifespan: "50-100+ years with proper care",
  },
  tile: {
    ideal: "Kitchens, bathrooms, laundry rooms, entryways",
    maintenance: "Sweep and mop regularly, seal grout annually",
    lifespan: "50-75+ years",
  },
  carpet: {
    ideal: "Bedrooms, family rooms, basements, home offices",
    maintenance: "Vacuum weekly, professional cleaning yearly",
    lifespan: "10-15 years depending on traffic",
  },
};

export default function Home() {
  const [, navigate] = useLocation();
  const { user } = useAuth();
  const { 
    selectedType, 
    setSelectedType, 
    selectedWoodSubType, 
    setSelectedWoodSubType,
    selectedTileSubType,
    setSelectedTileSubType,
    selectedCarpetSubType,
    setSelectedCarpetSubType,
    projects,
  } = useAppStore();

  const handleSelectType = (type: FlooringType) => {
    setSelectedType(type);
    // All types now have sub-types - don't navigate yet
  };

  const handleSelectWoodSubType = (subType: WoodSubType) => {
    setSelectedWoodSubType(subType);
    navigate("/flow/features");
  };

  const handleSelectTileSubType = (subType: TileSubType) => {
    setSelectedTileSubType(subType);
    navigate("/flow/features");
  };

  const handleSelectCarpetSubType = (subType: CarpetSubType) => {
    setSelectedCarpetSubType(subType);
    navigate("/flow/features");
  };

  const firstName = user?.firstName || "Guest";
  const [sidebarOpen, setSidebarOpen] = useState(false);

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
                  data-testid={`draft-${project.id}`}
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
        <div className="border-b p-3 md:p-4 flex items-center justify-between gap-2 md:gap-4">
          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="icon" 
              className="md:hidden"
              onClick={() => setSidebarOpen(true)}
              data-testid="button-mobile-menu"
            >
              <Menu className="w-5 h-5" />
            </Button>
            <h1 className="text-lg md:text-2xl font-bold">LET'S DESIGN</h1>
          </div>
          <div className="flex items-center gap-2 md:gap-3">
            <span className="text-xs md:text-sm text-muted-foreground hidden sm:block">Hi {firstName},</span>
            <Avatar className="h-8 w-8">
              <AvatarImage src={user?.profileImageUrl || undefined} />
              <AvatarFallback>{firstName[0]}</AvatarFallback>
            </Avatar>
          </div>
        </div>

        {/* Content */}
        <ScrollArea className="flex-1 p-4 md:p-6">
          <div className="max-w-2xl mx-auto space-y-4 md:space-y-6">
            <div className="flex flex-wrap justify-center gap-2 mb-4">
              <Link href="/wood-species">
                <Button variant="outline" size="sm" className="gap-1.5" data-testid="link-wood-species-guide">
                  <TreeDeciduous className="h-4 w-4" />
                  Wood Species Guide
                </Button>
              </Link>
            </div>
            
            <div className="text-center space-y-2">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold">LET'S PICK YOUR FLOORS!</h2>
              <Badge variant="secondary" className="gap-1 text-xs">
                <Sparkles className="w-3 h-3" />
                100% Local AI - No API Keys Required
              </Badge>
            </div>

            {/* Flooring Type Cards */}
            <div className="space-y-4">
              {(["wood", "carpet", "tile"] as FlooringType[]).map((type) => {
                const Icon = flooringTypeIcons[type];
                const isSelected = selectedType === type;
                const bgColors: Record<FlooringType, string> = {
                  wood: "bg-amber-100 dark:bg-amber-900/30",
                  carpet: "bg-purple-100 dark:bg-purple-900/30",
                  tile: "bg-slate-100 dark:bg-slate-800",
                };
                const iconColors: Record<FlooringType, string> = {
                  wood: "text-amber-700 dark:text-amber-400",
                  carpet: "text-purple-700 dark:text-purple-400",
                  tile: "text-slate-700 dark:text-slate-400",
                };
                
                return (
                  <Card 
                    key={type}
                    className={cn(
                      "cursor-pointer transition-all hover-elevate overflow-hidden",
                      isSelected && "ring-2 ring-primary"
                    )}
                    data-testid={`card-type-${type}`}
                  >
                    {/* Image Banner */}
                    <div className="relative h-32 sm:h-40 overflow-hidden">
                      <img 
                        src={flooringImages[type]} 
                        alt={`${type} flooring`}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <div className={cn("p-2 rounded-lg", bgColors[type])}>
                            <Icon className={cn("w-5 h-5", iconColors[type])} />
                          </div>
                          <h3 className="text-white font-bold text-lg sm:text-xl capitalize">{type}</h3>
                        </div>
                        <Dialog>
                          <DialogTrigger asChild onClick={(e) => e.stopPropagation()}>
                            <Button variant="secondary" size="sm" className="gap-1 text-xs">
                              <Info className="w-3 h-3" />
                              Learn More
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-md mx-4 sm:mx-auto">
                            <DialogHeader>
                              <DialogTitle className="flex items-center gap-2 capitalize">
                                <Icon className="w-5 h-5" />
                                {type} Flooring Guide
                              </DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4">
                              <img 
                                src={flooringImages[type]} 
                                alt={`${type} flooring`}
                                className="w-full h-32 object-cover rounded-lg"
                              />
                              <p className="text-sm text-muted-foreground">
                                {flooringTypeDescriptions[type]}
                              </p>
                              <div>
                                <h4 className="font-semibold text-sm mb-2">Benefits:</h4>
                                <ul className="space-y-1">
                                  {flooringBenefits[type].map((benefit, i) => (
                                    <li key={i} className="flex items-start gap-2 text-sm">
                                      <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                                      <span>{benefit}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              <div className="grid grid-cols-1 gap-2 text-sm">
                                <div><strong>Best for:</strong> {flooringDetails[type].ideal}</div>
                                <div><strong>Care:</strong> {flooringDetails[type].maintenance}</div>
                                <div><strong>Lifespan:</strong> {flooringDetails[type].lifespan}</div>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>
                    
                    <CardContent className="p-3 sm:p-4" onClick={() => handleSelectType(type)}>
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {flooringTypeDescriptions[type]}
                        </p>
                        <Button 
                          variant={isSelected ? "default" : "outline"}
                          size="sm"
                          className="w-full sm:w-auto shrink-0"
                          data-testid={`button-select-${type}`}
                        >
                          {isSelected ? "Selected" : "Select"}
                        </Button>
                      </div>
                    </CardContent>

                    {/* Wood Sub-Types */}
                    {type === "wood" && isSelected && (
                      <CardContent className="pt-0 space-y-3 border-t">
                        <div className="pt-3">
                          <p className="text-sm font-medium mb-3">Choose your wood type:</p>
                          <div className="grid gap-3">
                            {(["prefinished", "engineered", "lvp", "unfinished"] as WoodSubType[]).map(subType => (
                              <WoodSubTypeCard
                                key={subType}
                                subType={subType}
                                isSelected={selectedWoodSubType === subType}
                                onSelect={() => handleSelectWoodSubType(subType)}
                              />
                            ))}
                          </div>
                        </div>
                        
                        {/* Wood Species Carousel */}
                        <div className="pt-4 border-t">
                          <div className="flex items-center justify-between mb-3">
                            <p className="text-sm font-medium">Explore 16 Wood Species</p>
                            <Link href="/wood-species">
                              <Button variant="ghost" size="sm" className="text-xs gap-1" data-testid="button-view-all-species">
                                View All
                                <ChevronRight className="w-3 h-3" />
                              </Button>
                            </Link>
                          </div>
                          <div className="relative">
                            <div className="flex gap-3 overflow-x-auto pb-2 -mx-3 px-3 snap-x snap-mandatory scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                              {woodSpecies.map((species) => (
                                <WoodSpeciesCard key={species} species={species} />
                              ))}
                            </div>
                          </div>
                          <p className="text-xs text-muted-foreground mt-2 text-center">
                            Swipe to explore different wood species
                          </p>
                        </div>
                      </CardContent>
                    )}

                    {/* Tile Sub-Types */}
                    {type === "tile" && isSelected && (
                      <CardContent className="pt-0 space-y-3 border-t">
                        <div className="pt-3">
                          <p className="text-sm font-medium mb-3">Choose your tile type:</p>
                          <div className="grid gap-3">
                            {(["porcelain", "ceramic", "natural-stone", "glass", "mosaic", "lvt", "cement"] as TileSubType[]).map(subType => (
                              <TileSubTypeCard
                                key={subType}
                                subType={subType}
                                isSelected={selectedTileSubType === subType}
                                onSelect={() => handleSelectTileSubType(subType)}
                              />
                            ))}
                          </div>
                        </div>
                        
                        <div className="pt-2">
                          <Button variant="ghost" className="gap-2 text-muted-foreground p-0 h-auto text-sm">
                            <HelpCircle className="w-4 h-4" />
                            Still need help?
                          </Button>
                        </div>
                      </CardContent>
                    )}

                    {/* Carpet Sub-Types */}
                    {type === "carpet" && isSelected && (
                      <CardContent className="pt-0 space-y-3 border-t">
                        <div className="pt-3">
                          <p className="text-sm font-medium mb-3">Choose your carpet fiber:</p>
                          <div className="grid gap-3">
                            {(["nylon", "polyester", "olefin", "wool", "triexta"] as CarpetSubType[]).map(subType => (
                              <CarpetSubTypeCard
                                key={subType}
                                subType={subType}
                                isSelected={selectedCarpetSubType === subType}
                                onSelect={() => handleSelectCarpetSubType(subType)}
                              />
                            ))}
                          </div>
                        </div>
                        
                        <div className="pt-2">
                          <Button variant="ghost" className="gap-2 text-muted-foreground p-0 h-auto text-sm">
                            <HelpCircle className="w-4 h-4" />
                            Still need help?
                          </Button>
                        </div>
                      </CardContent>
                    )}
                  </Card>
                );
              })}
            </div>
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}

interface WoodSubTypeCardProps {
  subType: WoodSubType;
  isSelected: boolean;
  onSelect: () => void;
}

function WoodSubTypeCard({ subType, isSelected, onSelect }: WoodSubTypeCardProps) {
  return (
    <Dialog>
      <div
        className={cn(
          "flex flex-col sm:flex-row sm:items-center gap-3 p-3 sm:p-4 rounded-lg border transition-all cursor-pointer",
          "hover-elevate",
          isSelected 
            ? "border-primary bg-primary/5 ring-1 ring-primary" 
            : "border-border bg-card"
        )}
        onClick={(e) => {
          e.stopPropagation();
          onSelect();
        }}
        data-testid={`card-subtype-${subType}`}
      >
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-md overflow-hidden flex-shrink-0">
          <img 
            src={woodSubTypeImages[subType]} 
            alt={`${woodSubTypeLabels[subType]} wood flooring`}
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-sm sm:text-base">{woodSubTypeLabels[subType]} Flooring</h4>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1 line-clamp-2">
            {woodSubTypeDescriptions[subType].split('.')[0]}.
          </p>
        </div>
        
        <div className="flex items-center gap-2 flex-shrink-0" onClick={(e) => e.stopPropagation()}>
          <DialogTrigger asChild>
            <Button variant="ghost" size="sm" className="text-muted-foreground text-xs sm:text-sm">
              Learn More
            </Button>
          </DialogTrigger>
          <Button 
            variant={isSelected ? "default" : "outline"} 
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onSelect();
            }}
          >
            Select
          </Button>
        </div>
      </div>
      
      <DialogContent className="max-w-lg mx-4 sm:mx-auto">
        <DialogHeader>
          <DialogTitle className="text-lg sm:text-xl">{woodSubTypeLabels[subType]} Flooring</DialogTitle>
        </DialogHeader>
        <div className="w-full h-40 rounded-md overflow-hidden mb-4">
          <img 
            src={woodSubTypeImages[subType]} 
            alt={`${woodSubTypeLabels[subType]} wood flooring`}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="prose prose-sm dark:prose-invert text-sm">
          <p>{woodSubTypeDescriptions[subType]}</p>
        </div>
        <div className="flex flex-col sm:flex-row justify-end gap-2 mt-4">
          <Button variant="ghost" className="gap-2 text-sm">
            <HelpCircle className="w-4 h-4" />
            Still need help?
          </Button>
          <Button onClick={onSelect} className="text-sm">
            Select {woodSubTypeLabels[subType]}
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

interface TileSubTypeCardProps {
  subType: TileSubType;
  isSelected: boolean;
  onSelect: () => void;
}

function TileSubTypeCard({ subType, isSelected, onSelect }: TileSubTypeCardProps) {
  return (
    <Dialog>
      <div
        className={cn(
          "flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 sm:p-4 rounded-lg border transition-all cursor-pointer",
          "hover-elevate",
          isSelected 
            ? "border-primary bg-primary/5 ring-1 ring-primary" 
            : "border-border bg-card"
        )}
        onClick={(e) => {
          e.stopPropagation();
          onSelect();
        }}
        data-testid={`card-tile-subtype-${subType}`}
      >
        <div className="flex items-center gap-3 flex-1">
          <img 
            src={tileSubTypeImages[subType]} 
            alt={tileSubTypeLabels[subType]}
            className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg object-cover shrink-0"
          />
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-sm sm:text-base">{tileSubTypeLabels[subType]} Tile</h4>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1 line-clamp-2">
              {tileSubTypeDescriptions[subType].split('.')[0]}.
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
          <DialogTrigger asChild>
            <Button variant="ghost" size="sm" className="text-muted-foreground text-xs sm:text-sm">
              Learn More
            </Button>
          </DialogTrigger>
          <Button 
            variant={isSelected ? "default" : "outline"} 
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onSelect();
            }}
          >
            Select
          </Button>
        </div>
      </div>
      
      <DialogContent className="max-w-lg mx-4 sm:mx-auto">
        <DialogHeader>
          <DialogTitle className="text-lg sm:text-xl">{tileSubTypeLabels[subType]} Tile</DialogTitle>
        </DialogHeader>
        <img 
          src={tileSubTypeImages[subType]} 
          alt={tileSubTypeLabels[subType]}
          className="w-full h-40 object-cover rounded-lg"
        />
        <div className="prose prose-sm dark:prose-invert text-sm">
          <p>{tileSubTypeDescriptions[subType]}</p>
        </div>
        <div className="flex flex-col sm:flex-row justify-end gap-2 mt-4">
          <Button variant="ghost" className="gap-2 text-sm">
            <HelpCircle className="w-4 h-4" />
            Still need help?
          </Button>
          <Button onClick={onSelect} className="text-sm">
            Select {tileSubTypeLabels[subType]}
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

interface CarpetSubTypeCardProps {
  subType: CarpetSubType;
  isSelected: boolean;
  onSelect: () => void;
}

function CarpetSubTypeCard({ subType, isSelected, onSelect }: CarpetSubTypeCardProps) {
  return (
    <Dialog>
      <div
        className={cn(
          "flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 sm:p-4 rounded-lg border transition-all cursor-pointer",
          "hover-elevate",
          isSelected 
            ? "border-primary bg-primary/5 ring-1 ring-primary" 
            : "border-border bg-card"
        )}
        onClick={(e) => {
          e.stopPropagation();
          onSelect();
        }}
        data-testid={`card-carpet-subtype-${subType}`}
      >
        <div className="flex items-center gap-3 flex-1">
          <img 
            src={carpetSubTypeImages[subType]} 
            alt={carpetSubTypeLabels[subType]}
            className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg object-cover shrink-0"
          />
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-sm sm:text-base">{carpetSubTypeLabels[subType]} Carpet</h4>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1 line-clamp-2">
              {carpetSubTypeDescriptions[subType].split('.')[0]}.
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
          <DialogTrigger asChild>
            <Button variant="ghost" size="sm" className="text-muted-foreground text-xs sm:text-sm">
              Learn More
            </Button>
          </DialogTrigger>
          <Button 
            variant={isSelected ? "default" : "outline"} 
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onSelect();
            }}
          >
            Select
          </Button>
        </div>
      </div>
      
      <DialogContent className="max-w-lg mx-4 sm:mx-auto">
        <DialogHeader>
          <DialogTitle className="text-lg sm:text-xl">{carpetSubTypeLabels[subType]} Carpet</DialogTitle>
        </DialogHeader>
        <img 
          src={carpetSubTypeImages[subType]} 
          alt={carpetSubTypeLabels[subType]}
          className="w-full h-40 object-cover rounded-lg"
        />
        <div className="prose prose-sm dark:prose-invert text-sm">
          <p>{carpetSubTypeDescriptions[subType]}</p>
        </div>
        <div className="flex flex-col sm:flex-row justify-end gap-2 mt-4">
          <Button variant="ghost" className="gap-2 text-sm">
            <HelpCircle className="w-4 h-4" />
            Still need help?
          </Button>
          <Button onClick={onSelect} className="text-sm">
            Select {carpetSubTypeLabels[subType]}
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

interface WoodSpeciesCardProps {
  species: WoodSpecies;
}

function WoodSpeciesCard({ species }: WoodSpeciesCardProps) {
  const category = woodSpeciesCategories[species];
  
  return (
    <Dialog>
      <DialogTrigger asChild>
        <div 
          className="flex-shrink-0 w-36 sm:w-44 snap-start cursor-pointer group"
          data-testid={`card-species-${species}`}
        >
          <div className="rounded-lg overflow-hidden border bg-card hover-elevate transition-all">
            <div className="relative h-24 sm:h-28 overflow-hidden">
              <img 
                src={woodSpeciesImages[species]} 
                alt={woodSpeciesLabels[species]}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <Badge 
                className={cn(
                  "absolute top-2 left-2 text-[10px] px-1.5 py-0.5",
                  speciesCategoryColors[category]
                )}
              >
                {category}
              </Badge>
            </div>
            <div className="p-2">
              <h4 className="font-semibold text-xs sm:text-sm truncate">{woodSpeciesLabels[species]}</h4>
              <p className="text-[10px] sm:text-xs text-muted-foreground line-clamp-2 mt-0.5">
                {woodSpeciesDescriptions[species].split('.')[0]}.
              </p>
            </div>
          </div>
        </div>
      </DialogTrigger>
      
      <DialogContent className="max-w-md mx-4 sm:mx-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <TreeDeciduous className="w-5 h-5" />
            {woodSpeciesLabels[species]}
          </DialogTitle>
        </DialogHeader>
        <img 
          src={woodSpeciesImages[species]} 
          alt={woodSpeciesLabels[species]}
          className="w-full h-40 object-cover rounded-lg"
        />
        <Badge className={cn("w-fit", speciesCategoryColors[category])}>
          {category}
        </Badge>
        <div className="prose prose-sm dark:prose-invert text-sm">
          <p>{woodSpeciesDescriptions[species]}</p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
