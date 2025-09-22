// Database models and dummy data for Student Village platform

export interface Student {
  id: string
  name: string
  email: string
  university: string
  studentCardId: string
  creditScore: number
  walletBalance: number
  preferences: string[]
  createdAt: Date
}

export interface Brand {
  id: string
  name: string
  contactInfo: string
  approved: boolean
  description: string
  logo?: string
  createdAt: Date
}

export interface HousingProperty {
  id: string
  ownerId: string
  name: string
  location: string
  roomsAvailable: number
  totalRooms: number
  price: number
  amenities: string[]
  images: string[]
  description: string
  createdAt: Date
}

export interface FinancialInstitution {
  id: string
  name: string
  contactInfo: string
  approved: boolean
  loanProducts: LoanProduct[]
  createdAt: Date
}

export interface LoanProduct {
  id: string
  institutionId: string
  name: string
  maxAmount: number
  interestRate: number
  termMonths: number
  requirements: string[]
}

export interface Offer {
  id: string
  brandId: string
  title: string
  description: string
  discount: number
  discountType: "percentage" | "fixed"
  category: string
  validFrom: Date
  validTo: Date
  isActive: boolean
  image?: string
}

export interface Booking {
  id: string
  studentId: string
  propertyId: string
  dateFrom: Date
  dateTo: Date
  status: "pending" | "confirmed" | "cancelled"
  totalAmount: number
  createdAt: Date
}

export interface Transaction {
  id: string
  studentId: string
  amount: number
  type: "housing" | "brand_purchase" | "loan_payment" | "wallet_topup"
  description: string
  status: "pending" | "completed" | "failed"
  createdAt: Date
}

export interface Event {
  id: string
  brandId: string
  title: string
  description: string
  location: string
  date: Date
  maxAttendees: number
  currentAttendees: number
  isActive: boolean
  image?: string
}

// Dummy Data
export const dummyStudents: Student[] = [
  {
    id: "1",
    name: "Tendai Mukamuri",
    email: "tendai.mukamuri@uz.ac.zw",
    university: "University of Zimbabwe",
    studentCardId: "UZ2024001",
    creditScore: 720,
    walletBalance: 150.5,
    preferences: ["technology", "food", "entertainment"],
    createdAt: new Date("2024-01-15"),
  },
  {
    id: "2",
    name: "Chipo Nyamande",
    email: "chipo.nyamande@nust.ac.zw",
    university: "National University of Science and Technology",
    studentCardId: "NUST2024002",
    creditScore: 680,
    walletBalance: 89.25,
    preferences: ["fashion", "books", "health"],
    createdAt: new Date("2024-02-01"),
  },
  {
    id: "3",
    name: "Tapiwa Moyo",
    email: "tapiwa.moyo@msu.ac.zw",
    university: "Midlands State University",
    studentCardId: "MSU2024003",
    creditScore: 650,
    walletBalance: 200.0,
    preferences: ["sports", "music", "travel"],
    createdAt: new Date("2024-01-20"),
  },
]

export const dummyBrands: Brand[] = [
  {
    id: "1",
    name: "TechHub Zimbabwe",
    contactInfo: "info@techhub.co.zw",
    approved: true,
    description: "Leading technology retailer offering student discounts on laptops, phones, and accessories.",
    logo: "/abstract-tech-logo.png",
    createdAt: new Date("2024-01-10"),
  },
  {
    id: "2",
    name: "Campus Eats",
    contactInfo: "hello@campuseats.co.zw",
    approved: true,
    description: "Food delivery service specializing in affordable meals for students.",
    logo: "/food-delivery-logo.png",
    createdAt: new Date("2024-01-12"),
  },
  {
    id: "3",
    name: "StudyMart",
    contactInfo: "support@studymart.co.zw",
    approved: true,
    description: "Bookstore and stationery supplier with exclusive student pricing.",
    logo: "/bookstore-logo.jpg",
    createdAt: new Date("2024-01-08"),
  },
]

export const dummyHousingProperties: HousingProperty[] = [
  {
    id: "1",
    ownerId: "housing1",
    name: "Avondale Student Residence",
    location: "Avondale, Harare",
    roomsAvailable: 15,
    totalRooms: 50,
    price: 180,
    amenities: ["WiFi", "Study Room", "Laundry", "Security", "Parking"],
    images: ["/modern-student-residence.jpg"],
    description: "Modern student accommodation with all amenities, 10 minutes from University of Zimbabwe.",
    createdAt: new Date("2024-01-05"),
  },
  {
    id: "2",
    ownerId: "housing2",
    name: "Belvedere Student Lodge",
    location: "Belvedere, Harare",
    roomsAvailable: 8,
    totalRooms: 30,
    price: 150,
    amenities: ["WiFi", "Kitchen", "Security", "Transport"],
    images: ["/student-lodge-accommodation.jpg"],
    description: "Affordable student lodge with shared facilities and easy access to public transport.",
    createdAt: new Date("2024-01-07"),
  },
  {
    id: "3",
    ownerId: "housing3",
    name: "Hillside Student Apartments",
    location: "Hillside, Bulawayo",
    roomsAvailable: 12,
    totalRooms: 40,
    price: 160,
    amenities: ["WiFi", "Gym", "Study Room", "Security", "Cafeteria"],
    images: ["/student-apartments-complex.jpg"],
    description: "Premium student apartments near NUST with modern facilities and study spaces.",
    createdAt: new Date("2024-01-09"),
  },
]

export const dummyFinancialInstitutions: FinancialInstitution[] = [
  {
    id: "1",
    name: "EduFinance Zimbabwe",
    contactInfo: "loans@edufinance.co.zw",
    approved: true,
    loanProducts: [
      {
        id: "1",
        institutionId: "1",
        name: "Student Emergency Loan",
        maxAmount: 500,
        interestRate: 12,
        termMonths: 6,
        requirements: ["Valid student ID", "Bank account", "Guarantor"],
      },
      {
        id: "2",
        institutionId: "1",
        name: "Tuition Fee Loan",
        maxAmount: 2000,
        interestRate: 15,
        termMonths: 12,
        requirements: ["Valid student ID", "Proof of enrollment", "Credit score > 600"],
      },
    ],
    createdAt: new Date("2024-01-03"),
  },
  {
    id: "2",
    name: "Student Credit Union",
    contactInfo: "info@studentcu.co.zw",
    approved: true,
    loanProducts: [
      {
        id: "3",
        institutionId: "2",
        name: "Book & Supplies Loan",
        maxAmount: 300,
        interestRate: 10,
        termMonths: 4,
        requirements: ["Valid student ID", "Proof of expenses"],
      },
    ],
    createdAt: new Date("2024-01-04"),
  },
]

export const dummyOffers: Offer[] = [
  {
    id: "1",
    brandId: "1",
    title: "20% Off All Laptops",
    description: "Get 20% discount on all laptop purchases. Perfect for your studies!",
    discount: 20,
    discountType: "percentage",
    category: "Technology",
    validFrom: new Date("2024-03-01"),
    validTo: new Date("2024-03-31"),
    isActive: true,
    image: "/laptop-discount-offer.jpg",
  },
  {
    id: "2",
    brandId: "2",
    title: "Free Delivery on Orders Over $15",
    description: "Enjoy free delivery on all food orders above $15. Order now!",
    discount: 0,
    discountType: "fixed",
    category: "Food",
    validFrom: new Date("2024-03-01"),
    validTo: new Date("2024-04-30"),
    isActive: true,
    image: "/food-delivery-offer.jpg",
  },
  {
    id: "3",
    brandId: "3",
    title: "$10 Off Textbook Orders",
    description: "Save $10 on textbook purchases over $50. Limited time offer!",
    discount: 10,
    discountType: "fixed",
    category: "Books",
    validFrom: new Date("2024-03-15"),
    validTo: new Date("2024-04-15"),
    isActive: true,
    image: "/textbook-discount-offer.jpg",
  },
]

export const dummyBookings: Booking[] = [
  {
    id: "1",
    studentId: "1",
    propertyId: "1",
    dateFrom: new Date("2024-04-01"),
    dateTo: new Date("2024-12-31"),
    status: "confirmed",
    totalAmount: 1620, // 9 months * $180
    createdAt: new Date("2024-03-15"),
  },
  {
    id: "2",
    studentId: "2",
    propertyId: "2",
    dateFrom: new Date("2024-04-01"),
    dateTo: new Date("2024-08-31"),
    status: "pending",
    totalAmount: 750, // 5 months * $150
    createdAt: new Date("2024-03-20"),
  },
]

export const dummyTransactions: Transaction[] = [
  {
    id: "1",
    studentId: "1",
    amount: 180,
    type: "housing",
    description: "Monthly rent payment - Avondale Student Residence",
    status: "completed",
    createdAt: new Date("2024-03-01"),
  },
  {
    id: "2",
    studentId: "1",
    amount: 25.5,
    type: "brand_purchase",
    description: "Food order from Campus Eats",
    status: "completed",
    createdAt: new Date("2024-03-10"),
  },
  {
    id: "3",
    studentId: "2",
    amount: 100,
    type: "wallet_topup",
    description: "Wallet top-up via mobile money",
    status: "completed",
    createdAt: new Date("2024-03-12"),
  },
]

export const dummyEvents: Event[] = [
  {
    id: "1",
    brandId: "1",
    title: "Tech Career Fair 2024",
    description: "Meet top tech companies and explore internship opportunities. Free entry for students!",
    location: "University of Zimbabwe, Great Hall",
    date: new Date("2024-04-15"),
    maxAttendees: 200,
    currentAttendees: 87,
    isActive: true,
    image: "/tech-career-fair-event.jpg",
  },
  {
    id: "2",
    brandId: "2",
    title: "Campus Food Festival",
    description: "Taste amazing food from local vendors with special student pricing!",
    location: "NUST Campus Grounds",
    date: new Date("2024-04-20"),
    maxAttendees: 500,
    currentAttendees: 234,
    isActive: true,
    image: "/food-festival-campus-event.jpg",
  },
]

// API simulation functions
export const getStudentById = (id: string): Student | undefined => {
  return dummyStudents.find((student) => student.id === id)
}

export const getBrands = (): Brand[] => {
  return dummyBrands.filter((brand) => brand.approved)
}

export const getHousingProperties = (): HousingProperty[] => {
  return dummyHousingProperties
}

export const getOffersByBrand = (brandId: string): Offer[] => {
  return dummyOffers.filter((offer) => offer.brandId === brandId && offer.isActive)
}

export const getActiveOffers = (): Offer[] => {
  return dummyOffers.filter((offer) => offer.isActive)
}

export const getStudentTransactions = (studentId: string): Transaction[] => {
  return dummyTransactions.filter((transaction) => transaction.studentId === studentId)
}

export const getStudentBookings = (studentId: string): Booking[] => {
  return dummyBookings.filter((booking) => booking.studentId === studentId)
}

export const getActiveEvents = (): Event[] => {
  return dummyEvents.filter((event) => event.isActive)
}

export const getFinancialInstitutions = (): FinancialInstitution[] => {
  return dummyFinancialInstitutions.filter((institution) => institution.approved)
}
