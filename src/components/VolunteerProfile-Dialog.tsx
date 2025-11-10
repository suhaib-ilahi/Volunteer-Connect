import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Plus } from "lucide-react";
import { auth } from "../../server";
import { addOrUpdateVolunteerProfile } from "../../server/user";

interface VolunteerProfileData {
  name: string;
  bio: string;
  skills: string[];
  interests: string[];
  availability: string;
  location: string;
  email?:string;
}

export default function VolunteerProfileDialog() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const { toast } = useToast();

  const [formData, setFormData] = useState<VolunteerProfileData>({
    name: "",
    bio: "",
    email:auth?.currentUser?.email || "NULL",
    skills: [],
    interests: [],
    availability: "",
    location: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSkillSelect = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.includes(value)
        ? prev.skills.filter((s) => s !== value)
        : [...prev.skills, value],
    }));
  };

  const handleInterestSelect = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(value)
        ? prev.interests.filter((i) => i !== value)
        : [...prev.interests, value],
    }));
  };

 const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  if (!auth.currentUser) {
    toast({
      title: "Error",
      description: "You must be logged in to update your profile.",
      variant: "destructive",
    });
    return;
  }

  try {
    await addOrUpdateVolunteerProfile(auth.currentUser.uid, formData);
    toast({
      title: "Profile Updated!",
      description: "Your volunteer profile information has been saved.",
    });
    setDialogOpen(false);
  } catch {
    toast({
      title: "Error",
      description: "Failed to update your profile. Please try again.",
      variant: "destructive",
    });
  }
};

  return (
    <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="flex items-center gap-2">
          <Plus className="h-4 w-4" /> Update Profile Info
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Volunteer Profile</DialogTitle>
          <DialogDescription>
            Add more details about yourself to personalize your volunteer journey.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g., John Doe"
              required
            />
          </div>

          <div>
            <Label htmlFor="bio">Bio</Label>
            <Textarea
              id="bio"
              value={formData.bio}
              onChange={handleChange}
              placeholder="Tell us a bit about yourself..."
              rows={3}
              required
            />
          </div>

          <div>
            <Label>Skills</Label>
            <Select onValueChange={handleSkillSelect}>
              <SelectTrigger>
                <SelectValue placeholder="Select a skill" />
              </SelectTrigger>
              <SelectContent>
                {["Teaching", "Organizing", "Communication", "Technical", "Leadership"].map(
                  (skill) => (
                    <SelectItem key={skill} value={skill}>
                      {formData.skills.includes(skill) ? `✅ ${skill}` : skill}
                    </SelectItem>
                  )
                )}
              </SelectContent>
            </Select>
            <div className="flex flex-wrap gap-2 mt-2">
              {formData.skills.map((s) => (
                <span
                  key={s}
                  className="text-xs bg-primary/10 px-2 py-1 rounded-md text-primary"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div>
            <Label>Interests</Label>
            <Select onValueChange={handleInterestSelect}>
              <SelectTrigger>
                <SelectValue placeholder="Select an interest" />
              </SelectTrigger>
              <SelectContent>
                {["Education", "Environment", "Community", "Health", "Animal Welfare"].map(
                  (interest) => (
                    <SelectItem key={interest} value={interest}>
                      {formData.interests.includes(interest)
                        ? `✅ ${interest}`
                        : interest}
                    </SelectItem>
                  )
                )}
              </SelectContent>
            </Select>
            <div className="flex flex-wrap gap-2 mt-2">
              {formData.interests.map((i) => (
                <span
                  key={i}
                  className="text-xs bg-chart-2/10 px-2 py-1 rounded-md text-chart-2"
                >
                  {i}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="availability">Availability</Label>
              <Select
                onValueChange={(value:string) =>
                  setFormData((prev) => ({ ...prev, availability: value }))
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select availability" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="weekends">Weekends</SelectItem>
                  <SelectItem value="weekdays">Weekdays</SelectItem>
                  <SelectItem value="anytime">Anytime</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="City, State"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit">Save Profile</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
