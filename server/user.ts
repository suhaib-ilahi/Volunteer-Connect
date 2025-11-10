import { doc, setDoc, getDoc } from "firebase/firestore";
import { db } from "."; // adjust path if needed

export interface VolunteerProfileData {
  name: string;
  bio: string;
  skills: string[];
  interests: string[];
  availability: string;
  location: string;
  email: string;
  photoURL?: string;
  createdAt?: string;
}

// ✅ Add or update volunteer profile
export const addOrUpdateVolunteerProfile = async (
  uid: string,
  data: VolunteerProfileData
): Promise<void> => {
  try {
    const profileRef = doc(db, "volunteers", uid);
    await setDoc(
      profileRef,
      {
        ...data,
        updatedAt: new Date().toISOString(),
      },
      { merge: true } // keeps existing fields
    );
    console.log("Volunteer profile saved successfully!");
  } catch (error) {
    console.error("Error saving volunteer profile:", error);
    throw error;
  }
};

// ✅ Fetch volunteer profile by UID
export const getVolunteerProfile = async (
  uid: string
): Promise<VolunteerProfileData | null> => {
  try {
    const profileRef = doc(db, "volunteers", uid);
    const profileSnap = await getDoc(profileRef);

    if (profileSnap.exists()) {
      return profileSnap.data() as VolunteerProfileData;
    } else {
      console.warn("No profile found for UID:", uid);
      return null;
    }
  } catch (error) {
    console.error("Error fetching volunteer profile:", error);
    return null;
  }
};
