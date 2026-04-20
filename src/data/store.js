/* ============================================
   DATA STORE — localStorage backed
   All data can be managed from Admin Panel
   ============================================ */

export const HAJJ_PACKAGES_DEFAULT = [
  {
    id: 'h1',
    type: 'Hajj',
    name: 'Economy',
    price: '3,80,000',
    duration: '40 Days',
    group: 'Group Tour',
    featured: false,
    active: true,
    features: [
      'সরকারি নিবন্ধিত এজেন্সি',
      'Makkah Hotel (4-Star, 500m Haram)',
      'Madinah Hotel (4-Star)',
      'Return Air Ticket (Dhaka–Jeddah)',
      'Visa Processing',
      'All Ground Transport',
      'Experienced Bengali Guide',
      '24/7 Support',
      'Mina Tent',
      'Basic Catering'
    ]
  },
  {
    id: 'h2',
    type: 'Hajj',
    name: 'Premium',
    price: '5,50,000',
    duration: '40 Days',
    group: 'Small Group',
    featured: true,
    active: true,
    features: [
      '5-Star Hotel Makkah (200m Haram)',
      '5-Star Hotel Madinah',
      'Business Class Air Ticket',
      'VIP Visa Processing',
      'Personal Guide',
      'AC Private Transport',
      'Premium Tent Mina',
      'Full Catering 3 Meals/Day',
      'Ihram & Hajj Kit Included',
      'Emergency Medical Support'
    ]
  },
  {
    id: 'h3',
    type: 'Hajj',
    name: 'VIP',
    price: '8,00,000',
    duration: '45 Days',
    group: 'Private / Family',
    featured: false,
    active: true,
    features: [
      'Luxury Hotel Makkah (Hilton/Hyatt)',
      'Luxury Hotel Madinah',
      'Business Class + Lounge Access',
      'Priority Visa Processing',
      'Dedicated Personal Guide',
      'Private Luxury Transport',
      'VIP Mina Camp',
      'Personal Chef & Meals',
      'Shopping Assistance',
      '24/7 Concierge Service'
    ]
  }
]

export const UMRAH_PACKAGES_DEFAULT = [
  {
    id: 'u1',
    type: 'Umrah',
    name: 'Economy Umrah',
    price: '80,000',
    duration: '14 Days',
    group: 'Group Tour',
    featured: false,
    active: true,
    features: [
      '4-Star Makkah Hotel',
      '4-Star Madinah Hotel',
      'Return Air Ticket',
      'Umrah Visa',
      'Air-conditioned Bus',
      'Group Guide',
      'Makkah & Madinah Ziyarat',
    ]
  },
  {
    id: 'u2',
    type: 'Umrah',
    name: 'Premium Umrah',
    price: '1,20,000',
    duration: '21 Days',
    group: 'Small Group',
    featured: true,
    active: true,
    features: [
      '5-Star Makkah (Haramain View)',
      '5-Star Madinah Hotel',
      'Air Ticket Included',
      'Express Visa',
      'Private Transport',
      'Dedicated Bengali Guide',
      'Full Ziyarat Package',
      'Meals Included',
      'Ihram Kit'
    ]
  },
  {
    id: 'u3',
    type: 'Umrah',
    name: 'Family Umrah',
    price: '1,80,000',
    duration: '21 Days',
    group: 'Family Package',
    featured: false,
    active: true,
    features: [
      'Luxury Hotel Both Cities',
      'Business Class Seats',
      'Family Visa Processing',
      'Private Car',
      'Personal Bengali Guide',
      'Custom Itinerary',
      'All Ziyarat Included',
      'Kids-Friendly Arrangements',
      'Full Board Meals'
    ]
  }
]

export const TESTIMONIALS_DEFAULT = [
  {
    id: 't1',
    name: 'মোঃ রফিকুল ইসলাম',
    location: 'নারায়ণগঞ্জ',
    stars: 5,
    text: 'নুরা মদিনা হজ পরিবারের সাথে হজ করার অভিজ্ঞতা অসাধারণ ছিল। প্রতিটি পদক্ষেপে তারা আমাদের পাশে ছিলেন। হোটেল থেকে গাইড সবকিছু নিখুঁত ছিল। আল্লাহ তাদের জাযায়ে খায়ের দান করুন।',
    package: 'Hajj Premium',
    approved: true,
    date: '2025-01-15'
  },
  {
    id: 't2',
    name: 'বেগম সালমা খাতুন',
    location: 'ঢাকা',
    stars: 5,
    text: 'আমার মায়ের সাথে উমরাহ পালন করেছি। এজেন্সির সেবা অতুলনীয়। বাংলা ভাষায় সহায়তা পেয়ে অনেক ভালো লেগেছে। পরের বছর আবার যাওয়ার পরিকল্পনা আছে।',
    package: 'Umrah Premium',
    approved: true,
    date: '2025-02-20'
  },
  {
    id: 't3',
    name: 'Md. Karim Hossain',
    location: 'Chittagong',
    stars: 5,
    text: 'Excellent service from start to finish. The team handled everything professionally. Hotels were very close to Haram and comfortable. Highly recommend Nura Modina for anyone planning Hajj or Umrah from Bangladesh.',
    package: 'Hajj Economy',
    approved: true,
    date: '2025-03-10'
  },
  {
    id: 't4',
    name: 'আবু তালেব মিয়া',
    location: 'সিলেট',
    stars: 5,
    text: 'প্রথমবার হজে গিয়েছিলাম। নুরা মদিনা টিম শুরু থেকে শেষ পর্যন্ত সাথে ছিল। ভিসা প্রসেসিং থেকে মক্কার হোটেল পর্যন্ত সব কিছু সুন্দরভাবে ম্যানেজ করেছে।',
    package: 'Hajj VIP',
    approved: false,
    date: '2025-04-01'
  }
]

export const GALLERY_DEFAULT = [
  { id: 'g1', emoji: '🕋', title: 'Masjid al-Haram, Makkah', category: 'Makkah', large: true },
  { id: 'g2', emoji: '☪️', title: 'Hajj Pilgrims 2025', category: 'Hajj' },
  { id: 'g3', emoji: '🌙', title: 'Night at Kaaba', category: 'Makkah' },
  { id: 'g4', emoji: '🕌', title: 'Masjid an-Nabawi', category: 'Madinah' },
  { id: 'g5', emoji: '🏔️', title: 'Mount Arafat', category: 'Hajj' },
  { id: 'g6', emoji: '🤲', title: 'Dua at Rauza Sharif', category: 'Madinah' },
  { id: 'g7', emoji: '✈️', title: 'Bangladesh Pilgrims Departure', category: 'Travel' },
  { id: 'g8', emoji: '🌟', title: 'Group Photo 2025', category: 'Group' }
]

/* ---- localStorage helpers ---- */
const load = (key, fallback) => {
  try {
    const v = localStorage.getItem(key)
    return v ? JSON.parse(v) : fallback
  } catch { return fallback }
}
const save = (key, data) => {
  try { localStorage.setItem(key, JSON.stringify(data)) } catch {}
}

export const store = {
  /* Packages */
  getHajjPackages:   () => load('hajj_packages', HAJJ_PACKAGES_DEFAULT),
  setHajjPackages:   (d) => save('hajj_packages', d),
  getUmrahPackages:  () => load('umrah_packages', UMRAH_PACKAGES_DEFAULT),
  setUmrahPackages:  (d) => save('umrah_packages', d),

  /* Testimonials */
  getTestimonials:   () => load('testimonials', TESTIMONIALS_DEFAULT),
  setTestimonials:   (d) => save('testimonials', d),

  /* Gallery */
  getGallery:        () => load('gallery', GALLERY_DEFAULT),
  setGallery:        (d) => save('gallery', d),

  /* Bookings (form submissions) */
  getBookings:       () => load('bookings', [
    { id: 'b1', name: 'মোঃ আলম', phone: '01711111111', email: 'alam@gmail.com', package: 'Hajj Premium', message: 'আগ্রহী', status: 'pending', date: '2025-04-10' },
    { id: 'b2', name: 'Fatema Begum', phone: '01822222222', email: 'fatema@gmail.com', package: 'Umrah Economy', message: 'Want details', status: 'contacted', date: '2025-04-12' },
    { id: 'b3', name: 'রহিম উদ্দিন', phone: '01933333333', email: '', package: 'Hajj VIP', message: 'পরিবারসহ যাবো', status: 'confirmed', date: '2025-04-14' },
    { id: 'b4', name: 'Jalal Uddin', phone: '01644444444', email: 'jalal@email.com', package: 'Umrah Premium', message: 'How to register?', status: 'pending', date: '2025-04-15' },
  ]),
  setBookings:       (d) => save('bookings', d),

  /* Settings */
  getSettings:       () => load('site_settings', {
    agencyName: 'Nura Modina Hajj Poribar',
    tagline: 'বিশ্বস্ত হজ ও উমরাহ সেবা',
    phone1: '+880 1X-XXXX-XXXX',
    phone2: '+880 1X-XXXX-XXXX',
    whatsapp: '+8801XXXXXXXXX',
    email: 'info@nuramodinahajj.com',
    address: 'Narayanganj, Dhaka, Bangladesh',
    facebook: 'https://facebook.com/',
    instagram: 'https://instagram.com/',
    youtube: 'https://youtube.com/',
    registrationNo: 'HAJJ-BD-XXXXX',
    yearsExp: '15',
    pilgrimsServed: '5000',
    visaSuccessRate: '100'
  }),
  setSettings: (d) => save('site_settings', d),

  /* Auth */
  isLoggedIn: () => localStorage.getItem('admin_auth') === 'true',
  login:  (pass) => { if (pass === 'admin123') { localStorage.setItem('admin_auth', 'true'); return true; } return false; },
  logout: () => localStorage.removeItem('admin_auth'),
}
