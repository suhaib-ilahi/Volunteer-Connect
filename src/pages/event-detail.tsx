import { useRoute, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Calendar, MapPin, Users, Clock, Mail, Phone, ArrowLeft, CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import educationEventImage from "@assets/generated_images/Education_volunteer_event_4a118ec5.png";
import type { EventData } from "../../server/interface";
import { getEventById } from "../../server/db";

//todo: remove mock functionality
const eventData: Record<string, any> = {
  "1": {
    id: "1",
    title: "Teach Children at Local School",
    category: "Education",
    date: "March 15, 2025",
    time: "9:00 AM - 2:00 PM",
    location: "Downtown Community Center",
    address: "123 Main Street, Downtown",
    image: educationEventImage,
    organizerName: "Education First NGO",
    organizerAvatar: "",
    spotsLeft: 8,
    totalSpots: 20,
    description: "Join us for a rewarding day of teaching and mentoring children at our local community center. We're looking for enthusiastic volunteers to help with reading, math, and creative activities. No prior teaching experience required - just bring your passion for helping children learn and grow!",
    requirements: [
      "Background check required",
      "Comfortable working with children ages 6-12",
      "Commitment to full day participation",
      "Bring teaching materials if available",
    ],
    contactEmail: "volunteer@educationfirst.org",
    contactPhone: "(555) 123-4567",
  },
};

export default function EventDetail() {
  const [, params] = useRoute("/events/:id");
  const { toast } = useToast();
  const [isRegistered, setIsRegistered] = useState(false);
  const [loading,setLoading] = useState(true);
  const [eventData,setEventData] = useState<EventData>()
  
    useEffect(() => {
    const fetchEvent = async () => {
      if (!params?.id) return;

      setLoading(true);
      const data = await getEventById(params.id);

      setEventData(data);
      setLoading(false);
    };

    fetchEvent();
  }, [params?.id]);

const handleRegister = () => {
    setIsRegistered(true);
    toast({
      title: "Registration Successful!",
      description: "You've been registered for this event. Check your email for details.",
    });
  };



  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-8 text-center">
          <p className="text-lg mb-4">Event not found</p>
          <Link href="/events">
            <Button variant="outline">Back to Events</Button>
          </Link>
        </Card>
      </div>
    );
  }


  return (
    <div className="min-h-screen">
      <div className="relative h-80 md:h-96 overflow-hidden">
        <img
          src={eventData && eventData.image}
          alt={eventData && eventData.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-background to-transparent" />
      </div>

      <div className="container mx-auto px-4 md:px-6 -mt-20 relative z-10">
        <div className="mb-6">
          <Link href="/events">
            <Button variant="ghost" size="sm" className="mb-4 bg-background/80 backdrop-blur" data-testid="button-back">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Events
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6 md:p-8">
              <Badge className="mb-4">{eventData && eventData.category}</Badge>
              <h1 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-event-title">
                {eventData && eventData.title}
              </h1>

              <div className="flex items-center gap-3 mb-6">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={eventData&& eventData.organizerAvatar} />
                  <AvatarFallback>{eventData&&eventData.organizerName[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">Organized by</p>
                  <p className="text-sm text-muted-foreground">{eventData&&eventData.organizerName}</p>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Calendar className="h-5 w-5" />
                  <span data-testid="text-event-date">{eventData?.date}</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Clock className="h-5 w-5" />
                  <span>{eventData?.time}</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <MapPin className="h-5 w-5" />
                  <span data-testid="text-event-location">{eventData?.address}</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Users className="h-5 w-5" />
                  <span>
                    {eventData?.spotsLeft} of {eventData?.totalSpots} spots available
                  </span>
                </div>
              </div>

              <div className="border-t pt-6">
                <h2 className="text-2xl font-semibold mb-4">About This Event</h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {eventData?.description}
                </p>

                <h3 className="text-xl font-semibold mb-3">Requirements</h3>
                <ul className="space-y-2">
                  {eventData?.requirements.map((req: string, index: number) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                      <span className="text-muted-foreground">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">Contact Information</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-muted-foreground" />
                  <a href={`mailto:${eventData?.contactEmail}`} className="text-primary hover:underline">
                    {eventData?.contactEmail}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-muted-foreground" />
                  <a href={`tel:${eventData?.contactPhone}`} className="text-primary hover:underline">
                    {eventData?.contactPhone}
                  </a>
                </div>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-20">
              <div className="text-center mb-6">
                <div className="text-3xl font-bold mb-2">{eventData?.spotsLeft}</div>
                <div className="text-sm text-muted-foreground">Spots Remaining</div>
              </div>

              {isRegistered ? (
                <div className="text-center space-y-4">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-2">
                    <CheckCircle2 className="h-8 w-8 text-primary" />
                  </div>
                  <p className="font-semibold text-lg">You're Registered!</p>
                  <p className="text-sm text-muted-foreground">
                    Check your email for event details and reminders.
                  </p>
                  <Button variant="outline" className="w-full" data-testid="button-view-dashboard">
                    View Dashboard
                  </Button>
                </div>
              ) : (
                <>
                  <Button
                    size="lg"
                    className="w-full mb-4"
                    onClick={handleRegister}
                    data-testid="button-register"
                  >
                    Register Now
                  </Button>
                  <p className="text-xs text-center text-muted-foreground">
                    By registering, you agree to commit to this event
                  </p>
                </>
              )}

              <div className="mt-6 pt-6 border-t space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Date</span>
                  <span className="font-medium">{eventData?.date}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Time</span>
                  <span className="font-medium">{eventData?.time}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Category</span>
                  <Badge variant="outline">{eventData?.category}</Badge>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
