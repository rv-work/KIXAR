# 🏟️ Sports Venue Booking App

A modern, component-based React Native application built with **Expo Router** for booking sports venues like cricket turfs, football fields, and more. Features reusable components, clean architecture, and beautiful UI.

![App Screenshots](https://via.placeholder.com/1200x400/2DD4BF/FFFFFF?text=Sports+Venue+Booking+App)

---

## 📱 Features

### 🎯 Core Features

- **Venue Discovery**: Browse and search available sports venues with real-time filtering
- **Detailed Information**: View comprehensive venue details including facilities, ratings, reviews, and sports types
- **Easy Booking System**:
  - Interactive date picker with 30-day calendar
  - Time slot selection (Morning/Afternoon/Evening)
  - Court selection
  - Player count customization
- **Booking Management**: Track upcoming, completed, and cancelled bookings with action buttons
- **Responsive Design**: Beautiful UI with smooth animations and transitions
- **Tab Navigation**: Seamless navigation between venues and bookings

### 🧩 Reusable Components

- `VenueCard` - Display venue information in a card format
- `ReviewCard` - Show user reviews with ratings
- `DatePicker` - Interactive horizontal date selector
- `TimeSlotPicker` - Morning/Afternoon/Evening time selection
- `FacilityIcon` - Display venue facilities with icons

---

## 🛠️ Tech Stack

| Technology                         | Purpose                          |
| ---------------------------------- | -------------------------------- |
| **React Native**                   | Cross-platform mobile framework  |
| **Expo**                           | Development platform and tooling |
| **Expo Router**                    | File-based routing system        |
| **TypeScript**                     | Type-safe development            |
| **Expo Vector Icons**              | Ionicons icon library            |
| **React Native Safe Area Context** | Safe area handling               |

---

## 📂 Project Structure

```
sports-venue-booking/
├── app/
│   ├── (tabs)/
│   │   ├── index.tsx                 # Home - Venue List
│   │   ├── bookings.tsx              # My Bookings (Upcoming/Completed/Cancelled)
│   │   └── _layout.tsx               # Tab Navigation Layout
│   ├── venue/[id].tsx                # Venue Details (Dynamic Route)
│   ├── booking/[id].tsx              # Booking Page (Dynamic Route)
│   ├── _layout.tsx                   # Root Layout with Stack Navigation
│   └── +not-found.tsx                # 404 Error Page
├── components/
│   ├── VenueCard.tsx                 # Reusable venue card component
│   ├── ReviewCard.tsx                # Reusable review display component
│   ├── DatePicker.tsx                # Interactive date picker component
│   ├── TimeSlotPicker.tsx            # Time slot selection component
│   └── FacilityIcon.tsx              # Facility icon display component
├── constants/
│   ├── Colors.ts                     # App color scheme (Light/Dark mode)
│   └── venues.ts                     # Mock venue data and TypeScript interfaces
├── assets/
│   └── images/                       # App images and icons
├── package.json                      # Dependencies and scripts
├── tsconfig.json                     # TypeScript configuration
└── README.md                         # This file
```

---

## 🚀 Getting Started

1. **Clone the repository**

   ```bash
   cd sports-venue-booking
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

   or

   ```bash
   yarn install
   ```

3. **Start the development server**

   ```bash
   npx expo start
   ```

4. **Run on device/emulator**

   **Option A: Physical Device**

   - Open **Expo Go** app on your phone
   - Scan the QR code from terminal (Android) or Camera app (iOS)

   **Option B: Emulator**

   - Press `a` for Android emulator
   - Press `i` for iOS simulator (Mac only)

   **Option C: Web Browser**

   - Press `w` to run in web browser

---

## 📸 Screenshots & Features

### 1. Home Screen (Venue List)

**File**: `app/(tabs)/index.tsx`

**Features**:

- Search bar with real-time filtering
- Grid of venue cards using `VenueCard` component
- Display: venue image, name, location, rating, price
- Special offer badges
- Tap to navigate to venue details

**Components Used**:

- `VenueCard` - Reusable card for each venue

---

### 2. Venue Details Page

**File**: `app/venue/[id].tsx`

**Features**:

- Full-screen venue image gallery
- Verified badge, rating, and review count
- Address with map integration
- Action buttons (Get Directions, Call)
- About section with description
- Operating hours
- Facilities grid using `FacilityIcon` component
- Available sports types with images
- Special offers section
- User reviews using `ReviewCard` component
- Sticky bottom bar with price and "Book Now" button

**Components Used**:

- `FacilityIcon` - Display facilities
- `ReviewCard` - Show user reviews

---

### 3. Booking Page

**File**: `app/booking/[id].tsx`

**Features**:

- Interactive date picker using `DatePicker` component
- Time slot selection using `TimeSlotPicker` component
- Court selection (Court 1, 2, 3)
- Player count adjustment
- Real-time price calculation
- Confirmation with navigation to bookings

**Components Used**:

- `DatePicker` - 30-day horizontal date selector
- `TimeSlotPicker` - Morning/Afternoon/Evening selection

---

### 4. My Bookings Page

**File**: `app/(tabs)/bookings.tsx`

**Features**:

- Tab navigation (Upcoming, Completed, Cancelled)
- Booking cards with venue details
- Status badges (color-coded)
- Action buttons:
  - **Upcoming**: Cancel, Reschedule
  - **Completed**: Write Review
  - **Cancelled**: Book Again
- Empty state with browse venues button

---

## 🎨 Design System

### Color Palette

- Primary: #2DD4BF (Teal)
- Background: #F8FAFC (Light Gray)
- Text: #1E293B (Dark Slate)
- Secondary Text: #64748B (Slate)
- Border: #E2E8F0 (Light Slate)
- Success: #10B981 (Green)
- Error: #EF4444 (Red)
- Warning: #F59E0B (Amber)

### Typography

- **Headings**: 24-28px, Bold (700)
- **Body**: 14-16px, Regular (400) / Medium (500)
- **Small**: 12-13px, Medium (500)

### Spacing

- Grid: 4px base unit
- Padding: 16-20px
- Card Border Radius: 12-16px
- Button Border Radius: 8-12px

---

## 🔧 Customization Guide

### Adding New Venues

Edit `constants/venues.ts`:

```javascript
{
  id: '4',
  name: 'Your Venue Name',
  location: 'City, Area',
  address: 'Full Address Here',
  latitude: 0.0,
  longitude: 0.0,
  rating: 4.5,
  reviews: 100,
  pricePerHour: 1000,
  image: 'https://your-image-url.com/image.jpg',
  phone: '+91 1234567890',
  timings: '06:00 AM - 10:00 PM',
  description: 'Your venue description...',
  offer: '10% OFF',
  facilities: [
    { name: 'Parking', icon: 'car' },
    { name: 'Water', icon: 'water' },
  ],
  sports: [
    {
      name: 'Sport Name',
      size: '7x7',
      image: 'https://sport-image-url.com',
    },
  ],
  reviewsList: [
    {
      name: 'John Doe',
      avatar: 'https://avatar-url.com',
      rating: 5.0,
      text: 'Great venue!',
    },
  ],
}
```

### Changing Theme Colors

Edit `constants/Colors.ts`:

```javascript
light: {
  tint: '#YOUR_PRIMARY_COLOR',
  background: '#YOUR_BG_COLOR',
  // ... other colors
}
```

### Modifying Components

All reusable components are in `components/` folder. Edit them to customize behavior and styling.

---

## 📦 Build for Production

### Android APK

```bash
npm start

npm run android
```

### iOS

```bash
npm run ios
```

### Web

```bash
npm run web
```

### Clear Cache and Restart

```bash
npm run reset
```

---

## 🎯 Final Setup Commands

```bash
npx create-expo-app@latest sports-venue-booking --template tabs

cd sports-venue-booking

npm install

npx expo start

npx expo start --android

npx expo start --ios
```
