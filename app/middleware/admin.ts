import { authClient } from '~/lib/auth-client'

export default defineNuxtRouteMiddleware(async (to) => {
  if (!to.path.startsWith('/admin') || to.path === '/admin/login') return

  const { data: session } = await authClient.useSession(useFetch)

  if (!session.value) {
    return navigateTo('/admin/login')
  }

  if (session.value.user.role !== 'admin') {
    throw createError({
      status: 403,
      message: 'Forbidden — admin access only',
    })
  }
})
