import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Tractor, LogOut, Plus, Phone, MapPin } from "lucide-react";
import { toast } from "sonner";
import { getCurrentUser, clearCurrentUser, getTractorsByOwner, getBookingsByOwner, addTractor, updateBooking, type Tractor as TractorType, type Booking } from "@/lib/storage";

const OwnerDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(getCurrentUser());
  const [tractors, setTractors] = useState<TractorType[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [tractorForm, setTractorForm] = useState({
    type: "",
    model: "",
    registrationNumber: "",
    implements: "",
    pricePerHour: "",
    pricePerAcre: "",
    village: "",
    area: "",
    availability: "",
  });

  useEffect(() => {
    if (!user || user.role !== 'owner') {
      navigate('/login');
      return;
    }
    loadData();
  }, [user, navigate]);

  const loadData = () => {
    if (user) {
      setTractors(getTractorsByOwner(user.id));
      setBookings(getBookingsByOwner(user.id));
    }
  };

  const handleLogout = () => {
    clearCurrentUser();
    toast.success("Logged out successfully");
    navigate('/');
  };

  const handleAddTractor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    if (!tractorForm.type || !tractorForm.model || !tractorForm.village) {
      toast.error("Please fill in all required fields");
      return;
    }

    const tractor = {
      ownerId: user.id,
      ownerName: user.name,
      ownerPhone: user.phone,
      type: tractorForm.type,
      model: tractorForm.model,
      registrationNumber: tractorForm.registrationNumber,
      implements: tractorForm.implements.split(',').map(i => i.trim()).filter(Boolean),
      pricePerHour: parseFloat(tractorForm.pricePerHour) || 0,
      pricePerAcre: parseFloat(tractorForm.pricePerAcre) || 0,
      village: tractorForm.village,
      area: tractorForm.area.split(',').map(a => a.trim()).filter(Boolean),
      availability: tractorForm.availability,
      status: 'pending' as const,
    };

    addTractor(tractor);
    toast.success("Tractor added! Waiting for admin approval.");
    setShowAddForm(false);
    setTractorForm({
      type: "", model: "", registrationNumber: "", implements: "",
      pricePerHour: "", pricePerAcre: "", village: "", area: "", availability: ""
    });
    loadData();
  };

  const handleBookingAction = (bookingId: string, action: 'accepted' | 'rejected') => {
    updateBooking(bookingId, { status: action });
    toast.success(`Booking ${action}`);
    loadData();
  };

  const getStatusColor = (status: string) => {
    const colors = {
      pending: "bg-yellow-500",
      approved: "bg-green-500",
      rejected: "bg-red-500",
      accepted: "bg-green-500",
      completed: "bg-blue-500",
      cancelled: "bg-gray-500",
    };
    return colors[status as keyof typeof colors] || "bg-gray-500";
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Tractor className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-bold">TractorHub - Owner</h1>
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
        <Tabs defaultValue="tractors" className="space-y-6">
          <TabsList>
            <TabsTrigger value="tractors">My Tractors</TabsTrigger>
            <TabsTrigger value="bookings">Booking Requests</TabsTrigger>
          </TabsList>

          <TabsContent value="tractors" className="space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>My Tractors</CardTitle>
                  <CardDescription>Manage your registered tractors</CardDescription>
                </div>
                <Button onClick={() => setShowAddForm(!showAddForm)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Tractor
                </Button>
              </CardHeader>
              <CardContent>
                {showAddForm && (
                  <form onSubmit={handleAddTractor} className="space-y-4 mb-6 p-4 border rounded-lg bg-muted/30">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label>Tractor Type *</Label>
                        <Input
                          placeholder="e.g., Rotavator, Trailer"
                          value={tractorForm.type}
                          onChange={(e) => setTractorForm({ ...tractorForm, type: e.target.value })}
                          required
                        />
                      </div>
                      <div>
                        <Label>Model *</Label>
                        <Input
                          placeholder="e.g., Mahindra 575 DI"
                          value={tractorForm.model}
                          onChange={(e) => setTractorForm({ ...tractorForm, model: e.target.value })}
                          required
                        />
                      </div>
                      <div>
                        <Label>Registration Number</Label>
                        <Input
                          placeholder="e.g., TS09-AB-1234"
                          value={tractorForm.registrationNumber}
                          onChange={(e) => setTractorForm({ ...tractorForm, registrationNumber: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label>Village *</Label>
                        <Input
                          placeholder="Your village"
                          value={tractorForm.village}
                          onChange={(e) => setTractorForm({ ...tractorForm, village: e.target.value })}
                          required
                        />
                      </div>
                      <div>
                        <Label>Price per Hour (₹)</Label>
                        <Input
                          type="number"
                          placeholder="800"
                          value={tractorForm.pricePerHour}
                          onChange={(e) => setTractorForm({ ...tractorForm, pricePerHour: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label>Price per Acre (₹)</Label>
                        <Input
                          type="number"
                          placeholder="1200"
                          value={tractorForm.pricePerAcre}
                          onChange={(e) => setTractorForm({ ...tractorForm, pricePerAcre: e.target.value })}
                        />
                      </div>
                    </div>
                    <div>
                      <Label>Implements (comma-separated)</Label>
                      <Input
                        placeholder="e.g., Rotavator, Plough, Leveler"
                        value={tractorForm.implements}
                        onChange={(e) => setTractorForm({ ...tractorForm, implements: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label>Service Area (comma-separated villages)</Label>
                      <Input
                        placeholder="e.g., Patancheru, Kondapur, Medchal"
                        value={tractorForm.area}
                        onChange={(e) => setTractorForm({ ...tractorForm, area: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label>Availability</Label>
                      <Input
                        placeholder="e.g., 6 AM - 7 PM"
                        value={tractorForm.availability}
                        onChange={(e) => setTractorForm({ ...tractorForm, availability: e.target.value })}
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button type="submit">Add Tractor</Button>
                      <Button type="button" variant="outline" onClick={() => setShowAddForm(false)}>Cancel</Button>
                    </div>
                  </form>
                )}

                <div className="space-y-4">
                  {tractors.length === 0 ? (
                    <p className="text-center text-muted-foreground py-8">No tractors registered yet</p>
                  ) : (
                    tractors.map((tractor) => (
                      <Card key={tractor.id} className="shadow-card">
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <h3 className="font-semibold text-lg">{tractor.type}</h3>
                              <p className="text-sm text-muted-foreground">{tractor.model}</p>
                            </div>
                            <Badge className={getStatusColor(tractor.status)}>
                              {tractor.status}
                            </Badge>
                          </div>
                          <div className="space-y-1 text-sm">
                            <p><MapPin className="inline h-3 w-3 mr-1" />{tractor.village}</p>
                            <p>₹{tractor.pricePerHour}/hr • ₹{tractor.pricePerAcre}/acre</p>
                            <p className="text-muted-foreground">{tractor.availability}</p>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="bookings">
            <Card>
              <CardHeader>
                <CardTitle>Booking Requests</CardTitle>
                <CardDescription>Manage incoming booking requests</CardDescription>
              </CardHeader>
              <CardContent>
                {bookings.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">No booking requests yet</p>
                ) : (
                  <div className="space-y-4">
                    {bookings.slice().reverse().map((booking) => (
                      <Card key={booking.id} className="shadow-card">
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <h3 className="font-semibold">{booking.tractorType}</h3>
                              <p className="text-sm text-muted-foreground">by {booking.farmerName}</p>
                            </div>
                            <Badge className={getStatusColor(booking.status)}>
                              {booking.status}
                            </Badge>
                          </div>
                          <div className="space-y-1 text-sm mb-3">
                            <p><strong>Date:</strong> {booking.date}</p>
                            <p><strong>Time:</strong> {booking.timeSlot}</p>
                            <p><strong>Location:</strong> {booking.location}</p>
                            <p><Phone className="inline h-3 w-3 mr-1" />{booking.farmerPhone}</p>
                            <p className="text-primary font-semibold">Total: ₹{booking.totalPrice}</p>
                          </div>
                          {booking.status === 'pending' && (
                            <div className="flex gap-2 pt-2 border-t">
                              <Button size="sm" onClick={() => handleBookingAction(booking.id, 'accepted')}>
                                Accept
                              </Button>
                              <Button size="sm" variant="destructive" onClick={() => handleBookingAction(booking.id, 'rejected')}>
                                Reject
                              </Button>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default OwnerDashboard;
