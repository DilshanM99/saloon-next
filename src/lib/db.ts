export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

const MOCK_REVIEWS: Review[] = [
  {
    id: "rev-1",
    author: "Sarah Connor",
    rating: 5,
    comment: "The signature haircut is the best I've ever had. Stylist Alex paid extreme attention to my hair type and preferences. Highly recommend this place!",
    date: "2026-07-10",
  },
  {
    id: "rev-2",
    author: "John Doe",
    rating: 5,
    comment: "Clean space, excellent customer service, and fantastic attention to detail. The online booking wizard worked flawlessly.",
    date: "2026-07-12",
  },
  {
    id: "rev-3",
    author: "Elena Rostova",
    rating: 4,
    comment: "Had a classic balayage here. The results are stunningly natural. Subtracting one star only because they were running 10 minutes late, but they made up for it with a complimentary tea!",
    date: "2026-07-15",
  },
];

// Simulates a slow database query with a 1.5 second delay
export async function getReviews(): Promise<Review[]> {
  await new Promise((resolve) => setTimeout(resolve, 1500));
  return MOCK_REVIEWS;
}

export interface Service {
  id: string;
  name: string;
  price: number;
  duration: string;
  description: string;
  imageUrl: string;
  category: string;
}

const MOCK_SERVICES: Service[] = [
  {
    id: "sig-cut",
    name: "Signature Haircut",
    price: 65,
    duration: "45 min",
    category: "Haircare",
    imageUrl: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=600&auto=format&fit=crop",
    description: "Includes professional hair wash, customized styling consultation, precision cut, and signature blow-dry styling. Finished with a hot towel neck shave.",
  },
  {
    id: "balayage",
    name: "Classic Balayage",
    price: 180,
    duration: "120 min",
    category: "Coloring",
    imageUrl: "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=600&auto=format&fit=crop",
    description: "Hand-painted highlights for a natural, sun-kissed look. Includes premium toner treatment, head massage, and blowout finish.",
  },
  {
    id: "beard-trim",
    name: "Royal Beard Grooming",
    price: 45,
    duration: "30 min",
    category: "Grooming",
    imageUrl: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=600&auto=format&fit=crop",
    description: "Detail beard shaping with warm towel, premium beard oils application, straight-razor cheek line cleanup, and conditioning balm.",
  },
];

// Returns all services immediately (static/cached lookup)
export async function getServices(): Promise<Service[]> {
  return MOCK_SERVICES;
}

// Simulated fetch by service ID
export async function getServiceById(id: string): Promise<Service | null> {
  const service = MOCK_SERVICES.find((s) => s.id === id);
  return service || null;
}

export interface Booking {
  id: string;
  serviceId: string;
  customerName: string;
  customerEmail: string;
  bookingDate: string;
  stylistName: string;
  createdAt: string;
}

const MOCK_BOOKINGS: Booking[] = [];

// Adds a new booking to the database
export async function addBooking(bookingData: Omit<Booking, "id" | "createdAt">): Promise<Booking> {
  // Simulate latency
  await new Promise((resolve) => setTimeout(resolve, 800));

  const newBooking: Booking = {
    ...bookingData,
    id: `bk-${Math.random().toString(36).substring(2, 9)}`,
    createdAt: new Date().toISOString(),
  };

  MOCK_BOOKINGS.push(newBooking);
  console.log("Database Insert Successful:", newBooking);
  return newBooking;
}
