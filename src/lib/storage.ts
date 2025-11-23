// Temporary storage using localStorage for the Rural Tractor Management System

export interface User {
  id: string;
  email: string;
  password: string;
  role: 'farmer' | 'owner' | 'admin';
  name: string;
  phone: string;
  village?: string;
  landSize?: number;
  createdAt: string;
}

export interface Tractor {
  id: string;
  ownerId: string;
  ownerName: string;
  ownerPhone: string;
  type: string;
  model: string;
  registrationNumber: string;
  implements: string[];
  pricePerHour: number;
  pricePerAcre: number;
  village: string;
  area: string[];
  availability: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  rating?: number;
  imageUrl?: string;
}

export interface Booking {
  id: string;
  farmerId: string;
  farmerName: string;
  farmerPhone: string;
  tractorId: string;
  tractorType: string;
  ownerId: string;
  date: string;
  timeSlot: string;
  hours: number;
  acres?: number;
  location: string;
  totalPrice: number;
  status: 'pending' | 'accepted' | 'rejected' | 'completed' | 'cancelled';
  createdAt: string;
}

const STORAGE_KEYS = {
  USERS: 'tms_users',
  TRACTORS: 'tms_tractors',
  BOOKINGS: 'tms_bookings',
  CURRENT_USER: 'tms_current_user',
};

// Initialize with seed data if storage is empty
const initializeStorage = () => {
  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    const defaultUsers: User[] = [
      {
        id: '1',
        email: 'admin@tms.com',
        password: 'admin123',
        role: 'admin',
        name: 'Admin User',
        phone: '9999999999',
        createdAt: new Date().toISOString(),
      },
      {
        id: '2',
        email: 'farmer@test.com',
        password: 'farmer123',
        role: 'farmer',
        name: 'Raju Reddy',
        phone: '9876543210',
        village: 'Kondapur',
        landSize: 5,
        createdAt: new Date().toISOString(),
      },
      {
        id: '3',
        email: 'owner@test.com',
        password: 'owner123',
        role: 'owner',
        name: 'Krishna Kumar',
        phone: '9876543211',
        village: 'Patancheru',
        createdAt: new Date().toISOString(),
      },
    ];
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(defaultUsers));
  }

  if (!localStorage.getItem(STORAGE_KEYS.TRACTORS)) {
    const defaultTractors: Tractor[] = [
      {
        id: '1',
        ownerId: '3',
        ownerName: 'Krishna Kumar',
        ownerPhone: '9876543211',
        type: 'Rotavator',
        model: 'Mahindra 575 DI',
        registrationNumber: 'TS09-AB-1234',
        implements: ['Rotavator', 'Plough'],
        pricePerHour: 800,
        pricePerAcre: 1200,
        village: 'Patancheru',
        area: ['Patancheru', 'Kondapur', 'Medchal'],
        availability: '6 AM - 7 PM',
        status: 'approved',
        createdAt: new Date().toISOString(),
        rating: 4.5,
      },
      {
        id: '2',
        ownerId: '3',
        ownerName: 'Krishna Kumar',
        ownerPhone: '9876543211',
        type: 'Trailer',
        model: 'John Deere 5050D',
        registrationNumber: 'TS09-CD-5678',
        implements: ['Trailer', 'Leveler'],
        pricePerHour: 1000,
        pricePerAcre: 1500,
        village: 'Patancheru',
        area: ['Patancheru', 'Sangareddy'],
        availability: '7 AM - 6 PM',
        status: 'approved',
        createdAt: new Date().toISOString(),
        rating: 4.8,
      },
    ];
    localStorage.setItem(STORAGE_KEYS.TRACTORS, JSON.stringify(defaultTractors));
  }

  if (!localStorage.getItem(STORAGE_KEYS.BOOKINGS)) {
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify([]));
  }
};

// Initialize on module load
initializeStorage();

// Users
export const getUsers = (): User[] => {
  const users = localStorage.getItem(STORAGE_KEYS.USERS);
  return users ? JSON.parse(users) : [];
};

export const saveUsers = (users: User[]) => {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
};

export const addUser = (user: Omit<User, 'id' | 'createdAt'>) => {
  const users = getUsers();
  const newUser: User = {
    ...user,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  users.push(newUser);
  saveUsers(users);
  return newUser;
};

export const getUserByEmail = (email: string): User | undefined => {
  const users = getUsers();
  return users.find((u) => u.email === email);
};

// Current User Session
export const setCurrentUser = (user: User) => {
  localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
};

export const getCurrentUser = (): User | null => {
  const user = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
  return user ? JSON.parse(user) : null;
};

export const clearCurrentUser = () => {
  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
};

// Tractors
export const getTractors = (): Tractor[] => {
  const tractors = localStorage.getItem(STORAGE_KEYS.TRACTORS);
  return tractors ? JSON.parse(tractors) : [];
};

export const saveTractors = (tractors: Tractor[]) => {
  localStorage.setItem(STORAGE_KEYS.TRACTORS, JSON.stringify(tractors));
};

export const addTractor = (tractor: Omit<Tractor, 'id' | 'createdAt'>) => {
  const tractors = getTractors();
  const newTractor: Tractor = {
    ...tractor,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  tractors.push(newTractor);
  saveTractors(tractors);
  return newTractor;
};

export const updateTractor = (id: string, updates: Partial<Tractor>) => {
  const tractors = getTractors();
  const index = tractors.findIndex((t) => t.id === id);
  if (index !== -1) {
    tractors[index] = { ...tractors[index], ...updates };
    saveTractors(tractors);
    return tractors[index];
  }
  return null;
};

export const getApprovedTractors = (): Tractor[] => {
  return getTractors().filter((t) => t.status === 'approved');
};

export const getTractorsByOwner = (ownerId: string): Tractor[] => {
  return getTractors().filter((t) => t.ownerId === ownerId);
};

// Bookings
export const getBookings = (): Booking[] => {
  const bookings = localStorage.getItem(STORAGE_KEYS.BOOKINGS);
  return bookings ? JSON.parse(bookings) : [];
};

export const saveBookings = (bookings: Booking[]) => {
  localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings));
};

export const addBooking = (booking: Omit<Booking, 'id' | 'createdAt'>) => {
  const bookings = getBookings();
  const newBooking: Booking = {
    ...booking,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  bookings.push(newBooking);
  saveBookings(bookings);
  return newBooking;
};

export const updateBooking = (id: string, updates: Partial<Booking>) => {
  const bookings = getBookings();
  const index = bookings.findIndex((b) => b.id === id);
  if (index !== -1) {
    bookings[index] = { ...bookings[index], ...updates };
    saveBookings(bookings);
    return bookings[index];
  }
  return null;
};

export const getBookingsByFarmer = (farmerId: string): Booking[] => {
  return getBookings().filter((b) => b.farmerId === farmerId);
};

export const getBookingsByOwner = (ownerId: string): Booking[] => {
  return getBookings().filter((b) => b.ownerId === ownerId);
};
