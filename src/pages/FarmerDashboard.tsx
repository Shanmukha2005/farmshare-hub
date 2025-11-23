import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tractor, LogOut, Search, Calendar, MapPin, Phone, Star } from "lucide-react";
import { toast } from "sonner";
import { getCurrentUser, clearCurrentUser, getApprovedTractors, getBookingsByFarmer, addBooking, type Tractor as TractorType, type Booking } from "@/lib/storage";

const FarmerDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(getCurrentUser());
  const [tractors, setTractors] = useState<TractorType[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTractor, setSelectedTractor] = useState<TractorType | null>(null);
  const [bookingForm, setBookingForm] = useState({
    date: "",
    timeSlot: "",
    hours: "",
    acres: "",
    location: "",
  });

  useEffect(() => {
    if (!user || user.role !== 'farmer') {
      navigate('/login');
      return;
    }
    loadData();
  }, [user, navigate]);

  const loadData = () => {
    setTractors(getApprovedTractors());
    if (user) {
      setBookings(getBookingsByFarmer(user.id));
    }
  };

  const handleLogout = () => {
    clearCurrentUser();
    toast.success("Logged out successfully");
    navigate('/');
  };

  const filteredTractors = tractors.filter(
    (t) =>
      t.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.village.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.model.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleBookTractor = () => {
    if (!selectedTractor || !user) return;

    if (!bookingForm.date || !bookingForm.timeSlot || !bookingForm.location) {
      toast.error("Please fill in all required fields");
      return;
    }

    const hours = parseFloat(bookingForm.hours) || 0;
    const acres = parseFloat(bookingForm.acres) || 0;
    
    if (hours === 0 && acres === 0) {
      toast.error("Please enter either hours or acres");
      return;
    }

    const totalPrice = hours > 0 
      ? hours * selectedTractor.pricePerHour
      : acres * selectedTractor.pricePerAcre;

    const booking = {
      farmerId: user.id,
      farmerName: user.name,
      farmerPhone: user.phone,
      tractorId: selectedTractor.id,
      tractorType: selectedTractor.type,
      ownerId: selectedTractor.ownerId,
      date: bookingForm.date,
      timeSlot: bookingForm.timeSlot,
      hours,
      acres: acres || undefined,
      location: bookingForm.location,
      totalPrice,
      status: 'pending' as const,
    };

    addBooking(booking);
    toast.success("Booking request sent! Waiting for owner approval.");
    setSelectedTractor(null);
    setBookingForm({ date: "", timeSlot: "", hours: "", acres: "", location: "" });
    loadData();
  };

  const getStatusColor = (status: string) => {
    const colors = {
      pending: "bg-yellow-500",
      accepted: "bg-green-500",
      rejected: "bg-red-500",
      completed: "bg-blue-500",
      cancelled: "bg-gray-500",
    };
    return colors[status as keyof typeof colors] || "bg-gray-500";
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Tractor className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-bold">TractorHub - Farmer</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">Welcome, {user.name}</span>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left: Tractor Listing */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Available Tractors</CardTitle>
                <CardDescription>Browse and book tractors in your area</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by type, village, or model..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  {filteredTractors.length === 0 ? (
                    <p className="text-center text-muted-foreground py-8">No tractors found</p>
                  ) : (
                    filteredTractors.map((tractor) => (
                      <Card key={tractor.id} className="shadow-card hover:shadow-hover transition-all">
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <h3 className="font-semibold text-lg">{tractor.type}</h3>
                              <p className="text-sm text-muted-foreground">{tractor.model}</p>
                            </div>
                            {tractor.rating && (
                              <div className="flex items-center gap-1">
                                <Star className="h-4 w-4 fill-accent text-accent" />
                                <span className="text-sm font-medium">{tractor.rating}</span>
                              </div>
                            )}
                          </div>
                          
                          <div className="space-y-2 mb-3">
                            <div className="flex items-center gap-2 text-sm">
                              <MapPin className="h-4 w-4 text-muted-foreground" />
                              <span>{tractor.village}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                              <Phone className="h-4 w-4 text-muted-foreground" />
                              <span>{tractor.ownerPhone}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                              <Calendar className="h-4 w-4 text-muted-foreground" />
                              <span>{tractor.availability}</span>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-1 mb-3">
                            {tractor.implements.map((impl) => (
                              <Badge key={impl} variant="secondary" className="text-xs">
                                {impl}
                              </Badge>
                            ))}
                          </div>

                          <div className="flex items-center justify-between pt-3 border-t">
                            <div className="text-sm">
                              <span className="font-semibold text-primary">₹{tractor.pricePerHour}/hr</span>
                              <span className="text-muted-foreground"> or </span>
                              <span className="font-semibold text-primary">₹{tractor.pricePerAcre}/acre</span>
                            </div>
                            <Button size="sm" onClick={() => setSelectedTractor(tractor)}>
                              Book Now
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right: Booking Form / My Bookings */}
          <div className="space-y-6">
            {selectedTractor ? (
              <Card>
                <CardHeader>
                  <CardTitle>Book {selectedTractor.type}</CardTitle>
                  <CardDescription>Fill in the details below</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Date</label>
                    <Input
                      type="date"
                      value={bookingForm.date}
                      onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Time Slot</label>
                    <Input
                      placeholder="e.g., 6 AM - 10 AM"
                      value={bookingForm.timeSlot}
                      onChange={(e) => setBookingForm({ ...bookingForm, timeSlot: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Hours (optional if using acres)</label>
                    <Input
                      type="number"
                      step="0.5"
                      placeholder="Number of hours"
                      value={bookingForm.hours}
                      onChange={(e) => setBookingForm({ ...bookingForm, hours: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Acres (optional if using hours)</label>
                    <Input
                      type="number"
                      step="0.5"
                      placeholder="Number of acres"
                      value={bookingForm.acres}
                      onChange={(e) => setBookingForm({ ...bookingForm, acres: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Field Location</label>
                    <Input
                      placeholder="Your field location"
                      value={bookingForm.location}
                      onChange={(e) => setBookingForm({ ...bookingForm, location: e.target.value })}
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={handleBookTractor} className="flex-1">Submit Booking</Button>
                    <Button variant="outline" onClick={() => setSelectedTractor(null)}>Cancel</Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardHeader>
                  <CardTitle>My Bookings</CardTitle>
                  <CardDescription>Track your booking requests</CardDescription>
                </CardHeader>
                <CardContent>
                  {bookings.length === 0 ? (
                    <p className="text-center text-muted-foreground py-4">No bookings yet</p>
                  ) : (
                    <div className="space-y-3">
                      {bookings.slice().reverse().map((booking) => (
                        <div key={booking.id} className="p-3 border rounded-lg">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <p className="font-medium">{booking.tractorType}</p>
                              <p className="text-sm text-muted-foreground">{booking.date}</p>
                            </div>
                            <Badge className={getStatusColor(booking.status)}>
                              {booking.status}
                            </Badge>
                          </div>
                          <p className="text-sm">Location: {booking.location}</p>
                          <p className="text-sm font-semibold text-primary mt-1">₹{booking.totalPrice}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FarmerDashboard;
