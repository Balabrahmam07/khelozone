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
  // {n:"Kabaddi",      e:"🤼", img:"https://images.unsplash.com/photo-1540747913346-19212a4f89f6?w=280&h=160&fit=crop&auto=format"},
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
  { name: "Smash Badminton Hub",   sport: "Badminton",  dist: "1.2 km", rating: "4.8", price: "₹350/hr", slots: 4, tag: "Popular",   tagColor: "#16a34a", img: "https://media.istockphoto.com/id/1047166634/photo/view-of-the-sports-playground-in-the-park-with-artificial-grass-and-a-stretched-net-on-a.jpg?s=612x612&w=0&k=20&c=2dOohrqkZOnOv2nqYOsgmRlKDp9NGcoOy4pYMf9W7M4=" },
  { name: "Green Turf Football",   sport: "Football",   dist: "2.1 km", rating: "4.6", price: "₹800/hr", slots: 2, tag: "Few Slots", tagColor: "#dc2626", img: "https://media.istockphoto.com/id/520999573/photo/indoor-soccer-football-field.jpg?s=612x612&w=0&k=20&c=X2PinGm51YPcqCAFCqDh7GvJxoG2WnJ19aadfRYk2dI=" },
  { name: "CourtKing Tennis",      sport: "Tennis",     dist: "2.4 km", rating: "4.7", price: "₹400/hr", slots: 6, tag: "Top Rated", tagColor: "#2563eb", img: "https://media.istockphoto.com/id/157427238/photo/tennis-hard-court.jpg?s=612x612&w=0&k=20&c=Y6gVG4eh5L2z9Pf7cjKl_bYRVAKDn1jRfS1F2ZErglE=" },
  { name: "KreedaBox Cricket",     sport: "Cricket",    dist: "3.0 km", rating: "4.5", price: "₹600/hr", slots: 3, tag: "",          tagColor: "",        img: "https://media.istockphoto.com/id/831979510/photo/a-cricket-pratice-net-on-green-grass-in-melbourne-victoria-australia.jpg?s=612x612&w=0&k=20&c=3DBw3Se2v2i2FXxpAJgmA7wGd0wuZGeNPh9rnaUmOnI=" },
  { name: "AquaPro Swimming Club", sport: "Swimming",   dist: "3.5 km", rating: "4.9", price: "₹500/hr", slots: 8, tag: "Top Rated", tagColor: "#2563eb", img: "https://images.unsplash.com/photo-1558658862-77693bcc4e97?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aW5kb29yJTIwc3dpbW1pbmclMjBwb29sfGVufDB8fDB8fHww" },
  { name: "Slam Dunk Basketball",  sport: "Basketball", dist: "4.0 km", rating: "4.4", price: "₹450/hr", slots: 5, tag: "",          tagColor: "",        img: "https://media.istockphoto.com/id/2245174740/photo/outdoor-public-basket-ball-court-near-residential-area.webp?a=1&b=1&s=612x612&w=0&k=20&c=ZgR4JPElG2qBUIL5sqToeRSiov2E4GtpoBWnbwWlcIg=" },
  { name: "AcePlay Volleyball",    sport: "Volleyball", dist: "4.8 km", rating: "4.3", price: "₹300/hr", slots: 7, tag: "New",       tagColor: "#7c3aed", img: "https://media.istockphoto.com/id/2170415813/photo/an-outdoor-volleyball-court-with-a-blue-surface-and-a-metal-fence-in-the-city-park.jpg?s=612x612&w=0&k=20&c=8LxzeJ7RdUNQ3RpzYgGr_89C0luo06i-d-tOw6Wymq4=" },
];

// export const features = [
//   { icon: "📍", title: "Near Me Search",        desc: "Find courts and academies closest to you using live location with real-time slot availability." },
//   { icon: "⚡", title: "Instant Booking",       desc: "Reserve a slot in under 30 seconds. No calls, no waiting lists, no friction whatsoever." },
//   { icon: "💳", title: "Secure Payments",       desc: "Pay via UPI, credit card, or your KheloZone wallet. Cancellation refunds are fully automated." },
//   { icon: "📊", title: "Academy Dashboard",     desc: "Manage courts, time slots, earnings and player reviews — all from one clean panel." },
//   { icon: "🔔", title: "Smart Reminders",       desc: "Automated SMS and push reminders before every slot so you never miss a game." },
//   { icon: "🏆", title: "Tournaments & Leagues", desc: "Discover local tournaments, register teams, climb leaderboards, and earn sport rewards." },
// ];

export const testimonials = [
  { initials: "AK", bg: "#dcfce7", fg: "#15803d", name: "Aditya Kumar",  role: "Cricket Player",       text: "KheloZone made booking a cricket pitch effortless. Found a ground 2 km away in minutes and confirmed instantly. Total game-changer!" },
  { initials: "PN", bg: "#dbeafe", fg: "#1d4ed8", name: "Priya Nair",    role: "Badminton Enthusiast", text: "I play 4 times a week. KheloZone saved me countless calls to academies. Instant confirmation and digital receipts — absolutely love it." },
  { initials: "RM", bg: "#fef9c3", fg: "#92400e", name: "Rahul Mehta",   role: "Academy Owner",        text: "Registering my academy was a breeze. The slot manager dashboard is intuitive and the earnings reports are spot on. Highly recommend!" },
  { initials: "SR", bg: "#fee2e2", fg: "#991b1b", name: "Sneha Reddy",   role: "Football Coach",       text: "Managing 20+ daily coaching bookings used to be chaos. KheloZone handles everything from a single clean panel. Can't imagine going back." },
  { initials: "VS", bg: "#ede9fe", fg: "#4c1d95", name: "Vikram Singh",  role: "Tennis Player",        text: "The Near Me filter is genius. I travel constantly and always find a great court wherever I land. Ratings are consistently accurate." },
  { initials: "KR", bg: "#ccfbf1", fg: "#0f766e", name: "Kavitha Rao",   role: "Swimming Coach",       text: "Our academy saw 3× more bookings after listing on KheloZone. It connects us with genuinely passionate players who actually show up." },
];

export const faqs = [
  { q: "How do I book a sports court?",      a: "Create a player account, use Near Me to find courts, select a date and time slot, then pay securely. Confirmation arrives instantly via SMS and email." },
  { q: "How do I register my academy?",      a: "Click 'Register Academy', complete your academy profile, upload court photos, set your slot schedule and pricing. Our team verifies and goes live within 24 hours." },
  { q: "Which sports are supported?",        a: "Cricket, Badminton, Football, Tennis, Swimming, Basketball, Volleyball, Kabaddi, Hockey, Table Tennis — with more being added every month." },
  { q: "Can I cancel or reschedule?",        a: "Free cancellation up to 4 hours before your slot — refunded straight to your wallet. Rescheduling is free up to 2 hours before. Late cancellations incur a 50% fee." },
  { q: "Which cities is KheloZone live in?", a: "Currently live in Hyderabad, sign up to get notified when we reach yours." },
  // { q: "How do academy earnings work?",      a: "Weekly bank settlements straight to your registered account. Every transaction is tracked in real time on your academy earnings dashboard." },
];
