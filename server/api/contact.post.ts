export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  // Basic validation
  if (!body.name || !body.email || !body.message) {
    throw createError({
      statusCode: 400,
      message: 'All fields are required',
    })
  }

  // For now — log it (replace with email service later e.g. Resend)
  console.log('New contact form submission:', {
    name: body.name,
    email: body.email,
    message: body.message,
    timestamp: new Date().toISOString(),
  })

  // TODO: Add Resend / Nodemailer here later
  // await resend.emails.send({ from: ..., to: ..., subject: ... })

  return {
    success: true,
    message: 'Message received!',
  }
})
