import { ExecutionContext, createParamDecorator } from '@nestjs/common'
import type { AuthenticatedUser } from '@nexus/common'

export const CurrentUser = createParamDecorator(
  (_data: unknown, context: ExecutionContext): AuthenticatedUser | undefined =>
    context.switchToHttp().getRequest<{ user?: AuthenticatedUser }>().user
)
