import { Calendar, Clock, MessageSquare, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export default function BookingForm() {
  return (
    <div className="space-y-6">
      <Card className="p-6 border-card-border">
        <h3 className="text-xl font-bold mb-6">Booking Details</h3>
        
        <div className="space-y-6">
          <div>
            <Label className="mb-3 flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Preferred Date
            </Label>
            <Input 
              type="date" 
              className="bg-background"
              data-testid="input-booking-date"
            />
          </div>

          <div>
            <Label className="mb-3 flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Preferred Time
            </Label>
            <Select>
              <SelectTrigger className="bg-background" data-testid="select-booking-time">
                <SelectValue placeholder="Select time slot" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="9-11">9:00 AM - 11:00 AM</SelectItem>
                <SelectItem value="11-1">11:00 AM - 1:00 PM</SelectItem>
                <SelectItem value="2-4">2:00 PM - 4:00 PM</SelectItem>
                <SelectItem value="4-6">4:00 PM - 6:00 PM</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="mb-3 flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              Service Description
            </Label>
            <Textarea
              placeholder="Describe your requirements in detail..."
              className="bg-background min-h-24"
              data-testid="textarea-booking-description"
            />
          </div>
        </div>
      </Card>

      <Card className="p-6 border-card-border">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <CreditCard className="w-5 h-5" />
          Payment Method
        </h3>
        
        <RadioGroup defaultValue="cash" className="space-y-3">
          <div className="flex items-center space-x-3 p-4 rounded-lg border border-border hover-elevate">
            <RadioGroupItem value="card" id="card" data-testid="radio-payment-card" />
            <Label htmlFor="card" className="flex-1 cursor-pointer">
              <div className="font-medium">Card Payment</div>
              <div className="text-sm text-muted-foreground">Pay securely with card</div>
            </Label>
          </div>
          
          <div className="flex items-center space-x-3 p-4 rounded-lg border border-border hover-elevate">
            <RadioGroupItem value="upi" id="upi" data-testid="radio-payment-upi" />
            <Label htmlFor="upi" className="flex-1 cursor-pointer">
              <div className="font-medium">UPI</div>
              <div className="text-sm text-muted-foreground">Pay via UPI apps</div>
            </Label>
          </div>
          
          <div className="flex items-center space-x-3 p-4 rounded-lg border border-border hover-elevate">
            <RadioGroupItem value="cash" id="cash" data-testid="radio-payment-cash" />
            <Label htmlFor="cash" className="flex-1 cursor-pointer">
              <div className="font-medium">Cash on Service</div>
              <div className="text-sm text-muted-foreground">Pay after service completion</div>
            </Label>
          </div>
        </RadioGroup>
      </Card>

      <div className="flex gap-4">
        <Button variant="outline" className="flex-1" data-testid="button-booking-cancel">
          Cancel
        </Button>
        <Button className="flex-1" data-testid="button-booking-confirm">
          Confirm Booking
        </Button>
      </div>
    </div>
  );
}
