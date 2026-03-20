import { RPCHandler } from '@orpc/server/fetch'
import { onError } from '@orpc/server'
import { appRouter } from '~~/server/routers'
import { ORPCContext } from '~~/server/orpc'

const handler = new RPCHandler(appRouter, {
  interceptors: [
    onError((error) => {
      // oxlint-disable-next-line no-console
      console.error('[oRPC error]', error)
    }),
  ],
})

export default defineEventHandler(async (event) => {
  const request = toWebRequest(event)

  const { response } = await handler.handle(request, {
    prefix: '/rpc',
    context: { event } satisfies ORPCContext,
  })

  if (response) {
    return response
  }

  setResponseStatus(event, 404, 'Not Found')
  return 'Not found'
})
