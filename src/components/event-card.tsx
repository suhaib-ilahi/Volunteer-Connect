import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Calendar, MapPin, Users } from "lucide-react";
import { Link } from "wouter";

export interface EventCardProps {
  id: string;
  title: string;
  category: string;
  date: string;
  location: string;
  image: string;
  organizerName: string;
  organizerAvatar?: string;
  spotsLeft: number;
  totalSpots: number;
}

export function EventCard({
  id,
  title,
  category,
  date,
  location,
  image,
  organizerName,
  organizerAvatar,
  spotsLeft,
  totalSpots,
}: EventCardProps) {
  return (
    <Card className="overflow-hidden hover-elevate transition-all duration-300 group" data-testid={`card-event-${id}`}>
      <div className="relative aspect-video overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3">
          <Badge className="bg-primary text-primary-foreground" data-testid={`badge-category-${id}`}>
            {category}
          </Badge>
        </div>
      </div>

      <div className="p-6 space-y-4">
        <h3 className="text-xl font-semibold line-clamp-2" data-testid={`text-title-${id}`}>
          {title}
        </h3>

        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span data-testid={`text-date-${id}`}>{date}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            <span data-testid={`text-location-${id}`}>{location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            <span data-testid={`text-spots-${id}`}>
              {spotsLeft} of {totalSpots} spots left
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t">
          <div className="flex items-center gap-2">
            <Avatar className="h-8 w-8">
              <AvatarImage src={organizerAvatar} />
              <AvatarFallback>{organizerName[0]}</AvatarFallback>
            </Avatar>
            <span className="text-sm font-medium" data-testid={`text-organizer-${id}`}>
              {organizerName}
            </span>
          </div>

          <Link href={`/events/${id}`}>
            <Button size="sm" data-testid={`button-view-${id}`}>
              View Details
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
}
