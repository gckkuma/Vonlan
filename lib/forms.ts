/** Form rules shared by the browser forms and the API routes that email them. */
import { z } from 'zod';

export const PROJECT_TYPES = [
  'Water Supply',
  'Roads & Bridges',
  'Power',
  'Buildings',
  'Irrigation',
  'Sea & Airport',
  'Other',
] as const;

/** Vercel rejects request bodies over 4.5MB, so the CV must stay below that. */
export const MAX_CV_BYTES = 4 * 1024 * 1024;

export const CV_TYPES: Record<string, string> = {
  pdf: 'application/pdf',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
};

export const cvExtension = (filename: string) => filename.split('.').pop()?.toLowerCase() ?? '';

export const wordCount = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

const name = z.string().trim().min(2, 'Please enter your full name').max(120, 'Name is too long');
const email = z.string().trim().email('Please enter a valid email address').max(254, 'Email is too long');
const phone = z.string().trim().max(40, 'Phone number is too long').optional();

export const contactSchema = z.object({
  name,
  email,
  phone,
  projectType: z.enum(PROJECT_TYPES, { errorMap: () => ({ message: 'Please select a project type' }) }),
  message: z
    .string()
    .min(10, 'Please tell us a little about your project')
    .max(10000, 'Message is too long')
    .refine((v) => wordCount(v) <= 500, 'Message must be 500 words or fewer'),
});

export const careersSchema = z.object({
  name,
  email,
  phone,
  position: z.string().min(1, 'Please select a position').max(120),
  experience: z.coerce
    .number({ invalid_type_error: 'Enter your years of experience' })
    .int('Use a whole number')
    .min(0, 'Cannot be negative')
    .max(60, 'Please check this value'),
  employer: z.string().trim().max(200, 'Employer name is too long').optional(),
  message: z
    .string()
    .max(6000, 'Message is too long')
    .optional()
    .refine((v) => !v || wordCount(v) <= 300, 'Message must be 300 words or fewer'),
});
