import { betterAuth } from 'better-auth/minimal';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { admin } from 'better-auth/plugins';
import { ac, getHighestRoleIndex, roles, adminRoles } from './permissions';
import { getPrisma } from './prisma';
import { APIError, createAuthMiddleware, getSessionFromCtx } from 'better-auth/api';

declare global {
  var auth: ReturnType<typeof createAuth> | undefined;
}

function createAuth() {
  return betterAuth({
    database: prismaAdapter(getPrisma(), {
      provider: 'sqlite'
    }),
    plugins: [
      admin({
        ac,
        roles,
        adminRoles
      })
    ],
    hooks: {
      before: createAuthMiddleware(async (ctx) => {
        if (ctx.path.startsWith('/admin/')) {
          const session = await getSessionFromCtx(ctx);
          const sessionRoleIndex = getHighestRoleIndex(session?.user?.role);

          if (sessionRoleIndex > getHighestRoleIndex(ctx.body?.role ?? ctx.body?.data?.role))
            throw new APIError('FORBIDDEN');

          const targetId = ctx.body?.userId;
          if (!targetId) return;

          const target = await getPrisma().user.findUnique({ where: { id: targetId } });
          const targetRoleIndex = getHighestRoleIndex(target?.role);

          if (sessionRoleIndex >= targetRoleIndex) throw new APIError('FORBIDDEN');
        }
      })
    }
  });
}

export function getAuth() {
  globalThis.auth ??= createAuth();
  return globalThis.auth;
}
