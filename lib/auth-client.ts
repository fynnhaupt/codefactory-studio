import { createAuthClient } from 'better-auth/react';
import { adminClient, inferAdditionalFields } from 'better-auth/client/plugins';
import { ac, roles, adminRoles } from './permissions';
import { getAuth } from './auth';

export const authClient = createAuthClient({
  plugins: [
    inferAdditionalFields<ReturnType<typeof getAuth>>(),
    adminClient({
      ac,
      roles,
      adminRoles
    })
  ]
});
