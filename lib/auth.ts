import { betterAuth } from 'better-auth/minimal';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { admin, testUtils } from 'better-auth/plugins';
import { ac, getHighestRoleIndex, roles, adminRoles } from './permissions';
import { getPrisma } from './prisma';
import { APIError, createAuthMiddleware, getSessionFromCtx } from 'better-auth/api';
import { Auth } from 'better-auth';

declare global {
  var auth: Auth<ReturnType<typeof getAuthOptions>> | undefined;
  var authTest: Auth<ReturnType<typeof getAuthTestOptions>> | undefined;
}

function getAuthOptions() {
  return {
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
  };
}

function getAuthTestOptions() {
  const authOptions = getAuthOptions();
  return {
    ...authOptions,
    plugins: [...authOptions.plugins, testUtils()]
  };
}

export function getAuth() {
  globalThis.auth ??= betterAuth(getAuthOptions());
  return globalThis.auth;
}

export function getAuthTest() {
  if (process.env.NODE_ENV !== 'test')
    throw new Error('getAuthTest can only be used in test environment');
  globalThis.authTest ??= betterAuth(getAuthTestOptions());
  return globalThis.authTest;
}
