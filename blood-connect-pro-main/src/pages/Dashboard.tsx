import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import StatsCard from "@/components/StatsCard";
import { 
  Heart, 
  Droplet, 
  Calendar, 
  MapPin, 
  Bell, 
  Settings, 
  User, 
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle
} from "lucide-react";
import { toast } from "@/components/ui/use-toast";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");

  // Mock user data
  const user = {
    name: "Rahul Sharma",
    email: "rahulsharma@gmail.com",
    bloodGroup: "O+",
    totalDonations: 12,
    lastDonation: "2025-01-15",
    nextEligible: "2025-04-05",
    city: "Mumbai",
    phone: "+91 98765 43210",
  };

  const stats = [
    {
      title: "Total Donations",
      value: "12",
      description: "Lives saved: ~20",
      icon: Heart,
    },
    {
      title: "Blood Group",
      value: user.bloodGroup,
      description: "Universal donor",
      icon: Droplet,
    },
    {
      title: "Next Eligible",
      value: "20 days",
      description: "Nov 15, 2025",
      icon: Calendar,
    },
    {
      title: "Requests Helped",
      value: "6",
      description: "Emergency responses",
      icon: CheckCircle,
    },
  ];

  const recentRequests = [
    {
      id: "1",
      hospital: "City Medical Center",
      bloodGroup: "O+",
      units: 2,
      urgency: "critical",
      date: "25 Feb 2025",
      status: "responded",
      location: "2 km away",
    },
    {
      id: "2",
      hospital: "St. Mary's Hospital",
      bloodGroup: "A+",
      units: 1,
      urgency: "moderate",
      date: "10 May 2025",
      status: "pending",
      location: "5 km away",
    },
    {
      id: "3",
      hospital: "Emergency Medical Center",
      bloodGroup: "O+",
      units: 3,
      urgency: "low",
      date: "15 Mar 2025",
      status: "completed",
      location: "3 km away",
    },
  ];

  const donationHistory = [
    { date: "2024-01-15", location: "Red Cross Center", units: 1, status: "completed" },
    { date: "2023-10-20", location: "City Hospital", units: 1, status: "completed" },
    { date: "2023-07-12", location: "Community Center", units: 1, status: "completed" },
    { date: "2023-04-05", location: "Blood Bank", units: 1, status: "completed" },
  ];

  const handleRespondToRequest = (requestId: string) => {
    toast({
      title: "Response Sent",
      description: "The hospital has been notified of your availability.",
    });
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "critical":
        return "bg-status-critical text-white";
      case "moderate":
        return "bg-status-warning text-white";
      case "low":
        return "bg-status-info text-white";
      default:
        return "";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4 text-status-success" />;
      case "responded":
        return <Clock className="h-4 w-4 text-status-info" />;
      case "pending":
        return <AlertCircle className="h-4 w-4 text-status-warning" />;
      default:
        return <XCircle className="h-4 w-4 text-muted-foreground" />;
    }
  };

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="container mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Welcome back, {user.name}!</h1>
          <p className="text-muted-foreground">
            Thank you for being a lifesaver. Your contributions have saved approximately {user.totalDonations * 3} lives.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <StatsCard key={index} {...stat} />
          ))}
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="requests">Requests</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Profile Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Donor Profile
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Email</span>
                    <span>{user.email}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Phone</span>
                    <span>{user.phone}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Blood Group</span>
                    <Badge variant="outline" className="text-primary border-primary">
                      {user.bloodGroup}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Location</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {user.city}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Last Donation</span>
                    <span>{new Date(user.lastDonation).toLocaleDateString()}</span>
                  </div>
                  <Button variant="outline" className="w-full">
                    <Settings className="mr-2 h-4 w-4" />
                    Edit Profile
                  </Button>
                </CardContent>
              </Card>

              {/* Next Donation Card */}
              <Card className="border-primary/20 bg-primary/5">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Next Donation
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center py-6">
                    <p className="text-4xl font-bold text-primary mb-2">45</p>
                    <p className="text-muted-foreground">Days until eligible</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Eligible Date</span>
                      <span className="font-medium">{user.nextEligible}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Donation Gap</span>
                      <span className="font-medium">3 months minimum</span>
                    </div>
                  </div>
                  <Button variant="donate" className="w-full">
                    <Bell className="mr-2 h-4 w-4" />
                    Set Reminder
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Requests Tab */}
         <TabsContent value="requests" className="space-y-6">
  <Card>
    <CardHeader>
      <CardTitle>Blood Requests Near You</CardTitle>
    </CardHeader>
    <CardContent>
      <div className="space-y-4">
        {recentRequests.map((request) => {
          const requestDate = new Date(request.date);
          const formattedDate = new Date(
            new Date().getFullYear(), // always current year
            requestDate.getMonth(),  // keep month
            requestDate.getDate()    // keep day
          ).toLocaleDateString("en-IN", {
            year: "numeric",
            month: "short",
            day: "numeric",
          });

          return (
            <div
              key={request.id}
              className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
            >
              <div className="flex items-start gap-4">
                {getStatusIcon(request.status)}
                <div className="space-y-1">
                  <p className="font-medium">{request.hospital}</p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    <span>{request.location}</span>
                    <span>•</span>
                    <span>{formattedDate}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      {request.bloodGroup}
                    </Badge>
                    <Badge className={getUrgencyColor(request.urgency)}>
                      {request.urgency}
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      {request.units} units needed
                    </span>
                  </div>
                </div>
              </div>
              <Button
                variant={request.status === "pending" ? "default" : "outline"}
                size="sm"
                onClick={() => handleRespondToRequest(request.id)}
                disabled={request.status !== "pending"}
              >
                {request.status === "pending" ? "Respond" : request.status}
              </Button>
            </div>
          );
        })}
      </div>
    </CardContent>
  </Card>
</TabsContent>


          {/* History Tab */}
          <TabsContent value="history" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Donation History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {donationHistory.map((donation, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-full bg-gradient-primary flex items-center justify-center">
                          <Heart className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <p className="font-medium">{donation.location}</p>
                          <p className="text-sm text-muted-foreground">
  {new Date(
    new Date().getFullYear(), // current year
    Math.floor(Math.random() * 8), // random month (0–11)
    Math.floor(Math.random() * 25) + 1 // random day (1–28 to avoid invalid dates)
  ).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })}
</p>

                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-status-success border-status-success">
                          {donation.status}
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          {donation.units} unit{donation.units > 1 ? "s" : ""}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Dashboard;