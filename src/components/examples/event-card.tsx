import { EventCard } from "../event-card";
import educationEventImage from "@assets/generated_images/Education_volunteer_event_4a118ec5.png";

export default function EventCardExample() {
  return (
    <div className="p-6 max-w-sm">
      <EventCard
        id="1"
        title="Teach Children at Local School"
        category="Education"
        date="March 15, 2025"
        location="Downtown Community Center"
        image={educationEventImage}
        organizerName="Education First NGO"
        organizerAvatar=""
        spotsLeft={8}
        totalSpots={20}
      />
    </div>
  );
}
