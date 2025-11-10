import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EventCard } from "@/components/event-card";
import { Calendar, MapPin, Award, Clock, TrendingUp } from "lucide-react";
import educationEventImage from "@assets/generated_images/Education_volunteer_event_4a118ec5.png";
import beachCleanupImage from "@assets/generated_images/Beach_cleanup_event_e2936e94.png";
import VolunteerProfileDialog from "../components/VolunteerProfile-Dialog";
import { auth } from "../../server";
import { getVolunteerProfile, VolunteerProfileData } from "../../server/user";

//todo: remove mock functionality
const upcomingEvents = [
  {
    id: "1",
    title: "Teach Children at Local School",
    category: "Education",
    date: "March 15, 2025",
    location: "Downtown Community Center",
    image: educationEventImage,
    organizerName: "Education First NGO",
    organizerAvatar: "",
    spotsLeft: 8,
    totalSpots: 20,
  },
  {
    id: "2",
    title: "Beach Cleanup Initiative",
    category: "Environment",
    date: "March 18, 2025",
    location: "Sunset Beach",
    image: beachCleanupImage,
    organizerName: "Ocean Guardians",
    organizerAvatar: "",
    spotsLeft: 15,
    totalSpots: 30,
  },
];

const pastEvents = [
  {
    id: "p1",
    title: "Community Food Drive",
    category: "Community",
    date: "February 28, 2025",
    hours: 6,
  },
  {
    id: "p2",
    title: "Tree Planting Day",
    category: "Environment",
    date: "February 15, 2025",
    hours: 4,
  },
  {
    id: "p3",
    title: "Youth Mentorship",
    category: "Education",
    date: "January 20, 2025",
    hours: 8,
  },
];

const badges = [
  { name: "First Event", icon: Award, earned: true },
  { name: "10 Hours", icon: Clock, earned: true },
  { name: "Community Hero", icon: TrendingUp, earned: false },
  { name: "Education Champion", icon: Award, earned: false },
];

export default function VolunteerDashboard() {
  const [activeTab, setActiveTab] = useState("upcoming");
  const [profile, setProfile] = useState<VolunteerProfileData | null>(null);
  
useEffect(() => {
  const fetchProfile = async () => {
    if (auth.currentUser) {
      const data = await getVolunteerProfile(auth.currentUser.uid);
      setProfile(data);
    }
  };
  fetchProfile();
}, []);

function getInitials(name: string): string {
  if (!name) return "";
  const parts = name.trim().split(" ");
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-8">
         <h1 className="text-3xl md:text-4xl font-bold mb-2">My Dashboard</h1>
          <div className="flex justify-between">
          <p className="text-lg text-muted-foreground">
            Track your volunteer journey and upcoming events
          </p>
          <VolunteerProfileDialog />
                 </div >
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16">
                <AvatarImage src="" />
                <AvatarFallback className="text-xl">{getInitials(profile?.name || "")}</AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-semibold text-lg" data-testid="text-volunteer-name">{profile?.name || "JD"}</h3>
                <p className="text-sm text-muted-foreground">Volunteer - NOVICE</p>
              </div>
            </div>
          </Card>




          <Card className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <Calendar className="h-5 w-5 text-primary" />
              <span className="text-sm text-muted-foreground">Events Attended</span>
            </div>
            <div className="text-3xl font-bold" data-testid="stat-events-attended">3</div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <Clock className="h-5 w-5 text-chart-2" />
              <span className="text-sm text-muted-foreground">Total Hours</span>
            </div>
            <div className="text-3xl font-bold" data-testid="stat-total-hours">18</div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <Award className="h-5 w-5 text-chart-3" />
              <span className="text-sm text-muted-foreground">Badges Earned</span>
            </div>
            <div className="text-3xl font-bold" data-testid="stat-badges-earned">2</div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card className="p-6">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="mb-6">
                  <TabsTrigger value="upcoming" data-testid="tab-upcoming">
                    Upcoming Events
                  </TabsTrigger>
                  <TabsTrigger value="past" data-testid="tab-past">
                    Past Events
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="upcoming">
                  <div className="space-y-6">
                    {upcomingEvents.map((event) => (
                      <EventCard key={event.id} {...event} />
                    ))}
                    {upcomingEvents.length === 0 && (
                      <div className="text-center py-12 text-muted-foreground">
                        <p className="mb-4">No upcoming events</p>
                        <Button variant="outline">Browse Events</Button>
                      </div>
                    )}
                  </div>
                </TabsContent>

                <TabsContent value="past">
                  <div className="space-y-3">
                    {pastEvents.map((event) => (
                      <Card key={event.id} className="p-4 hover-elevate">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <h4 className="font-semibold mb-1">{event.title}</h4>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                {event.date}
                              </div>
                              <Badge variant="outline">{event.category}</Badge>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-primary">{event.hours}h</div>
                            <div className="text-xs text-muted-foreground">contributed</div>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="font-semibold text-lg mb-4">My Badges</h3>
              <div className="grid grid-cols-2 gap-3">
                {badges.map((badge, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-lg border text-center ${
                      badge.earned
                        ? "bg-primary/10 border-primary"
                        : "bg-muted/50 border-border opacity-50"
                    }`}
                  >
                    <badge.icon
                      className={`h-8 w-8 mx-auto mb-2 ${
                        badge.earned ? "text-primary" : "text-muted-foreground"
                      }`}
                    />
                    <div className="text-xs font-medium">{badge.name}</div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold text-lg mb-4">Impact Summary</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-3 border-b">
                  <span className="text-sm text-muted-foreground">Events this month</span>
                  <span className="font-semibold">2</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b">
                  <span className="text-sm text-muted-foreground">Hours this month</span>
                  <span className="font-semibold">12</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Interest </span>
                  <Badge>{profile?.interests}</Badge>
                </div>
                <div className="flex justify-between border-t pt-4 items-center">
                  <span className="text-sm text-muted-foreground">Bio</span>
                  <Badge>{profile?.bio}</Badge>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
