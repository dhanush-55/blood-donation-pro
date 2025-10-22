import { Heart, MapPin, Phone, Mail, Facebook, Twitter, Instagram } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Heart className="h-6 w-6 text-primary" />
              <span className="text-lg font-bold">LifeFlow</span>
            </div>
            <p className="text-muted-foreground text-sm">
              Connecting blood donors with those in need. Every drop counts in saving lives.
            </p>
           <div className="flex space-x-4 mt-4">
  

  <a 
    href="https://x.com/Bloodcamp16" 
    target="_blank" 
    rel="noopener noreferrer"
  >
    <Twitter className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
  </a>

  <a 
    href="https://www.instagram.com/cctbloodbank?igsh=MWs3NnhuYnhqamRpMQ==" 
    target="_blank" 
    rel="noopener noreferrer"
  >
    <Instagram className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
  </a>
</div>

          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/find-donors" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  Find Donors
                </Link>
              </li>
              <li>
                <Link to="/register" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  Become a Donor
                </Link>
              </li>
              <li>
                <Link to="/request-blood" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  Request Blood
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/blood-facts" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  Blood Facts
                </Link>
              </li>
              <li>
                <Link to="/eligibility" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  Eligibility Criteria
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>123 Medical Center, Healthcare City</span>
              </li>
              <li className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>support@lifeflow.org</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>© 2025 LifeFlow. All rights reserved. Saving lives, one donation at a time.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;