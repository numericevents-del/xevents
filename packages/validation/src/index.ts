import { z } from 'zod';

export const workerProfileSchema = z.object({
  full_name: z.string().min(2, 'Full name is required'),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number'),
  city: z.string().min(2, 'City is required'),
  experience_years: z.number().min(0).max(50),
  upi_id: z.string().optional(),
});

export const createEventSchema = z.object({
  title: z.string().min(3, 'Event title must be at least 3 characters'),
  venue_name: z.string().min(2, 'Venue is required'),
  location: z.string().min(3, 'Location is required'),
  city: z.string().default('Chennai'),
  start_date: z.string().min(1, 'Start date is required'),
  end_date: z.string().min(1, 'End date is required'),
  dress_code: z.string().optional(),
  food_provided: z.boolean().default(false),
  transport_provided: z.boolean().default(false),
});

export type WorkerProfileInput = z.infer<typeof workerProfileSchema>;
export type CreateEventInput = z.infer<typeof createEventSchema>;
