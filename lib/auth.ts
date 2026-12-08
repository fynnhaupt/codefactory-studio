import { betterAuth } from 'better-auth/minimal';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { getPrisma } from './prisma';

declare global {
  var auth: ReturnType<typeof createAuth> | undefined;
}

function createAuth() {
  return betterAuth({
    database: prismaAdapter(getPrisma(), {
      provider: 'sqlite'
    })
  });
}

export function getAuth() {
  globalThis.auth ??= createAuth();
  return globalThis.auth;
}
