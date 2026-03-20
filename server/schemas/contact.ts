import * as v from 'valibot'

export const ContactInputSchema = v.object({
  name: v.pipe(
    v.string(),
    v.nonEmpty('Name is required'),
    v.maxLength(100, 'Name is too long'),
  ),
  email: v.pipe(
    v.string(),
    v.nonEmpty('Email is required'),
    v.email('Invalid email address'),
  ),
  message: v.pipe(
    v.string(),
    v.nonEmpty('Message is required'),
    v.minLength(10, 'Message must be at least 10 characters'),
    v.maxLength(1000, 'Message is too long'),
  ),
})

export const ContactOutputSchema = v.object({
  success: v.boolean(),
  message: v.string(),
})

export type ContactInput = v.InferInput<typeof ContactInputSchema>
export type ContactOutput = v.InferOutput<typeof ContactOutputSchema>
