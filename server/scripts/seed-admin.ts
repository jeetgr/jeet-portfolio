// oxlint-disable no-console

import { eq } from 'drizzle-orm'

import { user } from '../db/schema'
import { auth } from '../utils/auth'
import { db } from '../utils/db'

const seedAdmin = async () => {
  console.log('Creating admin user...')

  const email = process.env.ADMIN_EMAIL ? String(process.env.ADMIN_EMAIL) : null
  const password = process.env.ADMIN_PASSWORD
    ? String(process.env.ADMIN_PASSWORD)
    : null
  const name = process.env.ADMIN_NAME ? String(process.env.ADMIN_NAME) : null

  if (!email || !password || !name) {
    console.error(
      'Please provide ADMIN_EMAIL, ADMIN_PASSWORD, and ADMIN_NAME environment variables',
    )
    return
  }

  try {
    const response = await auth.api.signUpEmail({
      body: {
        email,
        password,
        name,
      },
    })

    console.log('✅ User created:', response.user.email)

    await db
      .update(user)
      .set({
        role: 'admin',
      })
      .where(eq(user.email, email))

    console.log('✅ Role set to admin')
    console.log('🎉 Done! You can now login at /admin/login')
  } catch (e) {
    console.error('❌ Error:', e)
  }
}

seedAdmin()
  .then(() => {
    process.exit(0)
  })
  .catch((e) => {
    console.error('❌ Error:', e)
    process.exit(1)
  })
