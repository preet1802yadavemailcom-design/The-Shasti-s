import type { BusinessInfo, AmenityItem, GalleryPhoto, BookingFormData } from '../types';


export const BUSINESS_INFO: BusinessInfo = {
  brand: "The Shasti's Dormitory",
  tagline: "A comfortable, welcoming base in the heart of Shillong.",
  address: {
    street: "Thana Road",
    landmark: "Near Sadar Police Station",
    area: "Police Bazar",
    city: "Shillong",
    state: "Meghalaya",
    pincode: "793001",
    fullFormatted: "Thana Road, Near Sadar Police Station, Police Bazar, Shillong, Meghalaya 793001"
  },
  phone: "+91 99573 94551",
  phoneRaw: "+919957394551",
  whatsapp: "+91 99573 94551",
  whatsappRaw: "919957394551",
  pricePerNight: 500,
  checkIn: "Anytime",
  checkOut: "11:00 AM",
  accommodationType: "Co-ed dormitory",
  targetGuests: [
    "Solo Travellers",
    "Group Travellers",
    "Tourists & Backpackers",
    "Students",
    "Working Professionals"
  ],
  googleMapsEmbedUrl: "https://maps.google.com/maps?q=The+Shasti's+Dormitory,+Thana+Road,+Near+Sadar+Police+Station,+Police+Bazar,+Shillong,+Meghalaya+793001&t=&z=16&ie=UTF8&iwloc=&output=embed",
  googleMapsDirectionsUrl: "https://www.google.com/maps/dir/?api=1&destination=The+Shasti's+Dormitory,+Thana+Road,+Near+Sadar+Police+Station,+Police+Bazar,+Shillong,+Meghalaya+793001"
};

export const AMENITIES: AmenityItem[] = [
  {
    id: 'security',
    number: '01',
    title: '24/7 Security',
    description: 'Round-the-clock on-site personnel and secure front entry ensuring total peace of mind for every traveller.',
    iconName: 'ShieldCheck',
    badge: 'Round-the-clock'
  },
  {
    id: 'curtains',
    number: '02',
    title: 'Privacy Curtains',
    description: 'Full-coverage blackout privacy curtains on every individual bunk bed, giving you personal sanctuary and peaceful sleep.',
    iconName: 'Sparkles',
    badge: 'Every Bunk'
  },
  {
    id: 'shower',
    number: '03',
    title: 'Hot Showers',
    description: 'Reliable steaming hot water available to warm you up after exploring misty Shillong and rainy Meghalaya days.',
    iconName: 'Flame',
    badge: 'Steaming Hot'
  },
  {
    id: 'wifi',
    number: '04',
    title: 'High-Speed Wi-Fi',
    description: 'Fast, seamless wireless internet throughout the dormitory for remote workers, itinerary planning, and streaming.',
    iconName: 'Wifi',
    badge: 'Fast & Stable'
  },
  {
    id: 'parking',
    number: '05',
    title: 'Parking Access',
    description: 'Rare and convenient parking facility right in the bustling heart of central Police Bazar for vehicles and bikes.',
    iconName: 'Car',
    badge: 'On-site'
  },
  {
    id: 'location',
    number: '06',
    title: 'Prime Police Bazar Location',
    description: 'Located on Thana Road right near Sadar Police Station, putting Shillong market, cafes, and taxi stands within footsteps.',
    iconName: 'MapPin',
    badge: 'Heart of Shillong'
  }
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'dorm-main',
    title: 'Comfortable Bunk Sanctuaries',
    category: 'Bunks & Privacy',
    caption: 'Thoughtfully constructed wooden bunks fitted with personal privacy curtains, fresh linens, and individual reading lamps.',
    src: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=80',
    alt: 'Dormitory bunk beds with clean bedding and privacy curtains',
    spanClass: 'md:col-span-2 md:row-span-2',
    tag: 'Dormitory'
  },
  {
    id: 'shillong-mist',
    title: 'Misty Shillong Hills',
    category: 'Shillong Experience',
    caption: 'The atmospheric pine ridges and dramatic clouds of Meghalaya, right on your doorstep.',
    src: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    alt: 'Misty pine forest landscape of Shillong Meghalaya',
    spanClass: 'md:col-span-1 md:row-span-1',
    tag: 'Landscape'
  },
  {
    id: 'privacy-detail',
    title: 'Personal Privacy & Comfort',
    category: 'Bunks & Privacy',
    caption: 'Every bed is equipped with personal privacy curtains so solo and group travellers feel right at home.',
    src: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
    alt: 'Clean bedding with privacy curtain closed for peaceful rest',
    spanClass: 'md:col-span-1 md:row-span-1',
    tag: 'Comfort'
  },
  {
    id: 'hot-showers',
    title: 'Steaming Hot Water',
    category: 'Comforts',
    caption: 'Clean, well-kept shower rooms with continuous hot water to refresh after Meghalaya hikes.',
    src: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
    alt: 'Clean modern shower facility with hot water',
    spanClass: 'md:col-span-1 md:row-span-1',
    tag: 'Bathroom'
  },
  {
    id: 'police-bazar',
    title: 'Police Bazar Everyday Energy',
    category: 'Shillong Experience',
    caption: 'Vibrant street scenes, authentic Khasi eateries, and bustling markets moments from Thana Road.',
    src: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80',
    alt: 'Evening street ambience in a mountain town market',
    spanClass: 'md:col-span-2 md:row-span-1',
    tag: 'Police Bazar'
  }
];

export function generateWhatsAppBookingUrl(data: BookingFormData): string {
  const lines = [
    "Hello The Shasti's Dormitory 👋",
    "",
    "I'd like to request a booking.",
    "",
    `Name: ${data.fullName.trim()}`,
    `Phone: ${data.phone.trim()}`,
    `Check-in: ${data.checkInDate}`,
    `Check-out: ${data.checkOutDate}`,
    `Guests: ${data.guests}`
  ];

  if (data.message && data.message.trim().length > 0) {
    lines.push("");
    lines.push("Additional message:");
    lines.push(data.message.trim());
  }

  lines.push("");
  lines.push("Please confirm availability.");

  const messageText = lines.join('\n');
  return `https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${encodeURIComponent(messageText)}`;
}

export function generateQuickWhatsAppUrl(): string {
  const text = "Hello The Shasti's Dormitory 👋\n\nI'd like to inquire about dormitory bed availability in Police Bazar.";
  return `https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${encodeURIComponent(text)}`;
}
