import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tractor, Users, Calendar, Shield } from "lucide-react";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Tractor className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold text-foreground">TractorHub</h1>
          </div>
          <nav className="flex items-center gap-4">
            <Link to="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link to="/register">
              <Button>Get Started</Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-5xl font-bold text-foreground mb-6 leading-tight">
            Connect Farmers with Tractor Owners
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            A digital platform bridging rural farmers and tractor owners. 
            Book tractors easily, manage availability, and grow together.
          </p>
          <div className="flex gap-4 justify-center">
            <Link to="/register?role=farmer">
              <Button size="lg" className="text-lg px-8">
                I'm a Farmer
              </Button>
            </Link>
            <Link to="/register?role=owner">
              <Button size="lg" variant="secondary" className="text-lg px-8">
                I Own a Tractor
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold text-center mb-12 text-foreground">
          Why Choose TractorHub?
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="p-6 shadow-card hover:shadow-hover transition-all">
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Tractor className="h-6 w-6 text-primary" />
            </div>
            <h4 className="text-xl font-semibold mb-2 text-foreground">Easy Booking</h4>
            <p className="text-muted-foreground">
              Find and book tractors in your area with just a few clicks. View availability in real-time.
            </p>
          </Card>

          <Card className="p-6 shadow-card hover:shadow-hover transition-all">
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <h4 className="text-xl font-semibold mb-2 text-foreground">Verified Owners</h4>
            <p className="text-muted-foreground">
              All tractor owners are verified by admin. Connect with trusted service providers.
            </p>
          </Card>

          <Card className="p-6 shadow-card hover:shadow-hover transition-all">
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Calendar className="h-6 w-6 text-primary" />
            </div>
            <h4 className="text-xl font-semibold mb-2 text-foreground">Manage Schedule</h4>
            <p className="text-muted-foreground">
              Owners can set availability slots and manage bookings efficiently through the dashboard.
            </p>
          </Card>

          <Card className="p-6 shadow-card hover:shadow-hover transition-all">
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Shield className="h-6 w-6 text-primary" />
            </div>
            <h4 className="text-xl font-semibold mb-2 text-foreground">Transparent Pricing</h4>
            <p className="text-muted-foreground">
              Clear pricing per hour or per acre. No hidden charges. Know exactly what you'll pay.
            </p>
          </Card>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-12 text-foreground">
            How It Works
          </h3>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h4 className="text-xl font-semibold mb-2 text-foreground">Sign Up</h4>
              <p className="text-muted-foreground">
                Register as a farmer or tractor owner. Create your profile in minutes.
              </p>
            </div>

            <div className="text-center">
              <div className="h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h4 className="text-xl font-semibold mb-2 text-foreground">Browse & Book</h4>
              <p className="text-muted-foreground">
                Farmers search for tractors. Owners list their equipment and set availability.
              </p>
            </div>

            <div className="text-center">
              <div className="h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h4 className="text-xl font-semibold mb-2 text-foreground">Get Work Done</h4>
              <p className="text-muted-foreground">
                Owners accept bookings. Work gets done efficiently. Everyone benefits.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; 2024 TractorHub. Empowering Rural Agriculture.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
