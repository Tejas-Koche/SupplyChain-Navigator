import { describe, expect, it } from 'vitest';
import { organizationIdFromUsername, workspaceStorageKey } from './workspace';

describe('organization workspace isolation', () => {
  it('normalizes unique organization usernames into stable ids', () => {
    expect(organizationIdFromUsername('Walmart')).toBe('org-walmart');
    expect(organizationIdFromUsername('Target North America')).toBe('org-target-north-america');
  });
  it('never shares resource keys between organizations', () => {
    expect(workspaceStorageKey('org-walmart','skus')).not.toBe(workspaceStorageKey('org-target','skus'));
  });
});
