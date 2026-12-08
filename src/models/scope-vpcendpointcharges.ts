import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The scope of usage/charges for which the billing account is being modified. */
export const ScopeVpcendpointcharges = {
  VpcEndpointCharges: "vpc-endpoint-charges",
  ResourceGatewayCharges: "resource-gateway-charges",
} as const;
export type ScopeVpcendpointcharges =
  | (typeof ScopeVpcendpointcharges)[keyof typeof ScopeVpcendpointcharges]
  | (string & {});

export const scopeVpcendpointchargesSchema: EnumSchema<ScopeVpcendpointcharges> =
  s.enumOf<ScopeVpcendpointcharges>(ScopeVpcendpointcharges);
