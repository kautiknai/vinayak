export const STYLISTS = [
  {
    id: 'stylist-1',
    name: 'Rajesh',
    role: 'Master Barber',
    experience: '8+ years',
    rating: 4.9,
    specialties: ['Classic Cuts', 'Fades', 'Hot Towel Shave'],
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
  },
  {
    id: 'stylist-2',
    name: 'Vicky',
    role: 'Hair Color Expert',
    experience: '6+ years',
    rating: 4.8,
    specialties: ['Hair Coloring', 'Highlights', 'Balayage'],
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200',
  },
  {
    id: 'stylist-3',
    name: 'Amit',
    role: 'Beard Specialist',
    experience: '5+ years',
    rating: 4.9,
    specialties: ['Beard Sculpting', 'Beard Coloring', 'Royal Shave'],
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
  },
] as const;

export interface ServiceItem {
  id: string;
  name: string;
  price: number;
  duration: string;
  description: string;
  category: string;
}

export const SERVICES: ServiceItem[] = [
  { id: 's1', name: 'Classic Haircut', price: 200, duration: '30 min', description: 'Traditional precision haircut with styling', category: 'Haircuts' },
  { id: 's2', name: 'Premium Haircut', price: 350, duration: '45 min', description: 'Luxury cut with wash, massage & styling', category: 'Haircuts' },
  { id: 's3', name: 'Kids Haircut', price: 150, duration: '20 min', description: 'Gentle styling for young gentlemen', category: 'Haircuts' },
  { id: 's4', name: 'Fade & Taper', price: 300, duration: '40 min', description: 'Modern fade with clean taper finish', category: 'Haircuts' },
  { id: 's5', name: 'Beard Trim', price: 100, duration: '15 min', description: 'Shape and trim your beard to perfection', category: 'Beard Grooming' },
  { id: 's6', name: 'Royal Shave', price: 200, duration: '30 min', description: 'Hot towel shave with premium products', category: 'Beard Grooming' },
  { id: 's7', name: 'Beard Color', price: 250, duration: '35 min', description: 'Natural-looking beard coloring', category: 'Beard Grooming' },
  { id: 's8', name: 'Beard Sculpting', price: 300, duration: '40 min', description: 'Detailed beard design and shaping', category: 'Beard Grooming' },
  { id: 's9', name: 'Royal Combo', price: 450, duration: '60 min', description: 'Haircut + Beard Trim + Face Wash', category: 'Royal Combo Packs' },
  { id: 's10', name: 'King\'s Package', price: 700, duration: '90 min', description: 'Premium cut + Royal shave + Hair spa', category: 'Royal Combo Packs' },
  { id: 's11', name: 'Groom\'s Special', price: 1500, duration: '120 min', description: 'Complete grooming for special occasions', category: 'Royal Combo Packs' },
  { id: 's12', name: 'Hair Spa', price: 500, duration: '45 min', description: 'Deep conditioning spa treatment', category: 'Hair Spa & Treatments' },
  { id: 's13', name: 'Keratin Treatment', price: 2000, duration: '90 min', description: 'Professional keratin smoothing', category: 'Hair Spa & Treatments' },
  { id: 's14', name: 'Hair Color', price: 800, duration: '60 min', description: 'Premium hair coloring service', category: 'Hair Spa & Treatments' },
  { id: 's15', name: 'Dandruff Treatment', price: 400, duration: '40 min', description: 'Medicated scalp treatment', category: 'Hair Spa & Treatments' },
  { id: 's16', name: 'Hair Botox', price: 3000, duration: '150 min', description: 'Premium hair restoration therapy', category: 'Hair Spa & Treatments' },
  { id: 's17', name: 'Nano Plasting', price: 3500, duration: '180 min', description: 'Advanced nano-technology hair smoothing & repair', category: 'Hair Spa & Treatments' },
];

export const SERVICE_CATEGORIES = ['Haircuts', 'Beard Grooming', 'Royal Combo Packs', 'Hair Spa & Treatments'] as const;

export const TIME_SLOTS = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
  '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM',
  '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM',
  '05:00 PM', '05:30 PM', '06:00 PM', '06:30 PM',
  '07:00 PM', '07:30 PM', '08:00 PM', '08:30 PM',
] as const;

export const LOYALTY_TIERS = [
  { name: 'Bronze', minPoints: 0, color: '#CD7F32', perks: ['5% off on all services'] },
  { name: 'Silver', minPoints: 500, color: '#C0C0C0', perks: ['10% off on all services', 'Free beard trim every month'] },
  { name: 'Gold', minPoints: 1500, color: '#FFD700', perks: ['15% off on all services', 'Free hair spa quarterly', 'Priority booking'] },
  { name: 'Platinum', minPoints: 3000, color: '#E5E4E2', perks: ['20% off on all services', 'Free monthly combo', 'VIP lounge access', 'Birthday special'] },
] as const;

export const PAYMENT_METHODS = [
  { id: 'upi', name: 'UPI', icon: 'phone-portrait-outline' },
  { id: 'card', name: 'Credit/Debit Card', icon: 'card-outline' },
  { id: 'apple', name: 'Apple Pay', icon: 'logo-apple' },
  { id: 'google', name: 'Google Pay', icon: 'logo-google' },
] as const;

export const TIP_OPTIONS = [0, 10, 20, 50, 100] as const;
