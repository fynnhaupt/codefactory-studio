import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import { PrismaClient } from '@/generated/prisma/client';

declare global {
  var prisma: PrismaClient | undefined;
}

export function getPrisma() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error('DATABASE_URL is not set');

  globalThis.prisma ??= new PrismaClient({
    adapter: new PrismaBetterSqlite3({ url: connectionString })
  });

  return globalThis.prisma;
}
