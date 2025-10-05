import { SlidersHorizontal, MapPin, DollarSign, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface SearchFiltersProps {
  onClose?: () => void;
}

export default function SearchFilters({ onClose }: SearchFiltersProps) {
  return (
    <Card className="p-6 border-card-border">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-5 h-5" />
          <h3 className="font-semibold text-lg">Filters</h3>
        </div>
        {onClose && (
          <Button variant="ghost" size="sm" onClick={onClose}>
            Close
          </Button>
        )}
      </div>

      <div className="space-y-6">
        <div>
          <Label className="mb-3 flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            Location
          </Label>
          <Input 
            placeholder="Enter city or area" 
            className="bg-background"
            data-testid="input-filter-location"
          />
        </div>

        <div>
          <Label className="mb-3">Category</Label>
          <Select>
            <SelectTrigger className="bg-background" data-testid="select-filter-category">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="electrician">Electrician</SelectItem>
              <SelectItem value="plumber">Plumber</SelectItem>
              <SelectItem value="event-planner">Event Planner</SelectItem>
              <SelectItem value="form-assistance">Form Assistance</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label className="mb-3 flex items-center gap-2">
            <DollarSign className="w-4 h-4" />
            Price Range (₹/hour)
          </Label>
          <div className="space-y-4">
            <Slider 
              defaultValue={[0, 2000]} 
              max={5000} 
              step={100}
              className="mb-2"
            />
            <div className="flex gap-4">
              <Input 
                placeholder="Min" 
                type="number"
                className="bg-background"
                data-testid="input-filter-price-min"
              />
              <Input 
                placeholder="Max" 
                type="number"
                className="bg-background"
                data-testid="input-filter-price-max"
              />
            </div>
          </div>
        </div>

        <div>
          <Label className="mb-3 flex items-center gap-2">
            <Star className="w-4 h-4" />
            Minimum Rating
          </Label>
          <Select>
            <SelectTrigger className="bg-background" data-testid="select-filter-rating">
              <SelectValue placeholder="Any rating" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="4.5">4.5+ stars</SelectItem>
              <SelectItem value="4.0">4.0+ stars</SelectItem>
              <SelectItem value="3.5">3.5+ stars</SelectItem>
              <SelectItem value="3.0">3.0+ stars</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label className="mb-3">Availability</Label>
          <Select>
            <SelectTrigger className="bg-background" data-testid="select-filter-availability">
              <SelectValue placeholder="Any time" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="available">Available Now</SelectItem>
              <SelectItem value="today">Available Today</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex gap-3 pt-4">
          <Button variant="outline" className="flex-1" data-testid="button-filter-reset">
            Reset
          </Button>
          <Button className="flex-1" data-testid="button-filter-apply">
            Apply Filters
          </Button>
        </div>
      </div>
    </Card>
  );
}
