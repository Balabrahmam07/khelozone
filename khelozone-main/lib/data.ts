// data.ts

import {
  MapPin,
  Zap,
  CreditCard,
  LayoutDashboard,
  Bell,
  Trophy
} from "lucide-react";

export const features = [
  {
    icon: MapPin,
    title: "Near Me Search",
    desc: "Find courts and academies closest to you using live location with real-time slot availability."
  },
  {
    icon: Zap,
    title: "Instant Booking",
    desc: "Reserve a slot in under 30 seconds. No calls, no waiting lists, no friction whatsoever."
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    desc: "Pay via UPI, credit card, or your KheloZone wallet. Cancellation refunds are fully automated."
  },
  {
    icon: LayoutDashboard,
    title: "Academy Dashboard",
    desc: "Manage courts, time slots, earnings and player reviews — all from one clean panel."
  },
  {
    icon: Bell,
    title: "Smart Reminders",
    desc: "Automated SMS and push reminders before every slot so you never miss a game."
  },
  {
    icon: Trophy,
    title: "Tournaments & Leagues",
    desc: "Discover local tournaments, register teams, climb leaderboards, and earn sport rewards."
  }
];

export const heroAvatars = [
  {
    initials: "SR",
    bg: "#6366F1",
    fg: "#ffffff",
    img: "./users/1.png"
  },
  {
    initials: "AM",
    bg: "#10B981",
    fg: "#ffffff",
    img: "./users/2.png"
  },
  {
    initials: "RK",
    bg: "#F59E0B",
    fg: "#ffffff",
    img: "./users/1.png"
  },
  {
    initials: "JP",
    bg: "#EF4444",
    fg: "#ffffff",
    img: "./users/4.png"
  },
  {
    initials: "SK",
    bg: "#3B82F6",
    fg: "#ffffff",
    img: "./users/5.png"
  }
];

export const sports = [
  {n:"Cricket",      e:"🏏", img:"https://media.istockphoto.com/id/1292871532/photo/cricket-ball-hitting-the-stumps.jpg?s=612x612&w=0&k=20&c=i3_-rTUj3CEIsgslJFfc-ZEzCxTHPWkmlGYw_qtnQjE="},
  {n:"Badminton",    e:"🏸", img:"https://media.istockphoto.com/id/1766322442/photo/shuttlecock-on-blue-and-orange-background-abstract-concept.jpg?s=612x612&w=0&k=20&c=BZFk53p-IhFCIydoufMuoiaDbBUTk_5Dr6fBbRK4yzk="},
  {n:"Football",     e:"⚽", img:"https://images.unsplash.com/photo-1617144519956-bba853571334?q=80&w=1164&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
  {n:"Tennis",       e:"🎾", img:"https://media.istockphoto.com/id/1469902812/photo/three-tennis-balls-and-tennis-racket-on-blue-tennis-court-with-lines-3d-rendering-flat-lay.jpg?s=612x612&w=0&k=20&c=diRdVNXEkowZQg0XldCZ4iHlamlQvy2ZDnWKBQfi1wc="},
  {n:"Swimming",     e:"🏊", img:"https://media.istockphoto.com/id/531629219/photo/young-swimmer.jpg?s=612x612&w=0&k=20&c=GihwMen_vat2TD8o1gw1UYXbs4RzBBxJ6_8isOV1Bic="},
  {n:"Basketball",   e:"🏀", img:"https://plus.unsplash.com/premium_photo-1685047973585-b3ca4726e068?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDI5fHx8ZW58MHx8fHx8"},
  {n:"Volleyball",   e:"🏐", img:"https://plus.unsplash.com/premium_photo-1719262671541-05d0b43c2c5d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDl8fHZvbGxleWJhbGx8ZW58MHx8MHx8fDA%3D"},
  {n:"Hockey",       e:"🏑", img:"https://images.unsplash.com/photo-1580692475446-c2fabbbbf835?w=280&h=160&fit=crop&auto=format"},
  {n:"Table Tennis", e:"🏓", img:"https://images.unsplash.com/photo-1611251135345-18c56206b863?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8dGFibGUlMjB0ZW5uaXN8ZW58MHx8MHx8fDA%3D"},
];

export interface Court {
  name: string;
  sport: string;
  dist: string;
  rating: string;
  price: string;
  slots: number;
  tag: string;
  tagColor: string;
  img: string;
}

export const courts: Court[] = [
  // Badminton Courts
  { name: "Smash Badminton Hub", sport: "Badminton", dist: "1.2 km", rating: "4.8", price: "₹350/hr", slots: 4, tag: "Popular", tagColor: "#16a34a", img: "https://media.istockphoto.com/id/1047166634/photo/view-of-the-sports-playground-in-the-park-with-artificial-grass-and-a-stretched-net-on-a.jpg?s=612x612&w=0&k=20&c=2dOohrqkZOnOv2nqYOsgmRlKDp9NGcoOy4pYMf9W7M4=" },
  { name: "Elite Badminton Arena", sport: "Badminton", dist: "2.5 km", rating: "4.9", price: "₹450/hr", slots: 6, tag: "Top Rated", tagColor: "#2563eb", img: "https://media.istockphoto.com/id/1324031312/photo/badminton-court-in-sports-hall.jpg?s=612x612&w=0&k=20&c=erf0oqeyVWDOwKk30j_mOXjYLnKV-lBC94LzB94dfTk=" },
  { name: "Shuttle Zone", sport: "Badminton", dist: "3.0 km", rating: "4.7", price: "₹300/hr", slots: 8, tag: "Budget", tagColor: "#f59e0b", img: "https://media.istockphoto.com/id/1324031312/photo/badminton-court-in-sports-hall.jpg?s=612x612&w=0&k=20&c=erf0oqeyVWDOwKk30j_mOXjYLnKV-lBC94LzB94dfTk=" },
  
  // Cricket Courts
  { name: "KreedaBox Cricket", sport: "Cricket", dist: "3.0 km", rating: "4.5", price: "₹600/hr", slots: 3, tag: "", tagColor: "", img: "https://media.istockphoto.com/id/831979510/photo/a-cricket-pratice-net-on-green-grass-in-melbourne-victoria-australia.jpg?s=612x612&w=0&k=20&c=3DBw3Se2v2i2FXxpAJgmA7wGd0wuZGeNPh9rnaUmOnI=" },
  { name: "Cricket Galaxy", sport: "Cricket", dist: "4.2 km", rating: "4.8", price: "₹750/hr", slots: 5, tag: "Turf Pitch", tagColor: "#16a34a", img: "https://media.istockphoto.com/id/831979510/photo/a-cricket-pratice-net-on-green-grass-in-melbourne-victoria-australia.jpg?s=612x612&w=0&k=20&c=3DBw3Se2v2i2FXxpAJgmA7wGd0wuZGeNPh9rnaUmOnI=" },
  { name: "Sixer Cricket Ground", sport: "Cricket", dist: "5.0 km", rating: "4.6", price: "₹550/hr", slots: 4, tag: "Floodlights", tagColor: "#7c3aed", img: "https://media.istockphoto.com/id/831979510/photo/a-cricket-pratice-net-on-green-grass-in-melbourne-victoria-australia.jpg?s=612x612&w=0&k=20&c=3DBw3Se2v2i2FXxpAJgmA7wGd0wuZGeNPh9rnaUmOnI=" },
  
  // Football Courts
  { name: "Green Turf Football", sport: "Football", dist: "2.1 km", rating: "4.6", price: "₹800/hr", slots: 2, tag: "Few Slots", tagColor: "#dc2626", img: "https://media.istockphoto.com/id/520999573/photo/indoor-soccer-football-field.jpg?s=612x612&w=0&k=20&c=X2PinGm51YPcqCAFCqDh7GvJxoG2WnJ19aadfRYk2dI=" },
  { name: "Goal Masters Arena", sport: "Football", dist: "3.5 km", rating: "4.9", price: "₹1000/hr", slots: 6, tag: "Premium", tagColor: "#2563eb", img: "https://media.istockphoto.com/id/520999573/photo/indoor-soccer-football-field.jpg?s=612x612&w=0&k=20&c=X2PinGm51YPcqCAFCqDh7GvJxoG2WnJ19aadfRYk2dI=" },
  { name: "Turf Nation", sport: "Football", dist: "4.0 km", rating: "4.5", price: "₹700/hr", slots: 8, tag: "Popular", tagColor: "#16a34a", img: "https://media.istockphoto.com/id/520999573/photo/indoor-soccer-football-field.jpg?s=612x612&w=0&k=20&c=X2PinGm51YPcqCAFCqDh7GvJxoG2WnJ19aadfRYk2dI=" },
  
  // Tennis Courts
  { name: "CourtKing Tennis", sport: "Tennis", dist: "2.4 km", rating: "4.7", price: "₹400/hr", slots: 6, tag: "Top Rated", tagColor: "#2563eb", img: "https://media.istockphoto.com/id/157427238/photo/tennis-hard-court.jpg?s=612x612&w=0&k=20&c=Y6gVG4eh5L2z9Pf7cjKl_bYRVAKDn1jRfS1F2ZErglE=" },
  { name: "Ace Tennis Academy", sport: "Tennis", dist: "3.8 km", rating: "4.9", price: "₹550/hr", slots: 4, tag: "Coaching Available", tagColor: "#f59e0b", img: "https://media.istockphoto.com/id/157427238/photo/tennis-hard-court.jpg?s=612x612&w=0&k=20&c=Y6gVG4eh5L2z9Pf7cjKl_bYRVAKDn1jRfS1F2ZErglE=" },
  { name: "Grand Slam Courts", sport: "Tennis", dist: "5.1 km", rating: "4.6", price: "₹450/hr", slots: 5, tag: "Clay Court", tagColor: "#dc2626", img: "https://media.istockphoto.com/id/157427238/photo/tennis-hard-court.jpg?s=612x612&w=0&k=20&c=Y6gVG4eh5L2z9Pf7cjKl_bYRVAKDn1jRfS1F2ZErglE=" },
  
  // Basketball Courts
  { name: "Slam Dunk Basketball", sport: "Basketball", dist: "4.0 km", rating: "4.4", price: "₹450/hr", slots: 5, tag: "", tagColor: "", img: "https://media.istockphoto.com/id/2245174740/photo/outdoor-public-basket-ball-court-near-residential-area.webp?a=1&b=1&s=612x612&w=0&k=20&c=ZgR4JPElG2qBUIL5sqToeRSiov2E4GtpoBWnbwWlcIg=" },
  { name: "Hoops Heaven", sport: "Basketball", dist: "2.8 km", rating: "4.7", price: "₹500/hr", slots: 6, tag: "Indoor", tagColor: "#2563eb", img: "https://media.istockphoto.com/id/2245174740/photo/outdoor-public-basket-ball-court-near-residential-area.webp?a=1&b=1&s=612x612&w=0&k=20&c=ZgR4JPElG2qBUIL5sqToeRSiov2E4GtpoBWnbwWlcIg=" },
  { name: "Streetball Arena", sport: "Basketball", dist: "6.0 km", rating: "4.5", price: "₹400/hr", slots: 8, tag: "Outdoor", tagColor: "#f59e0b", img: "https://media.istockphoto.com/id/2245174740/photo/outdoor-public-basket-ball-court-near-residential-area.webp?a=1&b=1&s=612x612&w=0&k=20&c=ZgR4JPElG2qBUIL5sqToeRSiov2E4GtpoBWnbwWlcIg=" },
  
  // Volleyball Courts
  { name: "AcePlay Volleyball", sport: "Volleyball", dist: "4.8 km", rating: "4.3", price: "₹300/hr", slots: 7, tag: "New", tagColor: "#7c3aed", img: "https://media.istockphoto.com/id/2170415813/photo/an-outdoor-volleyball-court-with-a-blue-surface-and-a-metal-fence-in-the-city-park.jpg?s=612x612&w=0&k=20&c=8LxzeJ7RdUNQ3RpzYgGr_89C0luo06i-d-tOw6Wymq4=" },
  { name: "Spike Zone", sport: "Volleyball", dist: "3.2 km", rating: "4.6", price: "₹350/hr", slots: 5, tag: "Beach Court", tagColor: "#f59e0b", img: "https://media.istockphoto.com/id/2170415813/photo/an-outdoor-volleyball-court-with-a-blue-surface-and-a-metal-fence-in-the-city-park.jpg?s=612x612&w=0&k=20&c=8LxzeJ7RdUNQ3RpzYgGr_89C0luo06i-d-tOw6Wymq4=" },
  { name: "Net Masters", sport: "Volleyball", dist: "5.5 km", rating: "4.4", price: "₹280/hr", slots: 6, tag: "Popular", tagColor: "#16a34a", img: "https://media.istockphoto.com/id/2170415813/photo/an-outdoor-volleyball-court-with-a-blue-surface-and-a-metal-fence-in-the-city-park.jpg?s=612x612&w=0&k=20&c=8LxzeJ7RdUNQ3RpzYgGr_89C0luo06i-d-tOw6Wymq4=" },
  
  // Hockey Courts
  { name: "Hockey Turf Arena", sport: "Hockey", dist: "3.5 km", rating: "4.7", price: "₹600/hr", slots: 4, tag: "Astro Turf", tagColor: "#16a34a", img: "https://images.unsplash.com/photo-1580692475446-c2fabbbbf835?w=280&h=160&fit=crop&auto=format" },
  { name: "Stick & Ball Stadium", sport: "Hockey", dist: "6.0 km", rating: "4.5", price: "₹550/hr", slots: 5, tag: "Floodlights", tagColor: "#7c3aed", img: "https://images.unsplash.com/photo-1580692475446-c2fabbbbf835?w=280&h=160&fit=crop&auto=format" },
  
  // Table Tennis Courts
  { name: "Ping Pong Pro", sport: "Table Tennis", dist: "2.0 km", rating: "4.8", price: "₹200/hr", slots: 8, tag: "Popular", tagColor: "#16a34a", img: "https://images.unsplash.com/photo-1611251135345-18c56206b863?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8dGFibGUlMjB0ZW5uaXN8ZW58MHx8MHx8fDA%3D" },
  { name: "Table Tennis Hub", sport: "Table Tennis", dist: "3.0 km", rating: "4.6", price: "₹250/hr", slots: 6, tag: "AC Hall", tagColor: "#2563eb", img: "https://images.unsplash.com/photo-1611251135345-18c56206b863?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8dGFibGUlMjB0ZW5uaXN8ZW58MHx8MHx8fDA%3D" },
  
  // Swimming Pools
  { name: "AquaPro Swimming Club", sport: "Swimming", dist: "3.5 km", rating: "4.9", price: "₹500/hr", slots: 8, tag: "Top Rated", tagColor: "#2563eb", img: "https://images.unsplash.com/photo-1558658862-77693bcc4e97?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aW5kb29yJTIwc3dpbW1pbmclMjBwb29sfGVufDB8fDB8fHww" },
];

export const testimonials = [
  { initials: "AK", bg: "#dcfce7", fg: "#15803d", name: "Aditya Kumar", role: "Cricket Player", text: "KheloZone made booking a cricket pitch effortless. Found a ground 2 km away in minutes and confirmed instantly. Total game-changer!" },
  { initials: "PN", bg: "#dbeafe", fg: "#1d4ed8", name: "Priya Nair", role: "Badminton Enthusiast", text: "I play 4 times a week. KheloZone saved me countless calls to academies. Instant confirmation and digital receipts — absolutely love it." },
  { initials: "RM", bg: "#fef9c3", fg: "#92400e", name: "Rahul Mehta", role: "Academy Owner", text: "Registering my academy was a breeze. The slot manager dashboard is intuitive and the earnings reports are spot on. Highly recommend!" },
  { initials: "SR", bg: "#fee2e2", fg: "#991b1b", name: "Sneha Reddy", role: "Football Coach", text: "Managing 20+ daily coaching bookings used to be chaos. KheloZone handles everything from a single clean panel. Can't imagine going back." },
  { initials: "VS", bg: "#ede9fe", fg: "#4c1d95", name: "Vikram Singh", role: "Tennis Player", text: "The Near Me filter is genius. I travel constantly and always find a great court wherever I land. Ratings are consistently accurate." },
  { initials: "KR", bg: "#ccfbf1", fg: "#0f766e", name: "Kavitha Rao", role: "Swimming Coach", text: "Our academy saw 3× more bookings after listing on KheloZone. It connects us with genuinely passionate players who actually show up." },
];

export const faqs = [
  { q: "How do I book a sports court?", a: "Create a player account, use Near Me to find courts, select a date and time slot, then pay securely. Confirmation arrives instantly via SMS and email." },
  { q: "How do I register my academy?", a: "Click 'Register Academy', complete your academy profile, upload court photos, set your slot schedule and pricing. Our team verifies and goes live within 24 hours." },
  { q: "Which sports are supported?", a: "Cricket, Badminton, Football, Tennis, Swimming, Basketball, Volleyball, Kabaddi, Hockey, Table Tennis — with more being added every month." },
  { q: "Can I cancel or reschedule?", a: "Free cancellation up to 4 hours before your slot — refunded straight to your wallet. Rescheduling is free up to 2 hours before. Late cancellations incur a 50% fee." },
  { q: "Which cities is KheloZone live in?", a: "Currently live in Hyderabad, sign up to get notified when we reach yours." },
];

export interface SwimmingPool {
  id: number;
  name: string;
  location: string;
  distance: string;
  rating: number;
  pricePerHour: number;
  availableSlots: number;
  features: string[];
  isIndoor: boolean;
  depth: string;
  lanes: number;
  img: string;
}

export const swimmingPoolsDetailed: SwimmingPool[] = [
  {
    id: 1,
    name: "AquaPro Swimming Club",
    location: "Hitech City, Hyderabad",
    distance: "1.2 km",
    rating: 4.8,
    pricePerHour: 500,
    availableSlots: 8,
    features: ["Olympic size", "Temperature controlled", "Trainers available"],
    isIndoor: true,
    depth: "4ft - 12ft",
    lanes: 8,
    img: "https://images.unsplash.com/photo-1558658862-77693bcc4e97?w=600&auto=format&fit=crop&q=60"
  },
  {
    id: 2,
    name: "Olympic Swimming Academy",
    location: "Gachibowli, Hyderabad",
    distance: "2.3 km",
    rating: 4.9,
    pricePerHour: 750,
    availableSlots: 5,
    features: ["Competition pool", "Diving boards", "Professional coaches"],
    isIndoor: true,
    depth: "5ft - 15ft",
    lanes: 10,
    img: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=600&auto=format&fit=crop&q=60"
  },
  {
    id: 3,
    name: "Blue Wave Pool",
    location: "Madhapur, Hyderabad",
    distance: "3.1 km",
    rating: 4.5,
    pricePerHour: 350,
    availableSlots: 10,
    features: ["Outdoor pool", "Kids area", "Showers available"],
    isIndoor: false,
    depth: "3ft - 8ft",
    lanes: 6,
    img: "https://images.unsplash.com/photo-1542729770-7a2e5c7b5a2f?w=600&auto=format&fit=crop&q=60"
  },
  {
    id: 4,
    name: "Elite Swim Center",
    location: "Jubilee Hills, Hyderabad",
    distance: "4.0 km",
    rating: 4.7,
    pricePerHour: 600,
    availableSlots: 6,
    features: ["Heated pool", "Jacuzzi", "Steam room"],
    isIndoor: true,
    depth: "4ft - 10ft",
    lanes: 8,
    img: "https://images.unsplash.com/photo-1563213126-a4273aed5b82?w=600&auto=format&fit=crop&q=60"
  },
  {
    id: 5,
    name: "Splash Indoor Pool",
    location: "Kondapur, Hyderabad",
    distance: "1.8 km",
    rating: 4.6,
    pricePerHour: 450,
    availableSlots: 7,
    features: ["Climate controlled", "Cafe", "Locker rooms"],
    isIndoor: true,
    depth: "3.5ft - 9ft",
    lanes: 6,
    img: "https://images.unsplash.com/photo-1558658862-77693bcc4e97?w=600&auto=format&fit=crop&q=60"
  },
  {
    id: 6,
    name: "AquaZone Sports Complex",
    location: "Financial District, Hyderabad",
    distance: "5.2 km",
    rating: 4.4,
    pricePerHour: 400,
    availableSlots: 12,
    features: ["Multi-sport facility", "Swimming lessons", "Gym nearby"],
    isIndoor: true,
    depth: "4ft - 11ft",
    lanes: 8,
    img: "https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=600&auto=format&fit=crop&q=60"
  }
];

export interface Academy {
  id: string;
  name: string;
  location: string;
  rating: number;
  totalCourts: number;
  sports: string[];
  members: number;
}

export const academies: Academy[] = [
  {
    id: "AC-001",
    name: "Elite Sports Academy",
    location: "Hitech City, Hyderabad",
    rating: 4.8,
    totalCourts: 8,
    sports: ["Cricket", "Badminton", "Tennis"],
    members: 324
  },
  {
    id: "AC-002",
    name: "Champions Sports Hub",
    location: "Gachibowli, Hyderabad",
    rating: 4.7,
    totalCourts: 12,
    sports: ["Football", "Basketball", "Volleyball"],
    members: 456
  },
  {
    id: "AC-003",
    name: "Pro Training Center",
    location: "Madhapur, Hyderabad",
    rating: 4.9,
    totalCourts: 6,
    sports: ["Tennis", "Badminton", "Table Tennis"],
    members: 278
  },
  {
    id: "AC-004",
    name: "Youth Sports Complex",
    location: "Jubilee Hills, Hyderabad",
    rating: 4.6,
    totalCourts: 10,
    sports: ["Cricket", "Football", "Basketball"],
    members: 512
  },
  {
    id: "AC-005",
    name: "Performance Academy",
    location: "Kondapur, Hyderabad",
    rating: 4.8,
    totalCourts: 7,
    sports: ["Swimming", "Badminton", "Hockey"],
    members: 389
  },
  {
    id: "AC-006",
    name: "Metropolitan Sports Club",
    location: "Financial District, Hyderabad",
    rating: 4.5,
    totalCourts: 9,
    sports: ["Cricket", "Tennis", "Volleyball"],
    members: 421
  }
];