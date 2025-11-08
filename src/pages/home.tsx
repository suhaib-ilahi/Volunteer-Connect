import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EventCard } from "@/components/event-card";
import { Heart, Target, Users, TrendingUp, CheckCircle2, Award } from "lucide-react";
import heroImage from "@assets/generated_images/Volunteers_teamwork_hero_image_cf4ddadc.png";
import educationEventImage from "@assets/generated_images/Education_volunteer_event_4a118ec5.png";
import beachCleanupImage from "@assets/generated_images/Beach_cleanup_event_e2936e94.png";
import foodBankImage from "@assets/generated_images/Food_bank_volunteer_event_47c550e8.png";

//todo: remove mock functionality
const featuredEvents = [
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
];

const stats = [
  { icon: Users, label: "Active Volunteers", value: "12,543", color: "text-primary" },
  { icon: Target, label: "Events Hosted", value: "2,847", color: "text-chart-2" },
  { icon: TrendingUp, label: "Hours Contributed", value: "89,234", color: "text-chart-3" },
  { icon: Award, label: "NGO Partners", value: "347", color: "text-chart-4" },
];

const features = [
  {
    icon: Heart,
    title: "Find Your Passion",
    description: "Discover opportunities that align with your interests and skills.",
  },
  {
    icon: CheckCircle2,
    title: "Track Your Impact",
    description: "Monitor your volunteer hours and see the difference you're making.",
  },
  {
    icon: Users,
    title: "Join a Community",
    description: "Connect with like-minded volunteers and build lasting relationships.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <section className="relative min-h-[600px] md:min-h-[700px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Volunteers working together"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/70 via-purple-800/60 to-teal-900/50" />
        </div>

        <div className="relative z-10 container mx-auto px-4 md:px-6">
          <div className="max-w-3xl text-white">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Make a Difference in Your Community
            </h1>
            <p className="text-lg md:text-xl mb-8 text-white/90">
              Connect with meaningful volunteer opportunities and NGOs. Join thousands of volunteers creating positive change.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/signup?role=volunteer">
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-white/20 backdrop-blur-md border border-white/30 text-white hover:bg-white/30"
                  data-testid="button-join-volunteer"
                >
                  Join as Volunteer
                </Button>
              </Link>
              <Link href="/signup?role=organizer">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto bg-white/10 backdrop-blur-md border-white/40 text-white hover:bg-white/20"
                  data-testid="button-post-event"
                >
                  Post an Event
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, index) => (
              <Card key={index} className="p-6 text-center">
                <stat.icon className={`h-8 w-8 mx-auto mb-3 ${stat.color}`} />
                <div className="text-2xl md:text-3xl font-bold mb-1" data-testid={`stat-value-${index}`}>
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Featured Opportunities
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Start making an impact today with these upcoming volunteer events
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {featuredEvents.map((event) => (
              <EventCard key={event.id} {...event} />
            ))}
          </div>

          <div className="text-center">
            <Link href="/events">
              <Button size="lg" variant="outline" data-testid="button-view-all-events">
                View All Events
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why VolunteerConnect?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to start your volunteering journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="p-8 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <Card className="p-8 md:p-12 text-center bg-gradient-to-r from-primary/10 to-chart-2/10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Make an Impact?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join our community of volunteers and start creating positive change today
            </p>
            <Link href="/signup">
              <Button size="lg" data-testid="button-get-started">
                Get Started Now
              </Button>
            </Link>
          </Card>
        </div>
      </section>
    </div>
  );
}
