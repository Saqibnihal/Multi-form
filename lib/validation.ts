import { z } from 'zod';

export const stepOneSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Email is required'),
});

export const stepTwoSchema = z.object({
  description: z.string().min(5, 'Minimum 5 characters'),
});