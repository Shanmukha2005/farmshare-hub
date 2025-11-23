import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Tractor, LogOut, Users, Calendar } from "lucide-react";
import { toast } from "sonner";
import { getCurrentUser, clearCurrentUser, getUsers, getTractors, getBookings, updateTractor, type User, type Tractor as TractorType, type Booking } from "@/lib/storage";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(getCurrentUser());
  const [users, setUsers] = useState<User[]>([]);
  const [tractors, setTractors] = useState<TractorType[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/login');
      return;
    }
    loadData();
  }, [user, navigate]);

  const loadData = () => {
    setUsers(getUsers());
    setTractors(getTractors());
    setBookings(getBookings());
  };

  const handleLogout = () => {
    clearCurrentUser();
    toast.success("Logged out successfully");
    navigate('/');
  };

  const handleTractorApproval = (tractorId: string, status: 'approved' | 'rejected') => {
    updateTractor(tractorId, { status });
    toast.success(`Tractor ${status}`);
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

  const stats = {
    totalUsers: users.length,
    farmers: users.filter(u => u.role === 'farmer').length,
    owners: users.filter(u => u.role === 'owner').length,
    totalTractors: tractors.length,
    approvedTractors: tractors.filter(t => t.status === 'approved').length,
    pendingTractors: tractors.filter(t => t.status === 'pending').length,
    totalBookings: bookings.length,
    pendingBookings: bookings.filter(b => b.status === 'pending').length,
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Tractor className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-bold">TractorHub - Admin Panel</h1>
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
        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Users</p>
                  <p className="text-3xl font-bold">{stats.totalUsers}</p>
                </div>
                <Users className="h-10 w-10 text-primary" />
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Tractors</p>
                  <p className="text-3xl font-bold">{stats.totalTractors}</p>
                </div>
                <Tractor className="h-10 w-10 text-primary" />
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending Approvals</p>
                  <p className="text-3xl font-bold">{stats.pendingTractors}</p>
                </div>
                <Tractor className="h-10 w-10 text-accent" />
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Bookings</p>
                  <p className="text-3xl font-bold">{stats.totalBookings}</p>
                </div>
                <Calendar className="h-10 w-10 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="tractors" className="space-y-6">
          <TabsList>
            <TabsTrigger value="tractors">Tractor Approvals</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="bookings">All Bookings</TabsTrigger>
          </TabsList>

          <TabsContent value="tractors">
            <Card>
              <CardHeader>
                <CardTitle>Tractor Approvals</CardTitle>
                <CardDescription>Review and approve tractor registrations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {tractors.length === 0 ? (
                    <p className="text-center text-muted-foreground py-8">No tractors registered</p>
                  ) : (
                    tractors.map((tractor) => (
                      <Card key={tractor.id} className="shadow-card">
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <h3 className="font-semibold text-lg">{tractor.type} - {tractor.model}</h3>
                              <p className="text-sm text-muted-foreground">Owner: {tractor.ownerName}</p>
                              <p className="text-sm text-muted-foreground">Village: {tractor.village}</p>
                            </div>
                            <Badge className={getStatusColor(tractor.status)}>
                              {tractor.status}
                            </Badge>
                          </div>
                          <div className="text-sm mb-3">
                            <p>Registration: {tractor.registrationNumber || 'N/A'}</p>
                            <p>Price: ₹{tractor.pricePerHour}/hr • ₹{tractor.pricePerAcre}/acre</p>
                          </div>
                          {tractor.status === 'pending' && (
                            <div className="flex gap-2 pt-2 border-t">
                              <Button size="sm" onClick={() => handleTractorApproval(tractor.id, 'approved')}>
                                Approve
                              </Button>
                              <Button size="sm" variant="destructive" onClick={() => handleTractorApproval(tractor.id, 'rejected')}>
                                Reject
                              </Button>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users">
            <Card>
              <CardHeader>
                <CardTitle>All Users</CardTitle>
                <CardDescription>View all registered users</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {users.map((u) => (
                    <div key={u.id} className="p-3 border rounded-lg flex justify-between items-center">
                      <div>
                        <p className="font-medium">{u.name}</p>
                        <p className="text-sm text-muted-foreground">{u.email} • {u.phone}</p>
                        {u.village && <p className="text-sm text-muted-foreground">{u.village}</p>}
                      </div>
                      <Badge variant={u.role === 'admin' ? 'default' : 'secondary'}>
                        {u.role}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="bookings">
            <Card>
              <CardHeader>
                <CardTitle>All Bookings</CardTitle>
                <CardDescription>View all booking activities</CardDescription>
              </CardHeader>
              <CardContent>
                {bookings.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">No bookings yet</p>
                ) : (
                  <div className="space-y-3">
                    {bookings.slice().reverse().map((booking) => (
                      <div key={booking.id} className="p-3 border rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <p className="font-medium">{booking.tractorType}</p>
                            <p className="text-sm text-muted-foreground">
                              Farmer: {booking.farmerName} • Date: {booking.date}
                            </p>
                          </div>
                          <Badge className={getStatusColor(booking.status)}>
                            {booking.status}
                          </Badge>
                        </div>
                        <p className="text-sm">Location: {booking.location}</p>
                        <p className="text-sm font-semibold text-primary">₹{booking.totalPrice}</p>
                      </div>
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

export default AdminDashboard;
