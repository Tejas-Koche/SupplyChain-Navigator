/** Organization-scoped storage helpers. In production these keys map to database
 * rows protected by RLS; in demo mode they keep each workspace isolated in-browser. */
export const organizationIdFromUsername = (username:string) => `org-${username.trim().toLowerCase().replace(/[^a-z0-9-]/g,'-')}`;
export const workspaceStorageKey = (organizationId:string, resource:string) => `scn:${organizationId}:${resource}`;
