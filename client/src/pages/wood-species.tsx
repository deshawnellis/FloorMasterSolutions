import { useState } from "react";
import { useLocation, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { 
  ArrowLeft, 
  Search, 
  Leaf, 
  TreeDeciduous, 
  TreePine, 
  Sparkles,
  Layers,
  ChevronRight,
  Info,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { 
  woodSpecies,
  woodSpeciesLabels,
  woodSpeciesDescriptions,
  woodSpeciesCategories,
  type WoodSpecies,
} from "@shared/schema";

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

const categoryIcons: Record<string, typeof TreeDeciduous> = {
  Hardwood: TreeDeciduous,
  Softwood: TreePine,
  Exotic: Sparkles,
  Sustainable: Leaf,
  Patterned: Layers,
};

const categoryColors: Record<string, string> = {
  Hardwood: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  Softwood: "bg-green-500/10 text-green-600 dark:text-green-400",
  Exotic: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
  Sustainable: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  Patterned: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
};

export default function WoodSpeciesPage() {
  const [, navigate] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = Array.from(new Set(Object.values(woodSpeciesCategories)));

  const filteredSpecies = woodSpecies.filter((species) => {
    const matchesSearch = 
      woodSpeciesLabels[species].toLowerCase().includes(searchQuery.toLowerCase()) ||
      woodSpeciesDescriptions[species].toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = 
      !selectedCategory || woodSpeciesCategories[species] === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center gap-4 px-4">
          <Button variant="ghost" size="icon" onClick={() => navigate("/")}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-lg font-semibold">Wood Species Guide</h1>
            <p className="text-xs text-muted-foreground">16 types to explore</p>
          </div>
        </div>
      </header>

      <main className="container px-4 py-6">
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search wood species..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
            data-testid="input-search-wood"
          />
        </div>

        <ScrollArea className="mb-6">
          <div className="flex gap-2 pb-2">
            <Button
              variant={selectedCategory === null ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(null)}
              data-testid="filter-all"
            >
              All
            </Button>
            {categories.map((category) => {
              const Icon = categoryIcons[category] || TreeDeciduous;
              return (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  className="gap-1.5 whitespace-nowrap"
                  onClick={() => setSelectedCategory(category)}
                  data-testid={`filter-${category.toLowerCase()}`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {category}
                </Button>
              );
            })}
          </div>
        </ScrollArea>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredSpecies.map((species) => {
            const category = woodSpeciesCategories[species];
            const Icon = categoryIcons[category] || TreeDeciduous;
            
            return (
              <Dialog key={species}>
                <Card 
                  className="overflow-hidden hover-elevate cursor-pointer group"
                  data-testid={`card-species-${species}`}
                >
                  <DialogTrigger asChild>
                    <div>
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <img
                          src={woodSpeciesImages[species]}
                          alt={woodSpeciesLabels[species]}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute top-2 left-2">
                          <Badge 
                            variant="secondary" 
                            className={cn("gap-1", categoryColors[category])}
                          >
                            <Icon className="h-3 w-3" />
                            {category}
                          </Badge>
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-semibold text-base mb-1">
                          {woodSpeciesLabels[species]}
                        </h3>
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {woodSpeciesDescriptions[species].split('.')[0]}.
                        </p>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="mt-2 gap-1 p-0 h-auto text-primary"
                        >
                          <Info className="h-3.5 w-3.5" />
                          Learn More
                        </Button>
                      </CardContent>
                    </div>
                  </DialogTrigger>
                </Card>

                <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <div className="flex items-center gap-2">
                      <DialogTitle className="text-xl">
                        {woodSpeciesLabels[species]}
                      </DialogTitle>
                      <Badge 
                        variant="secondary" 
                        className={cn("gap-1", categoryColors[category])}
                      >
                        <Icon className="h-3 w-3" />
                        {category}
                      </Badge>
                    </div>
                  </DialogHeader>
                  
                  <div className="w-full aspect-video rounded-lg overflow-hidden mb-4">
                    <img
                      src={woodSpeciesImages[species]}
                      alt={woodSpeciesLabels[species]}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="prose prose-sm dark:prose-invert">
                    <p>{woodSpeciesDescriptions[species]}</p>
                  </div>

                  <div className="flex justify-end gap-2 mt-4">
                    <Button 
                      onClick={() => navigate("/")}
                      className="gap-1"
                    >
                      Choose This Wood
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            );
          })}
        </div>

        {filteredSpecies.length === 0 && (
          <div className="text-center py-12">
            <TreeDeciduous className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">No wood species found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filter criteria.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
