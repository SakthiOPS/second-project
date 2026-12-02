export const RESIDENCY_INFO = {
  name: "PRS 5 RESIDENCY",
  tamilName: "பி.ஆர்.எஸ் 5 ரெசிடென்சி",
  locationName: "TIRUVARUR",
  tamilLocation: "திருவாரூர்",
  tagline: "Your Comfortable Stay in Tiruvarur",
  subTagline: "Comfortable Stay • Clean Rooms • Quality Service",
  motto: "Stay • Dine • Enjoy",
  address: "No. 5, Kamalalayam West Bank, Tiruvarur, Tamil Nadu - 610001",
  landmark: "Directly facing the historic Kamalalayam Temple Tank (West Bank), walking distance to Sri Thyagarajaswamy Temple",
  checkInOutPolicy: "24 Hours Check-in to Check-out",
  phoneNumbers: [
    { label: "Booking & Enquiry 1", number: "9655585515" },
    { label: "Booking & Enquiry 2", number: "9629507481" },
    { label: "Booking & Enquiry 3", number: "8825757336" },
    { label: "Booking & Enquiry 4", number: "9080895115" },
    { label: "Booking & Enquiry 5", number: "9080403051" },
  ],
  whatsappNumber: "9865167038",
  whatsappUrl: "https://wa.me/919655585515?text=Hello%20PRS%205%20Residency,%20I%20would%20like%20to%20enquire%20about%20room%20booking.",
  facilities: [
    {
      title: "AC & Non-AC Rooms",
      desc: "Well-ventilated Non-AC rooms and silent climate-controlled AC rooms for your comfort.",
      image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
      badge: "Climate Controlled"
    },
    {
      title: "Single Cot & Double Cot Rooms",
      desc: "Spacious bedding options with single cot and double cot setups with fresh clean linen.",
      image: "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=800&q=80",
      badge: "Comfort Bedding"
    },
    {
      title: "Deluxe Rooms",
      desc: "Spacious premium deluxe rooms offering highest comfort, great interiors and lake views.",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
      badge: "Luxury Stay"
    },
    {
      title: "All Essential Facilities Available",
      desc: "24/7 power backup, high-speed Wi-Fi, hot & cold water, and dedicated front desk assistance.",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
      badge: "Essential Amenities"
    },
    {
      title: "Comfortable Stay",
      desc: "Peaceful ambiance located right at Kamalalayam West Bank in Tiruvarur.",
      image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80",
      badge: "Peaceful Ambiance"
    },
    {
      title: "Clean & Hygienic Rooms",
      desc: "Strictly sanitized rooms, clean attached bathrooms, and fresh daily towels.",
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80",
      badge: "100% Sanitized"
    },
    {
      title: "Vegetarian Restaurant Available",
      desc: "Pure vegetarian food available with pre-booking & advance food orders for pilgrims and families.",
      image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=800&q=80",
      badge: "Pure Veg Dining"
    },
    {
      title: "Restaurant Pre-Booking / Advance Order",
      desc: "Advance food ordering facility available for tourists, families, and tour groups.",
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
      badge: "Pre-Orders"
    },
    {
      title: "24 Hours Check-in to Check-out",
      desc: "Flexible 24-hour cycle from the exact time you check in without fixed checkout stress.",
      image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=800&q=80",
      badge: "24h Flexible"
    }
  ]
};

export const ROOMS_DATA = [
  {
    id: "single-non-ac",
    name: "Single Non-AC Room",
    tamilName: "சிங்கிள் நான்-ஏசி அறை",
    tariff: 1500,
    period: "/ day (24 Hours Check-in to Check-out)",
    badge: "Budget Stay",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80",
    description: "Comfortable stay, clean & hygienic room with all essential facilities.",
    bedType: "Single Cot / Double Cot options",
    maxGuests: "1 - 2 Guests",
    amenities: [
      "24 Hours Check-in to Check-out",
      "Single Cot / Double Cot options",
      "Clean & Hygienic Attached Bathroom",
      "All Essential Facilities Available",
      "Vegetarian Restaurant Available (Advance Order)",
      "Daily Housekeeping & Fresh Linen"
    ]
  },
  {
    id: "ac-room",
    name: "AC Room",
    tamilName: "ஏசி அறை",
    tariff: 1800,
    period: "/ day (24 Hours Check-in to Check-out)",
    badge: "Popular Choice",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
    description: "Air-conditioned comfort with clean rooms, single cot & double cot options.",
    bedType: "Single Cot & Double Cot Rooms",
    maxGuests: "2 Guests",
    amenities: [
      "24 Hours Check-in to Check-out",
      "Split Air Conditioning (AC)",
      "Single Cot & Double Cot Options",
      "Clean & Hygienic Room",
      "Attached Bathroom with Hot Water",
      "Vegetarian Restaurant Pre-Booking Available"
    ]
  },
  {
    id: "deluxe-room",
    name: "Deluxe Room",
    tamilName: "டீலக்ஸ் அறை",
    tariff: 5000,
    period: "/ day (24 Hours Check-in to Check-out)",
    badge: "Deluxe Comfort",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
    description: "Premium spacious deluxe room with luxury comfort and all essential facilities.",
    bedType: "Deluxe Bedding + Extra Cot Available",
    maxGuests: "3 - 4 Guests",
    amenities: [
      "24 Hours Check-in to Check-out",
      "Spacious Deluxe Room Layout",
      "Silent Air Conditioning (AC)",
      "All Essential Luxury Facilities",
      "Kamalalayam Lake Proximity",
      "Pure Vegetarian Food Pre-Booking Available"
    ]
  }
];

export const TIRUVARUR_HIGHLIGHTS = [
  {
    title: "Kamalalayam Temple Tank",
    tamil: "கமலாலயம் திருக்குளம்",
    desc: "One of the largest temple tanks in India spread over 33 acres, located right in front of PRS 5 Residency.",
    icon: "Waves"
  },
  {
    title: "Sri Thyagarajaswamy Temple",
    tamil: "ஸ்ரீ தியாகராஜசுவாமி கோயில்",
    desc: "Ancient Paadal Petra Sthalam celebrated for its massive temple chariot (Aazhi Ther) and rich Saivite legacy.",
    icon: "Landmark"
  },
  {
    title: "Carnatic Music Trinity Heritage",
    tamil: "கர்நாடக இசை மும்மூர்த்திகள்",
    desc: "Birthplace of the legendary Carnatic Trinity: Tyagaraja, Muthuswami Dikshitar, and Syama Sastri.",
    icon: "Music"
  }
];
