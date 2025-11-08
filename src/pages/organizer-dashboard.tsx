import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Calendar, Users, Edit, Trash2, Eye } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

//todo: remove mock functionality
const initialEvents = [
  {
    id: "1",
    title: "Teach Children at Local School",
    category: "Education",
    date: "March 15, 2025",
    location: "Downtown Community Center",
    status: "Active",
    registrations: 12,
    totalSpots: 20,
  },
  {
    id: "2",
    title: "Beach Cleanup Initiative",
    category: "Environment",
    date: "March 18, 2025",
    location: "Sunset Beach",
    status: "Active",
    registrations: 15,
    totalSpots: 30,
  },
  {
    id: "3",
    title: "Community Food Drive",
    category: "Community",
    date: "February 28, 2025",
    location: "City Center",
    status: "Completed",
    registrations: 15,
    totalSpots: 15,
  },
];

export default function OrganizerDashboard() {
  const [events, setEvents] = useState(initialEvents);
  const [dialogOpen, setDialogOpen] = useState(false);
  const { toast } = useToast();

  const handleCreateEvent = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast({
      title: "Event Created!",
      description: "Your event has been published successfully.",
    });
    setDialogOpen(false);
  };

  const stats = [
    { label: "Total Events", value: events.length, icon: Calendar },
    { label: "Active Events", value: events.filter(e => e.status === "Active").length, icon: Calendar },
    { label: "Total Registrations", value: events.reduce((sum, e) => sum + e.registrations, 0), icon: Users },
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Organizer Dashboard</h1>
            <p className="text-lg text-muted-foreground">
              Manage your events and track volunteer registrations
            </p>
          </div>

          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button size="lg" data-testid="button-create-event">
                <Plus className="h-5 w-5 mr-2" />
                Create Event
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Create New Event</DialogTitle>
                <DialogDescription>
                  Fill in the details to create a new volunteer opportunity
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleCreateEvent} className="space-y-4">
                <div>
                  <Label htmlFor="title">Event Title</Label>
                  <Input
                    id="title"
                    placeholder="e.g., Community Beach Cleanup"
                    required
                    data-testid="input-event-title"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="category">Category</Label>
                    <Select required>
                      <SelectTrigger data-testid="select-category">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="education">Education</SelectItem>
                        <SelectItem value="environment">Environment</SelectItem>
                        <SelectItem value="community">Community</SelectItem>
                        <SelectItem value="construction">Construction</SelectItem>
                        <SelectItem value="animal-welfare">Animal Welfare</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="spots">Total Spots</Label>
                    <Input
                      id="spots"
                      type="number"
                      placeholder="20"
                      required
                      data-testid="input-spots"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="date">Date</Label>
                    <Input
                      id="date"
                      type="date"
                      required
                      data-testid="input-date"
                    />
                  </div>

                  <div>
                    <Label htmlFor="time">Time</Label>
                    <Input
                      id="time"
                      type="time"
                      required
                      data-testid="input-time"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    placeholder="123 Main St, City"
                    required
                    data-testid="input-location"
                  />
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe your event and what volunteers will do..."
                    rows={4}
                    required
                    data-testid="textarea-description"
                  />
                </div>

                <div>
                  <Label htmlFor="requirements">Requirements</Label>
                  <Textarea
                    id="requirements"
                    placeholder="List any requirements or things volunteers should bring..."
                    rows={3}
                    data-testid="textarea-requirements"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setDialogOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" data-testid="button-submit-event">
                    Create Event
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <stat.icon className="h-5 w-5 text-primary" />
                <span className="text-sm text-muted-foreground">{stat.label}</span>
              </div>
              <div className="text-3xl font-bold" data-testid={`stat-${stat.label.toLowerCase().replace(" ", "-")}`}>
                {stat.value}
              </div>
            </Card>
          ))}
        </div>

        <Card className="p-6">
          <h2 className="text-2xl font-semibold mb-6">My Events</h2>
          <div className="space-y-4">
            {events.map((event) => (
              <Card key={event.id} className="p-6 hover-elevate" data-testid={`card-event-${event.id}`}>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-semibold">{event.title}</h3>
                      <Badge variant={event.status === "Active" ? "default" : "secondary"}>
                        {event.status}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        {event.date}
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        {event.registrations}/{event.totalSpots} registered
                      </div>
                      <Badge variant="outline">{event.category}</Badge>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" data-testid={`button-view-${event.id}`}>
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" data-testid={`button-edit-${event.id}`}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" data-testid={`button-delete-${event.id}`}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
