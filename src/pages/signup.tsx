import { useState } from "react";
import { Link, useLocation, useSearch } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Heart } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { registerUser } from "../../server/auth";

export default function Signup() {
  const [, setLocation] = useLocation();
  const searchParams = useSearch();
  const { toast } = useToast();
  
  const urlRole = new URLSearchParams(searchParams).get("role");
  
  const [isRegistering, setIsRegistering] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState(urlRole || "volunteer");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    //todo: remove mock functionality
    if(!isRegistering){
      await registerUser(email,password);
      setIsRegistering(true);
    }
    toast({
      title: "Account Created!",
      description: `Welcome to VolunteerConnect as a ${role}`,
    });
    
    if (role === "volunteer") {
      setLocation("/volunteer-dashboard");
    } else {
      setLocation("/organizer-dashboard");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4">
      <Card className="w-full max-w-md p-8">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-4">
            <Heart className="h-8 w-8 text-primary fill-primary" />
            <span className="text-2xl font-bold bg-linear-to-r from-primary to-chart-2 bg-clip-text text-transparent">
              VolunteerConnect
            </span>
          </Link>
          <h1 className="text-2xl font-bold mb-2">Create Your Account</h1>
          <p className="text-muted-foreground">Join our community today</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              type="text"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              data-testid="input-name"
            />
          </div>

          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              data-testid="input-email"
            />
          </div>

          <div>
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              data-testid="input-password"
            />
          </div>

          <div>
            <Label className="mb-3 block">I want to</Label>
            <RadioGroup value={role} onValueChange={setRole}>
              <div className="flex items-center space-x-2 p-3 rounded-md border hover-elevate active-elevate-2">
                <RadioGroupItem value="volunteer" id="volunteer" data-testid="radio-volunteer" />
                <Label htmlFor="volunteer" className="flex-1 cursor-pointer">
                  <div className="font-medium">Volunteer</div>
                  <div className="text-sm text-muted-foreground">
                    Find and participate in events
                  </div>
                </Label>
              </div>
              <div className="flex items-center space-x-2 p-3 rounded-md border hover-elevate active-elevate-2">
                <RadioGroupItem value="organizer" id="organizer" data-testid="radio-organizer" />
                <Label htmlFor="organizer" className="flex-1 cursor-pointer">
                  <div className="font-medium">Event Organizer</div>
                  <div className="text-sm text-muted-foreground">
                    Create and manage volunteer events
                  </div>
                </Label>
              </div>
            </RadioGroup>
          </div>

          <Button type="submit" className="w-full" data-testid="button-submit">
            Create Account
          </Button>
        </form>

        <div className="mt-6 text-center text-sm">
          <p className="text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login">
              <span className="text-primary hover:underline cursor-pointer" data-testid="link-login">
                Sign in
              </span>
            </Link>
          </p>
        </div>
      </Card>
    </div>
  );
}
