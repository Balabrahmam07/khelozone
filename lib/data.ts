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






export var sports = [
  {n:"Cricket",      e:"🏏", img:"https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=280&h=160&fit=crop&auto=format"},
  {n:"Badminton",    e:"🏸", img:"https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=280&h=160&fit=crop&auto=format"},
  {n:"Football",     e:"⚽", img:"https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=280&h=160&fit=crop&auto=format"},
  {n:"Tennis",       e:"🎾", img:"https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=280&h=160&fit=crop&auto=format"},
  {n:"Swimming",     e:"🏊", img:"https://images.unsplash.com/photo-1530549387789-4c1017266635?w=280&h=160&fit=crop&auto=format"},
  {n:"Basketball",   e:"🏀", img:"https://images.unsplash.com/photo-1546519638-68e109498ffc?w=280&h=160&fit=crop&auto=format"},
  {n:"Volleyball",   e:"🏐", img:"https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=280&h=160&fit=crop&auto=format"},
  // {n:"Kabaddi",      e:"🤼", img:"https://images.unsplash.com/photo-1540747913346-19212a4f89f6?w=280&h=160&fit=crop&auto=format"},
  {n:"Hockey",       e:"🏑", img:"https://images.unsplash.com/photo-1580692475446-c2fabbbbf835?w=280&h=160&fit=crop&auto=format"},
  {n:"Table Tennis", e:"🏓", img:"https://images.unsplash.com/photo-1534158914592-062992fbe900?w=280&h=160&fit=crop&auto=format"},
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
  { name: "Smash Badminton Hub",   sport: "Badminton",  dist: "1.2 km", rating: "4.8", price: "₹350/hr", slots: 4, tag: "Popular",   tagColor: "#16a34a", img: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=320&h=180&fit=crop&auto=format" },
  { name: "Green Turf Football",   sport: "Football",   dist: "2.1 km", rating: "4.6", price: "₹800/hr", slots: 2, tag: "Few Slots", tagColor: "#dc2626", img: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=320&h=180&fit=crop&auto=format" },
  { name: "CourtKing Tennis",      sport: "Tennis",     dist: "2.4 km", rating: "4.7", price: "₹400/hr", slots: 6, tag: "Top Rated", tagColor: "#2563eb", img: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=320&h=180&fit=crop&auto=format" },
  { name: "KreedaBox Cricket",     sport: "Cricket",    dist: "3.0 km", rating: "4.5", price: "₹600/hr", slots: 3, tag: "",          tagColor: "",        img: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=320&h=180&fit=crop&auto=format" },
  { name: "AquaPro Swimming Club", sport: "Swimming",   dist: "3.5 km", rating: "4.9", price: "₹500/hr", slots: 8, tag: "Top Rated", tagColor: "#2563eb", img: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=320&h=180&fit=crop&auto=format" },
  { name: "Slam Dunk Basketball",  sport: "Basketball", dist: "4.0 km", rating: "4.4", price: "₹450/hr", slots: 5, tag: "",          tagColor: "",        img: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=320&h=180&fit=crop&auto=format" },
  { name: "AcePlay Volleyball",    sport: "Volleyball", dist: "4.8 km", rating: "4.3", price: "₹300/hr", slots: 7, tag: "New",       tagColor: "#7c3aed", img: "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=320&h=180&fit=crop&auto=format" },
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
  { q: "Which cities is KheloZone live in?", a: "Currently live in Hyderabad, Bengaluru, Chennai, Mumbai, and Pune. New cities launch every quarter — sign up to get notified when we reach yours." },
  { q: "How do academy earnings work?",      a: "Weekly bank settlements straight to your registered account. Every transaction is tracked in real time on your academy earnings dashboard." },
];
