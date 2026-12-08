import { createAuthClient } from 'better-auth/react';
import { inferAdditionalFields } from 'better-auth/client/plugins';
import { getAuth } from './auth';

export const authClient = createAuthClient({
  plugins: [inferAdditionalFields<ReturnType<typeof getAuth>>()]
});
