export enum Roles {
  ADMIN = 1,
  RM = 2,
  LA = 3,
  CFO = 4,
  CUSTOMER = 5,
}

export const RoleNames: Record<Roles, string> = {
  [Roles.ADMIN]: "admin",
  [Roles.RM]: "rm",
  [Roles.LA]: "la",
  [Roles.CFO]: "cfo",
  [Roles.CUSTOMER]: "customer",
};

export type RoleNameTypes = (typeof RoleNames)[keyof typeof RoleNames];

// Create a reverse map (string → number)
export const RoleValues: Record<string, Roles> = Object.entries(
  RoleNames
).reduce((acc, [key, value]) => {
  acc[value] = Number(key) as Roles;
  return acc;
}, {} as Record<string, Roles>);
