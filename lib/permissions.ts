import { createAccessControl } from 'better-auth/plugins/access';
import { defaultStatements } from 'better-auth/plugins/admin/access';

const statement = {
  ...defaultStatements
} as const;

export const ac = createAccessControl(statement);

const owner = ac.newRole(ac.statements);

const admin = ac.newRole({
  ...ac.statements,
  user: ac.statements.user.filter((a) => a !== 'impersonate-admins')
});

const user = ac.newRole({});

// Order of roles matters for permission evaluation
export const roles = {
  owner,
  admin,
  user
};

export const adminRoles = ['admin', 'owner'];

export function getRoles(role: unknown) {
  if (typeof role !== 'string' && !Array.isArray(role)) return [];
  if (Array.isArray(role) && role.length <= 0) return [];
  if (Array.isArray(role) && role.some((r) => typeof r !== 'string')) return [];
  if (Array.isArray(role)) role = role.join(',');
  return (role as string).split(',').filter((r) => r in roles) as (keyof typeof roles)[];
}

export function getHighestRoleIndex(role: unknown) {
  return Math.min(
    ...getRoles(role).map((r) => {
      const permissionIndex = Object.keys(roles).indexOf(r);
      return permissionIndex === -1 ? Object.keys(roles).length : permissionIndex;
    })
  );
}
