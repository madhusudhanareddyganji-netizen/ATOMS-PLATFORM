// Dormant identity contracts. Not an authorization decision or token verifier.
export type PrincipalKind = 'platform' | 'business' | 'customer' | 'device';
export type AccountState = 'pending' | 'active' | 'suspended' | 'revoked';
export type IdentitySnapshot = Readonly<{id:string; kind:PrincipalKind; state:AccountState; securityVersion:number}>;
export function isCurrentIdentity(identity:IdentitySnapshot | null, version:number): boolean {
  return identity !== null && identity.state === 'active' && Number.isSafeInteger(version) && version > 0 && identity.securityVersion === version;
}
