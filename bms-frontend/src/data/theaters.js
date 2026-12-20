export const theatersData = [
  {
    _id: "th-del-1",
    name: "PVR Director's Cut: Ambience Mall",
    city: "Delhi-NCR",
    state: "Delhi-NCR",
    location: "Vasant Kunj, New Delhi",
    amenities: ["M-Ticket", "Food & Beverage", "Recliner"],
    shows: [
      { showId: "sh-del-101", startTime: "10:15 AM", format: "2D", language: "English", availability: "AVAILABLE", minPrice: 290, maxPrice: 650 },
      { showId: "sh-del-102", startTime: "01:30 PM", format: "IMAX", language: "English", availability: "FAST_FILLING", minPrice: 420, maxPrice: 850 },
      { showId: "sh-del-103", startTime: "05:00 PM", format: "3D", language: "Hindi", availability: "AVAILABLE", minPrice: 240, maxPrice: 520 },
      { showId: "sh-del-104", startTime: "09:15 PM", format: "IMAX", language: "English", availability: "SOLD_OUT", minPrice: 420, maxPrice: 850 },
    ],
  },
  {
    _id: "th-del-2",
    name: "INOX: Nehru Place",
    city: "Delhi-NCR",
    state: "Delhi-NCR",
    location: "Nehru Place, New Delhi",
    amenities: ["M-Ticket", "Dolby Atmos"],
    shows: [
      { showId: "sh-del-201", startTime: "11:00 AM", format: "2D", language: "Hindi", availability: "AVAILABLE", minPrice: 180, maxPrice: 420 },
      { showId: "sh-del-202", startTime: "03:45 PM", format: "2D", language: "English", availability: "AVAILABLE", minPrice: 220, maxPrice: 480 },
      { showId: "sh-del-203", startTime: "07:45 PM", format: "3D", language: "Hindi", availability: "FAST_FILLING", minPrice: 260, maxPrice: 510 },
    ],
  },
  {
    _id: "th-mum-1",
    name: "PVR ICON: Phoenix Palladium",
    city: "Mumbai",
    state: "Mumbai",
    location: "Lower Parel, Mumbai",
    amenities: ["M-Ticket", "IMAX", "Food & Beverage"],
    shows: [
      { showId: "sh-mum-101", startTime: "09:45 AM", format: "2D", language: "Hindi", availability: "AVAILABLE", minPrice: 220, maxPrice: 510 },
      { showId: "sh-mum-102", startTime: "01:15 PM", format: "IMAX", language: "English", availability: "FAST_FILLING", minPrice: 390, maxPrice: 750 },
      { showId: "sh-mum-103", startTime: "04:45 PM", format: "3D", language: "English", availability: "AVAILABLE", minPrice: 290, maxPrice: 550 },
      { showId: "sh-mum-104", startTime: "08:30 PM", format: "IMAX", language: "English", availability: "FAST_FILLING", minPrice: 420, maxPrice: 790 },
    ],
  },
  {
    _id: "th-mum-2",
    name: "Cinepolis: Andheri West",
    city: "Mumbai",
    state: "Mumbai",
    location: "Fun Republic Mall, Andheri West",
    amenities: ["M-Ticket", "Parking", "Dolby Atmos"],
    shows: [
      { showId: "sh-mum-201", startTime: "10:30 AM", format: "2D", language: "Hindi", availability: "AVAILABLE", minPrice: 180, maxPrice: 380 },
      { showId: "sh-mum-202", startTime: "02:30 PM", format: "2D", language: "English", availability: "SOLD_OUT", minPrice: 210, maxPrice: 410 },
      { showId: "sh-mum-203", startTime: "06:45 PM", format: "3D", language: "Hindi", availability: "AVAILABLE", minPrice: 250, maxPrice: 490 },
    ],
  },
  {
    _id: "th-blr-1",
    name: "PVR: Orion Mall",
    city: "Bengaluru",
    state: "Bengaluru",
    location: "Rajajinagar, Bengaluru",
    amenities: ["M-Ticket", "IMAX", "Recliner"],
    shows: [
      { showId: "sh-blr-101", startTime: "10:00 AM", format: "IMAX", language: "English", availability: "AVAILABLE", minPrice: 350, maxPrice: 690 },
      { showId: "sh-blr-102", startTime: "02:00 PM", format: "2D", language: "Hindi", availability: "AVAILABLE", minPrice: 210, maxPrice: 450 },
      { showId: "sh-blr-103", startTime: "06:15 PM", format: "3D", language: "English", availability: "FAST_FILLING", minPrice: 280, maxPrice: 550 },
      { showId: "sh-blr-104", startTime: "10:00 PM", format: "2D", language: "Tamil", availability: "SOLD_OUT", minPrice: 190, maxPrice: 410 },
    ],
  },
  {
    _id: "th-blr-2",
    name: "INOX: Garuda Mall",
    city: "Bengaluru",
    state: "Bengaluru",
    location: "Magrath Road, Bengaluru",
    amenities: ["M-Ticket", "Food & Beverage"],
    shows: [
      { showId: "sh-blr-201", startTime: "11:30 AM", format: "2D", language: "English", availability: "AVAILABLE", minPrice: 180, maxPrice: 390 },
      { showId: "sh-blr-202", startTime: "04:10 PM", format: "2D", language: "Telugu", availability: "FAST_FILLING", minPrice: 200, maxPrice: 420 },
    ],
  },
  {
    _id: "th-hyd-1",
    name: "AMB Cinemas: Gachibowli",
    city: "Hyderabad",
    state: "Hyderabad",
    location: "Gachibowli, Hyderabad",
    amenities: ["M-Ticket", "Dolby Atmos", "Laser Projection"],
    shows: [
      { showId: "sh-hyd-101", startTime: "10:30 AM", format: "2D", language: "Telugu", availability: "FAST_FILLING", minPrice: 190, maxPrice: 420 },
      { showId: "sh-hyd-102", startTime: "01:45 PM", format: "IMAX", language: "English", availability: "AVAILABLE", minPrice: 320, maxPrice: 620 },
      { showId: "sh-hyd-103", startTime: "05:30 PM", format: "3D", language: "Hindi", availability: "AVAILABLE", minPrice: 250, maxPrice: 490 },
      { showId: "sh-hyd-104", startTime: "09:45 PM", format: "2D", language: "Telugu", availability: "SOLD_OUT", minPrice: 190, maxPrice: 420 },
    ],
  },
  {
    _id: "th-hyd-2",
    name: "Prasads Multiplex",
    city: "Hyderabad",
    state: "Hyderabad",
    location: "Necklace Road, Hyderabad",
    amenities: ["M-Ticket", "Food & Beverage", "Parking"],
    shows: [
      { showId: "sh-hyd-201", startTime: "11:15 AM", format: "2D", language: "Telugu", availability: "AVAILABLE", minPrice: 180, maxPrice: 350 },
      { showId: "sh-hyd-202", startTime: "03:30 PM", format: "2D", language: "Hindi", availability: "AVAILABLE", minPrice: 180, maxPrice: 350 },
    ],
  },
];

export const buildAuditoriumLayout = () => [
  {
    row: "G",
    type: "RECLINER",
    price: 510,
    seats: Array.from({ length: 10 }, (_, i) => ({
      number: i + 1,
      status: [3, 4, 8].includes(i + 1) ? "BOOKED" : "AVAILABLE",
    })),
  },
  {
    row: "F",
    type: "GOLD",
    price: 290,
    seats: Array.from({ length: 16 }, (_, i) => ({
      number: i + 1,
      status: [5, 6, 11].includes(i + 1) ? "BOOKED" : "AVAILABLE",
    })),
  },
  {
    row: "E",
    type: "GOLD",
    price: 290,
    seats: Array.from({ length: 16 }, (_, i) => ({
      number: i + 1,
      status: [2, 9, 10].includes(i + 1) ? "BOOKED" : "AVAILABLE",
    })),
  },
  {
    row: "D",
    type: "GOLD",
    price: 290,
    seats: Array.from({ length: 16 }, (_, i) => ({
      number: i + 1,
      status: [7, 8].includes(i + 1) ? "BOOKED" : "AVAILABLE",
    })),
  },
  {
    row: "C",
    type: "SILVER",
    price: 180,
    seats: Array.from({ length: 16 }, (_, i) => ({
      number: i + 1,
      status: [4, 12, 13].includes(i + 1) ? "BOOKED" : "AVAILABLE",
    })),
  },
  {
    row: "B",
    type: "SILVER",
    price: 180,
    seats: Array.from({ length: 16 }, (_, i) => ({
      number: i + 1,
      status: [1, 15].includes(i + 1) ? "BOOKED" : "AVAILABLE",
    })),
  },
  {
    row: "A",
    type: "SILVER",
    price: 180,
    seats: Array.from({ length: 16 }, (_, i) => ({
      number: i + 1,
      status: "AVAILABLE",
    })),
  },
];
