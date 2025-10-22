import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import BloodGroupSelector from "@/components/BloodGroupSelector";
import DonorCard from "@/components/DonorCard";
import { Search, Filter, MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const FindDonors = () => {
  const [bloodGroup, setBloodGroup] = useState("");
  const [city, setCity] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  // Mock data for demonstration
  const mockDonors = [
    {
      id: "1",
      name: "John Anderson",
      bloodGroup: "O+",
      city: "New York",
      age: 28,
      lastDonation: "2 months ago",
      phone: "+1 (555) 123-4567",
      isAvailable: true,
    },
    {
      id: "2",
      name: "Sarah Williams",
      bloodGroup: "A+",
      city: "Los Angeles",
      age: 32,
      lastDonation: "1 month ago",
      phone: "+1 (555) 234-5678",
      isAvailable: true,
    },
    {
      id: "3",
      name: "Michael Chen",
      bloodGroup: "B+",
      city: "Chicago",
      age: 25,
      lastDonation: "3 weeks ago",
      phone: "+1 (555) 345-6789",
      isAvailable: false,
    },
    {
      id: "4",
      name: "Emily Davis",
      bloodGroup: "AB-",
      city: "Houston",
      age: 29,
      lastDonation: "4 months ago",
      phone: "+1 (555) 456-7890",
      isAvailable: true,
    },
    {
      id: "5",
      name: "Robert Johnson",
      bloodGroup: "O-",
      city: "Phoenix",
      age: 35,
      lastDonation: "2 weeks ago",
      phone: "+1 (555) 567-8901",
      isAvailable: true,
    },
    {
      id: "6",
      name: "Lisa Martinez",
      bloodGroup: "A-",
      city: "Philadelphia",
      age: 27,
      lastDonation: "5 months ago",
      phone: "+1 (555) 678-9012",
      isAvailable: true,
    },
  ];

  const handleSearch = () => {
    setIsSearching(true);
    // Simulate search delay
    setTimeout(() => {
      const filtered = mockDonors.filter((donor) => {
        const matchBlood = !bloodGroup || donor.bloodGroup === bloodGroup;
        const matchCity = !city || donor.city.toLowerCase().includes(city.toLowerCase());
        return matchBlood && matchCity;
      });
      setSearchResults(filtered);
      setIsSearching(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-2 text-center bg-gradient-primary bg-clip-text text-transparent">
            Find Blood Donors
          </h1>
          <p className="text-center text-muted-foreground mb-8">
            Search for available blood donors in your area
          </p>

          {/* Search Card */}
          <Card className="mb-8 shadow-medium">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="h-5 w-5 text-primary" />
                Search Filters
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Blood Group</label>
                  <BloodGroupSelector
                    value={bloodGroup}
                    onChange={setBloodGroup}
                    placeholder="Any blood group"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">City</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Enter city name"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="flex items-end">
                  <Button
                    onClick={handleSearch}
                    className="w-full"
                    variant="default"
                    disabled={isSearching}
                  >
                    {isSearching ? (
                      <span className="flex items-center">
                        Searching...
                      </span>
                    ) : (
                      <>
                        <Search className="mr-2 h-4 w-4" />
                        Search Donors
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Results Section */}
          {searchResults.length > 0 ? (
            <>
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-2xl font-semibold">
                  Found {searchResults.length} Donor{searchResults.length !== 1 ? "s" : ""}
                </h2>
                <Button variant="outline" size="sm">
                  <Filter className="mr-2 h-4 w-4" />
                  Advanced Filters
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {searchResults.map((donor) => (
                  <DonorCard key={donor.id} donor={donor} />
                ))}
              </div>
            </>
          ) : (
            <Card className="text-center py-12">
              <CardContent>
                <Search className="h-16 w-16 mx-auto text-muted-foreground/50 mb-4" />
                <h3 className="text-xl font-semibold mb-2">
                  {isSearching ? "Searching for donors..." : "Start Your Search"}
                </h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                  {isSearching
                    ? "Please wait while we find matching donors in your area."
                    : "Use the filters above to search for blood donors by blood group and location."}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default FindDonors;