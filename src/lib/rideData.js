// Sample ride data and vehicle types

export const VEHICLE_TYPES = [
  {
    id: 'economy',
    name: 'Economy',
    description: 'Affordable rides for everyday travel',
    basePrice: 50,
    perKm: 12,
    perMin: 2,
    capacity: 4,
    icon: '🚗',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2',
    features: ['AC', 'Music', 'GPS'],
    surgeMultiplier: 1.0
  },
  {
    id: 'premium',
    name: 'Premium',
    description: 'Comfortable sedans for a premium experience',
    basePrice: 80,
    perKm: 18,
    perMin: 3,
    capacity: 4,
    icon: '🚙',
    image: 'https://images.unsplash.com/photo-1563720360172-67b8f3dce741',
    features: ['AC', 'Premium Music', 'GPS', 'Water Bottles'],
    surgeMultiplier: 1.2
  },
  {
    id: 'suv',
    name: 'SUV',
    description: 'Spacious SUVs for group travel',
    basePrice: 120,
    perKm: 22,
    perMin: 4,
    capacity: 6,
    icon: '🚐',
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b',
    features: ['AC', 'Premium Music', 'GPS', 'Extra Space', 'Water Bottles'],
    surgeMultiplier: 1.3
  },
  {
    id: 'luxury',
    name: 'Luxury',
    description: 'High-end luxury vehicles',
    basePrice: 200,
    perKm: 35,
    perMin: 6,
    capacity: 4,
    icon: '🏎️',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e',
    features: ['AC', 'Premium Sound', 'GPS', 'Leather Seats', 'Refreshments', 'WiFi'],
    surgeMultiplier: 1.5
  },
  {
    id: 'bike',
    name: 'Bike',
    description: 'Quick and affordable bike rides',
    basePrice: 20,
    perKm: 8,
    perMin: 1,
    capacity: 1,
    icon: '🏍️',
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39',
    features: ['Helmet', 'Fast'],
    surgeMultiplier: 0.8
  },
  {
    id: 'auto',
    name: 'Auto',
    description: 'Traditional auto-rickshaw rides',
    basePrice: 30,
    perKm: 10,
    perMin: 1.5,
    capacity: 3,
    icon: '🛺',
    image: 'https://images.unsplash.com/photo-1581235720704-06d3acfcb36f',
    features: ['Open Air', 'Local Experience'],
    surgeMultiplier: 0.9
  },
  {
    id: 'green',
    name: 'Green',
    description: 'Eco-friendly electric vehicles',
    basePrice: 60,
    perKm: 14,
    perMin: 2.5,
    capacity: 4,
    icon: '🔋',
    image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7',
    features: ['Electric', 'Zero Emission', 'AC', 'GPS'],
    surgeMultiplier: 1.1,
    carbonNeutral: true
  },
  {
    id: 'pet',
    name: 'Pet Friendly',
    description: 'Rides that welcome your furry friends',
    basePrice: 70,
    perKm: 16,
    perMin: 3,
    capacity: 4,
    icon: '🐕',
    image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e',
    features: ['Pet Friendly', 'AC', 'GPS', 'Pet Seat Cover'],
    surgeMultiplier: 1.2
  },
  {
    id: 'women',
    name: 'Women Only',
    description: 'Safe rides with women drivers',
    basePrice: 60,
    perKm: 15,
    perMin: 2.5,
    capacity: 4,
    icon: '👩',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df',
    features: ['Women Driver', 'AC', 'GPS', 'Safety Verified'],
    surgeMultiplier: 1.1
  },
  {
    id: 'accessible',
    name: 'Accessible',
    description: 'Wheelchair accessible vehicles',
    basePrice: 100,
    perKm: 20,
    perMin: 4,
    capacity: 3,
    icon: '♿',
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837',
    features: ['Wheelchair Ramp', 'AC', 'GPS', 'Trained Driver'],
    surgeMultiplier: 1.3
  }
]

export const SAMPLE_DRIVERS = [
  {
    id: 'd1',
    name: 'Rajesh Kumar',
    rating: 4.8,
    trips: 1250,
    vehicleType: 'economy',
    vehicleNumber: 'DL 01 AB 1234',
    phone: '+91 98765 43210',
    avatar: 'https://ui-avatars.com/api/?name=Rajesh+Kumar&background=4caf50&color=fff',
    location: { lat: 28.6139, lng: 77.2090 },
    available: true,
    verified: true,
    languages: ['Hindi', 'English']
  },
  {
    id: 'd2',
    name: 'Priya Sharma',
    rating: 4.9,
    trips: 890,
    vehicleType: 'premium',
    vehicleNumber: 'MH 02 CD 5678',
    phone: '+91 98765 43211',
    avatar: 'https://ui-avatars.com/api/?name=Priya+Sharma&background=2196f3&color=fff',
    location: { lat: 19.0760, lng: 72.8777 },
    available: true,
    verified: true,
    languages: ['Hindi', 'English', 'Marathi']
  },
  {
    id: 'd3',
    name: 'Mohammed Ali',
    rating: 4.7,
    trips: 2100,
    vehicleType: 'suv',
    vehicleNumber: 'KA 03 EF 9012',
    phone: '+91 98765 43212',
    avatar: 'https://ui-avatars.com/api/?name=Mohammed+Ali&background=ff9800&color=fff',
    location: { lat: 12.9716, lng: 77.5946 },
    available: true,
    verified: true,
    languages: ['English', 'Kannada', 'Hindi']
  }
]

export const POPULAR_LOCATIONS = [
  { name: 'Airport', lat: 28.5562, lng: 77.1000, type: 'airport' },
  { name: 'Railway Station', lat: 28.6431, lng: 77.2197, type: 'station' },
  { name: 'Shopping Mall', lat: 28.5494, lng: 77.2501, type: 'mall' },
  { name: 'Hospital', lat: 28.6289, lng: 77.2065, type: 'hospital' },
  { name: 'Tech Park', lat: 12.9352, lng: 77.6245, type: 'office' }
]

export const PROMO_CODES = [
  { code: 'FIRST50', discount: 50, type: 'flat', minAmount: 100, description: 'Flat ₹50 off on first ride' },
  { code: 'SAVE20', discount: 20, type: 'percentage', minAmount: 200, description: '20% off up to ₹100' },
  { code: 'WEEKEND', discount: 30, type: 'percentage', minAmount: 150, description: '30% off on weekends' },
  { code: 'GREEN10', discount: 10, type: 'percentage', vehicleType: 'green', description: '10% off on green rides' }
]

export const RIDE_STATUSES = {
  SEARCHING: 'searching',
  ACCEPTED: 'accepted',
  ARRIVING: 'arriving',
  STARTED: 'started',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled'
}

export const PAYMENT_METHODS = [
  { id: 'cash', name: 'Cash', icon: '💵', enabled: true },
  { id: 'card', name: 'Credit/Debit Card', icon: '💳', enabled: true },
  { id: 'wallet', name: 'Digital Wallet', icon: '👛', enabled: true },
  { id: 'upi', name: 'UPI', icon: '📱', enabled: true },
  { id: 'crypto', name: 'Cryptocurrency', icon: '₿', enabled: false }
]
