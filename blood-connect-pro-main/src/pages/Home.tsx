import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import StatsCard from "@/components/StatsCard";
import { useNavigate } from "react-router-dom";
import { Heart, Users, Droplet, Award, ArrowRight, Clock, Shield, MapPin } from "lucide-react";

const Home = () => {
  const navigate = useNavigate();

  const stats = [
    {
      title: "Active Donors",
      value: "500+",
      description: "Registered blood donors",
      icon: Users,
      trend: { value: 10, isPositive: true },
    },
    {
      title: "Lives Saved",
      value: "1000+",
      description: "Through blood donations",
      icon: Heart,
      trend: { value: 8, isPositive: true },
    },
    {
      title: "Blood Requests",
      value: "250+",
      description: "Active requests this month",
      icon: Droplet,
      trend: { value: 5, isPositive: false },
    },
    {
      title: "Partner Hospitals",
      value: "15+",
      description: "Across the country",
      icon: Award,
      trend: { value: 10, isPositive: true },
    },
  ];

  const features = [
    {
      icon: Clock,
      title: "Quick Response",
      description: "Find donors within minutes during emergencies",
    },
    {
      icon: Shield,
      title: "Verified Donors",
      description: "All donors are verified for safety and reliability",
    },
    {
      icon: MapPin,
      title: "Location Based",
      description: "Connect with nearby donors for faster assistance",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
<section className="relative overflow-hidden min-h-screen flex items-center justify-center px-4">
  {/* Background Video */}
  <video
    autoPlay
    loop
    muted
    playsInline
    className="absolute inset-0 w-full h-full object-cover"
  >
    <source src="/blood.mp4" type="video/mp4" />
    Your browser does not support the video tag.
  </video>

  {/* Overlay (optional for readability) */}
  <div className="absolute inset-0 bg-black/30"></div>

  {/* Content */}
  <div className="relative container mx-auto">
    <div className="max-w-3xl mx-auto text-center text-white">
      <h1 className="text-5xl md:text-6xl font-bold mb-6">
        Save Lives with Every Drop
      </h1>
      <p className="text-xl mb-8">
        Connect blood donors with those in need. Your donation can save up to 3 lives.
        Join our community of heroes today.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button 
          size="xl" 
          variant="donate"
          onClick={() => navigate("/register")}
        >
          Become a Donor
          <Heart className="ml-2 h-5 w-5" />
        </Button>
        <Button 
          size="xl" 
          variant="emergency"
          className="animate-blink-bg text-white"
          onClick={() => navigate("/request-blood")}
        >
          Request Blood Now
          <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </div>
  </div>
</section>



      {/* Stats Section */}
      <section className="py-16 px-4 bg-background">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Our Impact</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <StatsCard key={index} {...stat} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="text-center hover:shadow-large transition-all duration-300">
              <CardContent className="pt-6">
                <div className="h-16 w-16 mx-auto mb-4 rounded-full bg-gradient-primary flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">1</span>
                </div>
                <h3 className="font-semibold mb-2">Register</h3>
                <p className="text-sm text-muted-foreground">
                  Sign up as a donor or requester with your basic information
                </p>
              </CardContent>
            </Card>
            <Card className="text-center hover:shadow-large transition-all duration-300">
              <CardContent className="pt-6">
                <div className="h-16 w-16 mx-auto mb-4 rounded-full bg-gradient-secondary flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">2</span>
                </div>
                <h3 className="font-semibold mb-2">Connect</h3>
                <p className="text-sm text-muted-foreground">
                  Find matching donors or respond to blood requests nearby
                </p>
              </CardContent>
            </Card>
            <Card className="text-center hover:shadow-large transition-all duration-300">
              <CardContent className="pt-6">
                <div className="h-16 w-16 mx-auto mb-4 rounded-full bg-gradient-emergency flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">3</span>
                </div>
                <h3 className="font-semibold mb-2">Save Lives</h3>
                <p className="text-sm text-muted-foreground">
                  Donate blood and make a life-saving difference
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 bg-background">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose LifeFlow</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {features.map((feature, index) => (
              <div key={index} className="flex flex-col items-center text-center">
                <div className="h-14 w-14 rounded-full bg-gradient-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-primary">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Every Second Counts
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Someone needs blood every 2 seconds. Your donation can be the difference between life and death.
          </p>
          <Button 
            size="xl" 
            variant="hero"
            className="bg-white text-primary hover:bg-white/90"
            onClick={() => navigate("/register")}
          >
            Start Saving Lives Today
            <Heart className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;