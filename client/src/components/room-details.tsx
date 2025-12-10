import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Square, 
  DollarSign, 
  StickyNote, 
  Save,
  Calculator
} from "lucide-react";
import type { Room } from "@shared/schema";

interface RoomDetailsProps {
  room: Room;
  onUpdate: (updates: Partial<Room>) => void;
}

export function RoomDetails({ room, onUpdate }: RoomDetailsProps) {
  const [squareFeet, setSquareFeet] = useState(room.squareFeet?.toString() || "");
  const [pricePerSqFt, setPricePerSqFt] = useState(room.pricePerSqFt?.toString() || "");
  const [notes, setNotes] = useState(room.notes || "");
  const [hasChanges, setHasChanges] = useState(false);

  const totalCost = squareFeet && pricePerSqFt 
    ? (parseFloat(squareFeet) * parseFloat(pricePerSqFt)).toFixed(2)
    : null;

  const handleSave = () => {
    onUpdate({
      squareFeet: squareFeet ? parseFloat(squareFeet) : undefined,
      pricePerSqFt: pricePerSqFt ? parseFloat(pricePerSqFt) : undefined,
      notes: notes || undefined,
    });
    setHasChanges(false);
  };

  const handleChange = (setter: (v: string) => void) => (value: string) => {
    setter(value);
    setHasChanges(true);
  };

  return (
    <Card>
      <CardHeader className="pb-4">
        <CardTitle className="text-lg flex items-center gap-2">
          <Calculator className="w-5 h-5" />
          Room Details: {room.name}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Square Footage */}
        <div className="space-y-2">
          <Label htmlFor="sqft" className="flex items-center gap-2">
            <Square className="w-4 h-4" />
            Square Footage
          </Label>
          <Input
            id="sqft"
            type="number"
            placeholder="Enter square feet"
            value={squareFeet}
            onChange={(e) => handleChange(setSquareFeet)(e.target.value)}
            data-testid="input-square-feet"
          />
        </div>

        {/* Price per sq ft */}
        <div className="space-y-2">
          <Label htmlFor="price" className="flex items-center gap-2">
            <DollarSign className="w-4 h-4" />
            Price per Sq Ft
          </Label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
            <Input
              id="price"
              type="number"
              step="0.01"
              placeholder="0.00"
              value={pricePerSqFt}
              onChange={(e) => handleChange(setPricePerSqFt)(e.target.value)}
              className="pl-7"
              data-testid="input-price-per-sqft"
            />
          </div>
        </div>

        {/* Estimated Total */}
        {totalCost && (
          <div className="p-4 bg-accent rounded-lg">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Estimated Total</span>
              <span className="text-lg font-semibold">${totalCost}</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {squareFeet} sq ft × ${pricePerSqFt}/sq ft
            </p>
          </div>
        )}

        {/* Notes */}
        <div className="space-y-2">
          <Label htmlFor="notes" className="flex items-center gap-2">
            <StickyNote className="w-4 h-4" />
            Notes
          </Label>
          <Textarea
            id="notes"
            placeholder="Add notes about this room..."
            value={notes}
            onChange={(e) => handleChange(setNotes)(e.target.value)}
            className="min-h-24 resize-none"
            data-testid="textarea-room-notes"
          />
        </div>

        {/* Save Button */}
        <Button
          onClick={handleSave}
          disabled={!hasChanges}
          className="w-full gap-2"
          data-testid="button-save-room-details"
        >
          <Save className="w-4 h-4" />
          Save Details
        </Button>
      </CardContent>
    </Card>
  );
}
