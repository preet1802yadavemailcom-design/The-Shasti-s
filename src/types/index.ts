export interface BusinessInfo {
  brand: string;
  tagline: string;
  address: {
    street: string;
    landmark: string;
    area: string;
    city: string;
    state: string;
    pincode: string;
    fullFormatted: string;
  };
  phone: string;
  phoneRaw: string;
  whatsapp: string;
  whatsappRaw: string;
  pricePerNight: number;
  checkIn: string;
  checkOut: string;
  accommodationType: string;
  targetGuests: string[];
  googleMapsEmbedUrl: string;
  googleMapsDirectionsUrl: string;
}

export interface AmenityItem {
  id: string;
  number: string;
  title: string;
  description: string;
  iconName: string;
  badge?: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'Dormitory' | 'Bunks & Privacy' | 'Shillong Experience' | 'Comforts';
  caption: string;
  src: string;
  alt: string;
  spanClass: string;
  tag: string;
  fallbackColor?: string;
}

export interface BookingFormData {
  fullName: string;
  phone: string;
  checkInDate: string;
  checkOutDate: string;
  guests: number;
  message: string;
}
