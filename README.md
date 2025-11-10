# 🧩 Volunteer Connect — Project Documentation

## 📘 Overview

**Volunteer Connect** is a modern, serverless **volunteer management and event coordination platform** built using **React (Vite + TypeScript)** on the frontend and **Firebase (Authentication, Firestore, and Storage)** as the backend infrastructure.

It enables **organizers** to easily create, manage, and track volunteer opportunities, while **volunteers** can register, participate, and track their contributions — all in real time.

---

## ⚙️ Architecture Overview

![App Architecture](./attached_assets/generated_images/image.png)


The application follows a **client-centric, serverless architecture**, meaning the frontend communicates **directly** with Firebase services.  
There is **no separate REST API or backend server** — all CRUD and auth logic are managed through Firebase SDKs.

### **Tech Stack**
- **Frontend:** React (Vite + TypeScript + TailwindCSS + Shadcn/UI)
- **Backend (Serverless):** Firebase Authentication, Cloud Firestore, Firebase Storage
- **Realtime Sync:** Firestore snapshot listeners + React state hooks
- **Hosting:** Firebase Hosting or Vercel (optional)

---

## 🧭 User Roles & Flows

### 👩‍💼 Organizer
- Creates and manages events through an event form dialog.
- Views analytics such as:
  - Total Events
  - Active Events
  - Volunteer Registrations
- Can edit, delete, or view event details.
- Data stored in Firestore under the `events` collection, linked via `organizerId`.

### 🙋 Volunteer
- Maintains a personal profile with details like interests, skills, and availability.
- Views:
  - **Upcoming Events** they’ve joined
  - **Past Events** with contributed hours
  - **Achievements and Badges**
- Data stored in the Firestore `users` collection.
- Dashboard includes summary stats and gamified impact tracking.

---

## 🗃️ Firestore Data Structure

```plaintext
users/
  {userId}:
    name
    email
    role ("volunteer" | "organizer")
    skills
    interests
    totalHours
    badgesEarned

events/
  {eventId}:
    title
    category
    date
    location
    description
    totalSpots
    registrations
    organizerId
    status ("Active" | "Completed")

registrations/
  {registrationId}:
    userId
    eventId
    joinedAt
    hoursContributed
