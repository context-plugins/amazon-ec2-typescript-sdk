import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The scope of usage/charges. */
export const ScopePayerResponsibilityEntry = {
  VpcEndpointCharges: "vpc-endpoint-charges",
  ResourceGatewayCharges: "resource-gateway-charges",
} as const;
export type ScopePayerResponsibilityEntry =
  | (typeof ScopePayerResponsibilityEntry)[keyof typeof ScopePayerResponsibilityEntry]
  | (string & {});

export const scopePayerResponsibilityEntrySchema: EnumSchema<ScopePayerResponsibilityEntry> =
  s.enumOf<ScopePayerResponsibilityEntry>(ScopePayerResponsibilityEntry);
