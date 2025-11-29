export interface Venue {
  id: string;
  name: string;
  location: string;
  address: string;
  latitude: number;
  longitude: number;
  rating: number;
  reviews: number;
  pricePerHour: number;
  image: string;
  phone: string;
  timings: string;
  description: string;
  offer?: string;
  offers?: string[];
  facilities: { name: string; icon: string }[];
  sports: { name: string; size: string; image: string }[];
  reviewsList: {
    name: string;
    avatar: string;
    rating: number;
    text: string;
  }[];
}

export const venues: Venue[] = [
  {
    id: "1",
    name: "Xciteplay Club",
    location: "Viman Nagar, Pune",
    address:
      "123/A, Viman Nagar Rd, Opposite Empire Hotel, Viman Nagar, Pune, Maharashtra 411014",
    latitude: 18.5679,
    longitude: 73.9143,
    rating: 4.8,
    reviews: 1245,
    pricePerHour: 1200,
    image: "https://images.unsplash.com/photo-1551958219-acbc608c6377?w=800",
    phone: "+91 9876543210",
    timings: "06:00 AM - 10:00 PM",
    description:
      "Xciteplay Club is the perfect spot for football and cricket lovers to bring their game to life! Whether you want to challenge friends or join a match, our premium turfs provide an ideal playing experience.",
    offer: "15% OFF ends in 01:50 s",
    offers: [
      "First Visit Offer: Get 15% off on your first turf booking with Xcite App",
    ],
    facilities: [
      { name: "Parking", icon: "car" },
      { name: "Water", icon: "water" },
      { name: "Bat", icon: "baseball" },
      { name: "Night Light", icon: "bulb" },
    ],
    sports: [
      {
        name: "Turf - Foot Ball & Cricket",
        size: "7x7",
        image:
          "https://images.unsplash.com/photo-1551958219-acbc608c6377?w=800",
      },
    ],
    reviewsList: [
      {
        name: "Sunil C",
        avatar: "https://i.pravatar.cc/150?img=12",
        rating: 5.0,
        text: "Host On The Dot! And The Easiest Way Of Payment, You Can Pay Online While Booking!!",
      },
      {
        name: "Kumar",
        avatar: "https://i.pravatar.cc/150?img=33",
        rating: 5.0,
        text: "Booking The Turf Has Been The Easiest Way Of Payment, You Can Pay Online While Your Here!!",
      },
    ],
  },
  {
    id: "2",
    name: "SportZone Arena",
    location: "Koramangala, Bangalore",
    address: "45, 5th Block, Koramangala, Bangalore, Karnataka 560095",
    latitude: 12.9352,
    longitude: 77.6245,
    rating: 4.6,
    reviews: 890,
    pricePerHour: 1500,
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800",
    phone: "+91 9876543211",
    timings: "06:00 AM - 11:00 PM",
    description:
      "SportZone Arena offers state-of-the-art facilities for multiple sports including football, cricket, and badminton. Experience world-class infrastructure with professional-grade turfs.",
    offer: "20% OFF for weekend bookings",
    offers: [
      "Weekend Special: Get 20% off on Saturday and Sunday bookings",
      "Group Booking: Book for 10+ players and get additional 10% off",
    ],
    facilities: [
      { name: "Parking", icon: "car" },
      { name: "Water", icon: "water" },
      { name: "Changing Room", icon: "shirt" },
      { name: "First Aid", icon: "medical" },
      { name: "Cafeteria", icon: "cafe" },
    ],
    sports: [
      {
        name: "Football Turf - 7x7",
        size: "7x7",
        image:
          "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=800",
      },
      {
        name: "Cricket Practice Nets",
        size: "Full Size",
        image:
          "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800",
      },
    ],
    reviewsList: [
      {
        name: "Rajesh M",
        avatar: "https://i.pravatar.cc/150?img=15",
        rating: 4.5,
        text: "Great facilities and well-maintained turf. Booking process was smooth.",
      },
      {
        name: "Priya S",
        avatar: "https://i.pravatar.cc/150?img=25",
        rating: 5.0,
        text: "Amazing experience! The staff is very helpful and the grounds are excellent.",
      },
    ],
  },
  {
    id: "3",
    name: "PlayGround Hub",
    location: "Bandra West, Mumbai",
    address: "78, Linking Road, Bandra West, Mumbai, Maharashtra 400050",
    latitude: 19.0596,
    longitude: 72.8295,
    rating: 4.7,
    reviews: 1567,
    pricePerHour: 1800,
    image: "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=800",
    phone: "+91 9876543212",
    timings: "05:30 AM - 11:30 PM",
    description:
      "Premium sports facility in the heart of Mumbai. PlayGround Hub features multiple courts and fields for various sports with modern amenities.",
    facilities: [
      { name: "Parking", icon: "car" },
      { name: "Water", icon: "water" },
      { name: "Lockers", icon: "lock-closed" },
      { name: "Shower", icon: "water" },
      { name: "Lighting", icon: "bulb" },
      { name: "Seating", icon: "people" },
    ],
    sports: [
      {
        name: "Football Arena",
        size: "11x11",
        image:
          "https://images.unsplash.com/photo-1459865264687-595d652de67e?w=800",
      },
    ],
    reviewsList: [
      {
        name: "Arjun K",
        avatar: "https://i.pravatar.cc/150?img=8",
        rating: 4.8,
        text: "Best sports facility in Mumbai! Highly recommend for serious players.",
      },
      {
        name: "Neha P",
        avatar: "https://i.pravatar.cc/150?img=20",
        rating: 4.5,
        text: "Clean, well-maintained, and great location. Will definitely come back!",
      },
    ],
  },
];
