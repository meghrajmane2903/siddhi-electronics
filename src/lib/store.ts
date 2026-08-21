import { INITIAL_SERVICES, REVIEWS_LIST, BUSINESS_INFO } from './servicesData';

export interface BookingRecord {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  appliance: string;
  problem: string;
  preferredDate: string;
  preferredTime: string;
  imageUrl?: string;
  status: 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';
  createdAt: string;
}

export interface CustomerRecord {
  id: string;
  name: string;
  phone: string;
  address: string;
  totalBookings: number;
  lastBookingDate: string;
}

// In-memory data store with sensible initial mock records for realistic demonstration
let bookingsStore: BookingRecord[] = [
  {
    id: "BK-1001",
    customerName: "Vikram Malhotra",
    phone: "+91 98123 45678",
    address: "Flat 402, Sunrise Enclave, Green Park Road",
    appliance: "Refrigerator",
    problem: "Fridge not cooling properly and making loud noise.",
    preferredDate: "2026-08-07",
    preferredTime: "10:00 AM - 12:00 PM",
    status: "PENDING",
    createdAt: new Date().toISOString()
  },
  {
    id: "BK-1002",
    customerName: "Ananya Deshmukh",
    phone: "+91 97654 32109",
    address: "House 12, Sector 4, Tech Park Zone",
    appliance: "Washing Machine",
    problem: "Front load machine stopped spinning during cycle.",
    preferredDate: "2026-08-06",
    preferredTime: "02:00 PM - 04:00 PM",
    status: "CONFIRMED",
    createdAt: new Date(Date.now() - 3600000).toISOString()
  },
  {
    id: "BK-1003",
    customerName: "Sanjay Gupta",
    phone: "+91 99887 76655",
    address: "B-201, Royal Gardens, Central City",
    appliance: "Air Conditioner",
    problem: "Split AC blowing warm air, needs gas filling.",
    preferredDate: "2026-08-05",
    preferredTime: "04:00 PM - 06:00 PM",
    status: "COMPLETED",
    createdAt: new Date(Date.now() - 86400000).toISOString()
  }
];

let servicesStore = [...INITIAL_SERVICES];
let settingsStore = { ...BUSINESS_INFO };

export function getBookings() {
  return bookingsStore;
}

export function addBooking(data: Omit<BookingRecord, 'id' | 'status' | 'createdAt'>) {
  const newBooking: BookingRecord = {
    id: `BK-${Math.floor(1000 + Math.random() * 9000)}`,
    ...data,
    status: 'PENDING',
    createdAt: new Date().toISOString()
  };
  bookingsStore.unshift(newBooking);
  return newBooking;
}

export function updateBookingStatus(id: string, status: BookingRecord['status']) {
  const item = bookingsStore.find(b => b.id === id);
  if (item) {
    item.status = status;
    return item;
  }
  return null;
}

export function deleteBooking(id: string) {
  bookingsStore = bookingsStore.filter(b => b.id !== id);
  return true;
}

export function getCustomers(): CustomerRecord[] {
  const customerMap = new Map<string, CustomerRecord>();

  bookingsStore.forEach(b => {
    if (!customerMap.has(b.phone)) {
      customerMap.set(b.phone, {
        id: `CUST-${b.phone.slice(-4)}`,
        name: b.customerName,
        phone: b.phone,
        address: b.address,
        totalBookings: 1,
        lastBookingDate: b.preferredDate
      });
    } else {
      const existing = customerMap.get(b.phone)!;
      existing.totalBookings += 1;
    }
  });

  return Array.from(customerMap.values());
}

export function getServices() {
  return servicesStore;
}

export function getSettings() {
  return settingsStore;
}

export function updateSettings(newSettings: Partial<typeof settingsStore>) {
  settingsStore = { ...settingsStore, ...newSettings };
  return settingsStore;
}
