import { useState } from "react";
import { EventCard } from "@/components/event-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Search, MapPin, Calendar, X } from "lucide-react";
import educationEventImage from "@assets/generated_images/Education_volunteer_event_4a118ec5.png";
import beachCleanupImage from "@assets/generated_images/Beach_cleanup_event_e2936e94.png";
import foodBankImage from "@assets/generated_images/Food_bank_volunteer_event_47c550e8.png";
import communityBuildingImage from "@assets/generated_images/Community_building_event_7a780b76.png";
import animalShelterImage from "@assets/generated_images/Animal_shelter_event_facd4d2a.png";

//todo: remove mock functionality
const allEvents = [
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
  {
    id: "3",
    title: "Community Food Bank Support",
    category: "Community",
    date: "March 20, 2025",
    location: "Central Food Bank",
    image: foodBankImage,
    organizerName: "Helping Hands Foundation",
    organizerAvatar: "",
    spotsLeft: 5,
    totalSpots: 15,
  },
  {
    id: "4",
    title: "Community Center Construction",
    category: "Construction",
    date: "March 22, 2025",
    location: "Riverside District",
    image: communityBuildingImage,
    organizerName: "Build Together",
    organizerAvatar: "",
    spotsLeft: 12,
    totalSpots: 25,
  },
  {
    id: "5",
    title: "Animal Shelter Care Day",
    category: "Animal Welfare",
    date: "March 25, 2025",
    location: "City Animal Shelter",
    image: animalShelterImage,
    organizerName: "Paws & Claws Rescue",
    organizerAvatar: "",
    spotsLeft: 10,
    totalSpots: 20,
  },
  {
    id: "6",
    title: "Youth Mentorship Program",
    category: "Education",
    date: "March 28, 2025",
    location: "Youth Center",
    image: educationEventImage,
    organizerName: "Future Leaders Foundation",
    organizerAvatar: "",
    spotsLeft: 6,
    totalSpots: 15,
  },
];

const categories = ["All", "Education", "Environment", "Community", "Construction", "Animal Welfare"];

export default function Events() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [locationFilter, setLocationFilter] = useState("");

  const filteredEvents = allEvents.filter((event) => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || event.category === selectedCategory;
    const matchesLocation = !locationFilter || event.location.toLowerCase().includes(locationFilter.toLowerCase());
    return matchesSearch && matchesCategory && matchesLocation;
  });

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Discover Opportunities</h1>
          <p className="text-lg text-muted-foreground">
            Find volunteer events that match your interests and availability
          </p>
        </div>

        <Card className="p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search events..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
                data-testid="input-search"
              />
            </div>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Filter by location..."
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="pl-9"
                data-testid="input-location"
              />
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">All dates</span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {categories.map((category) => (
              <Badge
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                className="cursor-pointer hover-elevate active-elevate-2"
                onClick={() => setSelectedCategory(category)}
                data-testid={`badge-category-${category.toLowerCase().replace(" ", "-")}`}
              >
                {category}
                {selectedCategory === category && selectedCategory !== "All" && (
                  <X className="ml-1 h-3 w-3" />
                )}
              </Badge>
            ))}
          </div>
        </Card>

        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-muted-foreground" data-testid="text-results-count">
            Showing {filteredEvents.length} {filteredEvents.length === 1 ? "event" : "events"}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event) => (
            <EventCard key={event.id} {...event} />
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <Card className="p-12 text-center">
            <p className="text-lg text-muted-foreground mb-4">No events found matching your criteria</p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
                setLocationFilter("");
              }}
              data-testid="button-clear-filters"
            >
              Clear Filters
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
}
