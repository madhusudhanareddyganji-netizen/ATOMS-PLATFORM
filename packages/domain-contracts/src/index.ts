// Foundation contracts only; no authentication or transaction authority.
export type Scope = Readonly<{tenantId:string; legalEntityId:string; facilityId:string}>;
export type Money = Readonly<{currency:string; minorUnits:string; scale:number}>;
export function money(currency:string, minorUnits:string, scale:number): Money {
  if (!/^[A-Z]{3}$/.test(currency) || !/^(0|-?[1-9][0-9]{0,29})$/.test(minorUnits) || !Number.isInteger(scale) || scale<0 || scale>6) throw new Error("Invalid money representation");
  return Object.freeze({currency,minorUnits,scale});
}
export function addMoney(a:Money,b:Money):Money {
  a=money(a.currency,a.minorUnits,a.scale); b=money(b.currency,b.minorUnits,b.scale);
  if(a.currency!==b.currency || a.scale!==b.scale) throw new Error("Currency or scale mismatch");
  return money(a.currency,(BigInt(a.minorUnits)+BigInt(b.minorUnits)).toString(),a.scale);
}
export type EventEnvelope = Readonly<{eventId:string; type:string; schemaVersion:number; occurredAt:string; scope:Scope; aggregateId:string; aggregateVersion:number; correlationId:string; causationId:string|null; producer:string; payload:unknown}>;
