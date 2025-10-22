import { Card, CardContent, CardFooter } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { MapPin, Phone, Calendar, Droplet, User } from "lucide-react";
import { toast } from "./ui/use-toast";

interface DonorCardProps {
  donor: {
    id: string;
    name: string;
    bloodGroup: string;
    city: string;
    age: number;
    lastDonation?: string;
    phone: string;
    isAvailable: boolean;
  };
}

const DonorCard = ({ donor }: DonorCardProps) => {
  const handleContact = () => {
    toast({
      title: "Contact Request Sent",
      description: `We've notified ${donor.name} about your request.`,
    });
  };

  return (
    <Card className="hover:shadow-large transition-all duration-300 hover:scale-105 border-border/50">
      <CardContent className="pt-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center space-x-3">
            <div className="h-12 w-12 rounded-full bg-gradient-primary flex items-center justify-center">
              <User className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">{donor.name}</h3>
              <p className="text-muted-foreground text-sm">{donor.age} years old</p>
            </div>
          </div>
          <Badge 
            variant={donor.isAvailable ? "default" : "secondary"}
            className={donor.isAvailable ? "bg-status-success text-white" : ""}
          >
            {donor.isAvailable ? "Available" : "Not Available"}
          </Badge>
        </div>

        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-sm">
            <Droplet className="h-4 w-4 text-primary" />
            <span className="font-semibold">Blood Group:</span>
            <Badge variant="outline" className="text-primary border-primary">
              {donor.bloodGroup}
            </Badge>
          </div>
          
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{donor.city}</span>
          </div>
          
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Phone className="h-4 w-4" />
            <span>{donor.phone}</span>
          </div>
          
          {donor.lastDonation && (
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>Last donation: {donor.lastDonation}</span>
            </div>
          )}
        </div>
      </CardContent>
      
      <CardFooter className="pt-0">
        <Button 
          onClick={handleContact}
          className="w-full"
          variant={donor.isAvailable ? "default" : "secondary"}
          disabled={!donor.isAvailable}
        >
          {donor.isAvailable ? "Contact Donor" : "Currently Unavailable"}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default DonorCard;