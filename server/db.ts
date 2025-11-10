import { collection, addDoc, serverTimestamp, deleteDoc, doc, updateDoc, getDocs, getDoc, query, where } from "firebase/firestore"; 
import { db } from ".";
import type { EventData } from "./interface";


const createEvent = async (eventData: EventData) => {
  try {
    const docRef = await addDoc(collection(db, "events"), {
      ...eventData,
      createdAt: serverTimestamp(),
    });
    console.log("Event created with ID:", docRef.id);
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error("Error creating event:", error);
    return { success: false, error };
  }
};

const updateEvent = async (eventId: string, updatedData: Partial<EventData>) => {
  try {
    const eventRef = doc(db, "events", eventId);
    await updateDoc(eventRef, updatedData);
    console.log("Event updated successfully:", eventId);
    return { success: true };
  } catch (error) {
    console.error("Error updating event:", error);
    return { success: false, error };
  }
};

const deleteEvent = async (eventId: string) => {
  try {
    const eventRef = doc(db, "events", eventId);
    await deleteDoc(eventRef);
    console.log("Event deleted successfully:", eventId);
    return { success: true };
  } catch (error) {
    console.error("Error deleting event:", error);
    return { success: false, error };
  }
};

const getAllEvents = async (): Promise<EventData[]> => {
  try {
    const querySnapshot = await getDocs(collection(db, "events"));
    const events: EventData[] = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as EventData),
    }));
    console.log("Fetched events:", events);
    return events;
  } catch (error) {
    console.error("Error fetching events:", error);
    return [];
  }
};

const getEventById = async (eventId: string): Promise<EventData | null> => {
  try {
    const eventRef = doc(db, "events", eventId);
    const docSnap = await getDoc(eventRef);

    if (docSnap.exists()) {
      return { id: docSnap.id, ...(docSnap.data() as EventData) };
    } else {
      console.warn("No such event found!");
      return null;
    }
  } catch (error) {
    console.error("Error fetching event:", error);
    return null;
  }
};

 const getEventsByOrganizer = async (organizerId: string|undefined) => {
  try {
    if(!organizerId){
        console.log("Error in getting the user Id");
        return [];
    }
    const q = query(collection(db, "events"), where("organizerId", "==", organizerId));
    const snapshot = await getDocs(q);

    const events = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as EventData),
    }));

    return events;
  } catch (error) {
    console.error("Error fetching organizer events:", error);
    return [];
  }
};




export {createEvent, deleteEvent, updateEvent, getEventById, getAllEvents, getEventsByOrganizer}