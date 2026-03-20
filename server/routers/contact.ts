import { publicProcedure } from '../orpc'
import { ContactInputSchema, ContactOutputSchema } from '../schemas/contact'

export const contactRouter = {
  submit: publicProcedure
    .input(ContactInputSchema)
    .output(ContactOutputSchema)
    .handler(async ({ input }) => {
      // oxlint-disable-next-line no-console
      console.log('New contact submission:', {
        name: input.name,
        email: input.email,
        message: input.message,
        timestamp: new Date().toISOString(),
      })

      // TODO: await resend.emails.send({ ... })

      return {
        success: true,
        message: 'Message received!',
      }
    }),
}
