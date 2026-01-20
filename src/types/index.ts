// User roles
export type UserRole = 'parent' | 'teacher';

// Zones in Lima
export type Zone = 'san_borja' | 'miraflores' | 'surco' | 'la_molina' | 'san_isidro';

// Subjects
export type Subject = 
  | 'matematicas' 
  | 'ingles' 
  | 'fisica' 
  | 'quimica' 
  | 'lenguaje' 
  | 'historia' 
  | 'biologia'
  | 'computacion';

// Booking status
export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

// User profile
export interface User {
  id: string;
  email: string;
  full_name: string;
  phone?: string;
  role: UserRole;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
}

// Teacher profile
export interface Teacher {
  id: string;
  user_id: string;
  bio: string;
  subjects: Subject[];
  zones: Zone[];
  hourly_rate: number; // in Soles
  experience_years: number;
  education: string;
  is_verified: boolean;
  is_premium: boolean;
  premium_until?: string;
  average_rating: number;
  total_reviews: number;
  total_classes: number;
  created_at: string;
  updated_at: string;
  // Joined data
  user?: User;
}

// Review
export interface Review {
  id: string;
  teacher_id: string;
  parent_id: string;
  booking_id: string;
  rating: number; // 1-5
  comment: string;
  created_at: string;
  // Joined data
  parent?: User;
}

// Booking
export interface Booking {
  id: string;
  teacher_id: string;
  parent_id: string;
  subject: Subject;
  scheduled_date: string;
  scheduled_time: string;
  duration_hours: number;
  total_amount: number;
  commission_amount: number; // 15%
  teacher_amount: number; // 85%
  status: BookingStatus;
  notes?: string;
  address?: string;
  zone: Zone;
  created_at: string;
  updated_at: string;
  // Joined data
  teacher?: Teacher;
  parent?: User;
}

// Subscription plan for teachers
export interface Subscription {
  id: string;
  teacher_id: string;
  plan_type: 'premium';
  amount: number; // S/49
  start_date: string;
  end_date: string;
  is_active: boolean;
  created_at: string;
}

// Search filters
export interface TeacherSearchFilters {
  subject?: Subject;
  zone?: Zone;
  min_price?: number;
  max_price?: number;
  min_rating?: number;
  is_verified?: boolean;
}

// Constants
export const ZONES: { value: Zone; label: string }[] = [
  { value: 'san_borja', label: 'San Borja' },
  { value: 'miraflores', label: 'Miraflores' },
  { value: 'surco', label: 'Surco' },
  { value: 'la_molina', label: 'La Molina' },
  { value: 'san_isidro', label: 'San Isidro' },
];

export const SUBJECTS: { value: Subject; label: string }[] = [
  { value: 'matematicas', label: 'Matemáticas' },
  { value: 'ingles', label: 'Inglés' },
  { value: 'fisica', label: 'Física' },
  { value: 'quimica', label: 'Química' },
  { value: 'lenguaje', label: 'Lenguaje' },
  { value: 'historia', label: 'Historia' },
  { value: 'biologia', label: 'Biología' },
  { value: 'computacion', label: 'Computación' },
];

export const COMMISSION_RATE = 0.15; // 15%
export const PREMIUM_PRICE = 49; // S/49 per month
