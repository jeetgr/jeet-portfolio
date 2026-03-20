import dotenv from 'dotenv'
dotenv.config()

import { defineConfig } from 'drizzle-kit'

if (!process.env.TURSO_DATABASE_URL || !process.env.TURSO_AUTH_TOKEN) {
  throw new Error('Missing TURSO_DATABASE_URL or TURSO_AUTH_TOKEN')
}

export default defineConfig({
  schema: './server/db/schema.ts',
  out: './server/db/migrations',
  dialect: 'turso',
  dbCredentials: {
    url: String(process.env.TURSO_DATABASE_URL),
    authToken: String(process.env.TURSO_AUTH_TOKEN),
  },
})
