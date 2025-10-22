import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import BloodGroupSelector from "@/components/BloodGroupSelector";
import { toast } from "@/components/ui/use-toast";
import { AlertCircle, MapPin, Phone, User, Calendar, Hospital } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

const RequestBlood = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    patientName: "",
    bloodGroup: "",
    units: "",
    hospital: "",
    city: "",
    urgency: "moderate",
    contactName: "",
    contactPhone: "",
    requiredBy: "",
    reason: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Request Submitted Successfully",
        description: "We'll notify matching donors immediately. You'll receive updates via SMS.",
      });
      setIsSubmitting(false);
      navigate("/dashboard");
    }, 2000);
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-emergency bg-clip-text text-transparent">
            Blood Request Form
          </h1>
          <p className="text-muted-foreground">
            Fill in the details below to request blood. We'll connect you with donors immediately.
          </p>
        </div>

        <Alert className="mb-6 border-accent bg-accent/10">
          <AlertCircle className="h-4 w-4 text-accent" />
          <AlertDescription>
            For immediate emergency needs, please call our 24/7 hotline: <strong>1-800-BLOOD-NOW</strong>
          </AlertDescription>
        </Alert>

        <Card className="shadow-large">
          <CardHeader>
            <CardTitle>Patient Information</CardTitle>
            <CardDescription>Please provide accurate information for quick processing</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Patient Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="patientName">Patient Name *</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="patientName"
                      placeholder="Full name"
                      value={formData.patientName}
                      onChange={(e) => handleChange("patientName", e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bloodGroup">Blood Group Required *</Label>
                  <BloodGroupSelector
                    value={formData.bloodGroup}
                    onChange={(value) => handleChange("bloodGroup", value)}
                  />
                </div>
              </div>

              {/* Units and Hospital */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="units">Units Required *</Label>
                  <Input
                    id="units"
                    type="number"
                    placeholder="Number of units"
                    value={formData.units}
                    onChange={(e) => handleChange("units", e.target.value)}
                    min="1"
                    max="10"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="requiredBy">Required By *</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="requiredBy"
                      type="datetime-local"
                      value={formData.requiredBy}
                      onChange={(e) => handleChange("requiredBy", e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Hospital and Location */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="hospital">Hospital Name *</Label>
                  <div className="relative">
                    <Hospital className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="hospital"
                      placeholder="Hospital or medical center"
                      value={formData.hospital}
                      onChange={(e) => handleChange("hospital", e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="city">City *</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="city"
                      placeholder="City name"
                      value={formData.city}
                      onChange={(e) => handleChange("city", e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Urgency Level */}
              <div className="space-y-2">
                <Label>Urgency Level *</Label>
                <RadioGroup
                  value={formData.urgency}
                  onValueChange={(value) => handleChange("urgency", value)}
                  className="flex flex-col sm:flex-row gap-4"
                >
                  <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-muted/50">
                    <RadioGroupItem value="low" id="low" />
                    <Label htmlFor="low" className="cursor-pointer font-normal">
                      Low - Within a week
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-muted/50">
                    <RadioGroupItem value="moderate" id="moderate" />
                    <Label htmlFor="moderate" className="cursor-pointer font-normal">
                      Moderate - Within 48 hours
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 p-3 border-accent bg-accent/5 rounded-lg hover:bg-accent/10">
                    <RadioGroupItem value="critical" id="critical" />
                    <Label htmlFor="critical" className="cursor-pointer font-normal text-accent">
                      Critical - Immediate
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              {/* Contact Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="contactName">Contact Person Name *</Label>
                  <Input
                    id="contactName"
                    placeholder="Your name"
                    value={formData.contactName}
                    onChange={(e) => handleChange("contactName", e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contactPhone">Contact Phone *</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="contactPhone"
                      type="tel"
                      placeholder="+1 (555) 123-4567"
                      value={formData.contactPhone}
                      onChange={(e) => handleChange("contactPhone", e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Reason */}
              <div className="space-y-2">
                <Label htmlFor="reason">Reason for Request</Label>
                <Textarea
                  id="reason"
                  placeholder="Please provide details about the medical condition or surgery..."
                  value={formData.reason}
                  onChange={(e) => handleChange("reason", e.target.value)}
                  rows={4}
                />
              </div>

              {/* Submit Button */}
              <div className="flex gap-4">
                <Button
                  type="submit"
                  variant={formData.urgency === "critical" ? "emergency" : "default"}
                  className="flex-1"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting Request..." : "Submit Blood Request"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate("/")}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default RequestBlood;