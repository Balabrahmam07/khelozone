import {
  Activity,
  BadgeCheck,
  BarChart3,
  Building2,
  CalendarDays,
  CreditCard,
  DollarSign,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  UserCog,
  Users,
} from 'lucide-react';
import { academies, courts, sports } from './data';

export type Venue = {
  id: string;
  name: string;
  sport: string;
  area: string;
  location: string;
  dist: string;
  distanceKm: number;
  rating: number;
  price: number;
  slots: number;
  tag: string;
  tagColor: string;
  img: string;
  features: string[];
};

export type AcademyShowcase = {
  id: string | number;
  name: string;
  location: string;
  rating: number;
  totalCourts: number;
  sports: string[];
  members: number;
  image: string;
  summary: string;
};

export const venueCatalog: Venue[] = courts.map((court, index) => {
  const numericPrice = Number(court.price.replace(/[^\d]/g, '')) || 0;
  const distanceKm = Number(court.dist.replace(/[^\d.]/g, '')) || 0;
  const rating = Number(court.rating) || 0;
  const area = [
    'Hitech City',
    'Gachibowli',
    'Madhapur',
    'Jubilee Hills',
    'Kondapur',
    'Financial District',
  ][index % 6];

  return {
    id: `VENUE-${String(index + 1).padStart(3, '0')}`,
    name: court.name,
    sport: court.sport,
    area,
    location: `${area}, Hyderabad`,
    dist: court.dist,
    distanceKm,
    rating,
    price: numericPrice,
    slots: court.slots,
    tag: court.tag || 'Open Today',
    tagColor: court.tagColor || '#0f766e',
    img: court.img,
    features: [
      `${court.slots} live slots`,
      rating >= 4.8 ? 'Top-rated venue' : 'Trusted venue',
      numericPrice <= 400 ? 'Value pricing' : 'Premium amenities',
    ],
  };
});

export const sportCatalog = sports.map((sport, index) => ({
  id: `SPORT-${index + 1}`,
  name: sport.n,
  image: sport.img,
  venues: venueCatalog.filter((venue) => venue.sport === sport.n).length,
}));

export const academyShowcase: AcademyShowcase[] = academies.map((academy, index) => ({
  id: academy.id,
  name: academy.name,
  location: academy.location,
  rating: academy.rating,
  totalCourts: academy.totalCourts,
  sports: academy.sports,
  members: academy.members,
  image: [
    'https://images.unsplash.com/photo-1547347298-4074fc3086f0?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1518604666860-9ed391f76460?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=1200&q=80',
  ][index % 6],
  summary: `${academy.totalCourts} playing surfaces across ${academy.sports.length} sports with structured coaching and open play access.`,
}));

export const tournamentCatalog = [
  {
    id: 'TRN-001',
    name: 'Hyderabad Weekend Cricket League',
    sport: 'Cricket',
    venue: 'Cricket Galaxy',
    date: '18 Apr 2026',
    format: '16 teams',
    prizePool: 75000,
    fee: 2500,
    skill: 'Intermediate to Advanced',
    image:
      'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'TRN-002',
    name: 'Badminton Night Championship',
    sport: 'Badminton',
    venue: 'Elite Badminton Arena',
    date: '26 Apr 2026',
    format: 'Singles and doubles',
    prizePool: 40000,
    fee: 1200,
    skill: 'Open category',
    image:
      'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'TRN-003',
    name: 'City Football Floodlight Cup',
    sport: 'Football',
    venue: 'Goal Masters Arena',
    date: '02 May 2026',
    format: '8 teams',
    prizePool: 90000,
    fee: 3500,
    skill: 'Club teams',
    image:
      'https://images.unsplash.com/photo-1570498839593-e565b39455fc?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'TRN-004',
    name: 'Tennis Ladder Masters',
    sport: 'Tennis',
    venue: 'CourtKing Tennis',
    date: '09 May 2026',
    format: '24 players',
    prizePool: 55000,
    fee: 1800,
    skill: 'Ranked amateurs',
    image:
      'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=1200&q=80',
  },
];

export const adminUsersSeed = [
  { id: 'USR001', name: 'Raj Kumar', email: 'raj@example.com', phone: '+91 9876543210', type: 'player', city: 'Hyderabad', joinDate: '15 Jan 2026', bookings: 12, totalSpent: 4800, status: 'active', verified: true },
  { id: 'USR002', name: 'Priya Singh', email: 'priya@example.com', phone: '+91 9876543211', type: 'player', city: 'Bengaluru', joinDate: '21 Jan 2026', bookings: 24, totalSpent: 7680, status: 'active', verified: true },
  { id: 'USR003', name: 'Academy Pro Zone', email: 'academy@prozone.com', phone: '+91 9876543212', type: 'academy', city: 'Mumbai', joinDate: '10 Feb 2026', bookings: 156, totalSpent: 62400, status: 'review', verified: false },
  { id: 'USR004', name: 'Arjun Patel', email: 'arjun@example.com', phone: '+91 9876543213', type: 'player', city: 'Hyderabad', joinDate: '01 Mar 2026', bookings: 8, totalSpent: 3200, status: 'suspended', verified: true },
  { id: 'USR005', name: 'Sports Hub Elite', email: 'hub@elite.com', phone: '+91 9876543214', type: 'academy', city: 'Delhi', joinDate: '03 Mar 2026', bookings: 45, totalSpent: 18000, status: 'active', verified: true },
];

export const adminBookingsSeed = [
  { id: 'BK001', userName: 'Raj Kumar', email: 'raj@example.com', phone: '+91 9876543210', sport: 'Badminton', date: '12 Apr 2026', time: '10:00 AM - 11:00 AM', court: 'Elite Badminton Arena', amount: 400, players: 2, status: 'completed' },
  { id: 'BK002', userName: 'Priya Singh', email: 'priya@example.com', phone: '+91 9876543211', sport: 'Tennis', date: '14 Apr 2026', time: '6:00 PM - 7:00 PM', court: 'CourtKing Tennis', amount: 450, players: 2, status: 'pending' },
  { id: 'BK003', userName: 'Arjun Patel', email: 'arjun@example.com', phone: '+91 9876543212', sport: 'Football', date: '14 Apr 2026', time: '8:00 PM - 9:00 PM', court: 'Goal Masters Arena', amount: 1000, players: 10, status: 'pending' },
  { id: 'BK004', userName: 'Neha Sharma', email: 'neha@example.com', phone: '+91 9876543213', sport: 'Basketball', date: '11 Apr 2026', time: '7:00 PM - 8:00 PM', court: 'Hoops Heaven', amount: 500, players: 6, status: 'cancelled' },
];

export const adminApprovalsSeed = [
  { id: 'ACC001', name: 'Academy Pro Zone', owner: 'Vikram Sharma', email: 'vikram@prozone.com', location: 'Hyderabad, Telangana', courts: 8, sports: ['Badminton', 'Tennis', 'Pickleball'], submittedOn: '08 Apr 2026', documents: ['GST', 'Trade License', 'Insurance'] },
  { id: 'ACC002', name: 'Game Court Facilities', owner: 'Arjun Patel', email: 'arjun@gamecourt.com', location: 'Bengaluru, Karnataka', courts: 10, sports: ['Basketball', 'Squash', 'Badminton'], submittedOn: '09 Apr 2026', documents: ['GST', 'License', 'Fire NOC'] },
  { id: 'ACC003', name: 'Sports Hub Elite', owner: 'Priya Nair', email: 'priya@hubelite.com', location: 'Mumbai, Maharashtra', courts: 6, sports: ['Cricket', 'Football', 'Volleyball'], submittedOn: '10 Apr 2026', documents: ['GST', 'License'] },
];

export const adminSummaryCards = [
  { icon: Activity, label: 'Operations', value: '94%', hint: 'Successful booking fulfillment', tone: 'blue' as const },
  { icon: Users, label: 'Active players', value: '12.4k', hint: 'Across Hyderabad and nearby cities', tone: 'green' as const },
  { icon: DollarSign, label: 'Monthly GMV', value: 'Rs 8.4L', hint: 'Net of cancellations and refunds', tone: 'amber' as const },
  { icon: Building2, label: 'Live academies', value: '186', hint: '22 awaiting verification', tone: 'violet' as const },
];

export const adminQuickLinks = [
  { href: '/admin/analytics', icon: BarChart3, title: 'Analytics', text: 'Engagement, revenue, and demand patterns.' },
  { href: '/admin/bookings', icon: CalendarDays, title: 'Bookings', text: 'Review live booking traffic and interventions.' },
  { href: '/admin/users', icon: UserCog, title: 'Users', text: 'Investigate accounts, suspensions, and edits.' },
  { href: '/admin/approvals', icon: ShieldCheck, title: 'Approvals', text: 'Verify new facilities and launch readiness.' },
  { href: '/admin/academies', icon: Building2, title: 'Academies', text: 'Track venues, inventory, and service quality.' },
  { href: '/admin/billings', icon: CreditCard, title: 'Billings', text: 'Settlements, commissions, and payout cycles.' },
];

export const academyOverviewMetrics = [
  { icon: DollarSign, label: 'Monthly revenue', value: 'Rs 4,52,000', hint: '18% above last month', tone: 'green' as const },
  { icon: CalendarDays, label: 'Monthly bookings', value: '842', hint: '61 bookings in the next 3 days', tone: 'blue' as const },
  { icon: Users, label: 'Active players', value: '324', hint: '92 repeat customers', tone: 'violet' as const },
  { icon: Trophy, label: 'Venue rating', value: '4.8 / 5', hint: 'Top 10% in Hyderabad', tone: 'amber' as const },
];

export const academyOperationalCards = [
  { icon: Sparkles, label: 'Peak utilization', value: '87%', hint: 'Weekend evenings are nearly sold out' },
  { icon: BadgeCheck, label: 'Verified academy', value: 'All documents current', hint: 'Renewal due in September 2026' },
  { icon: Target, label: 'Conversion goal', value: '12 more memberships', hint: 'To hit the monthly retention target' },
];

export function formatCurrency(value: number) {
  return `Rs ${value.toLocaleString('en-IN')}`;
}

export function buildBookingUrl(venue: Venue) {
  return `/booking?court=${encodeURIComponent(venue.name)}&slots=${encodeURIComponent(
    '6:00 PM - 7:00 PM'
  )}&slotCount=1&pricePerHour=${encodeURIComponent(`Rs ${venue.price}/hr`)}&totalPrice=${venue.price}`;
}
