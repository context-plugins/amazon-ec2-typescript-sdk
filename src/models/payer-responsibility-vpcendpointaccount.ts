import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Amazon Web Services account to which the usage of VPC endpoint is charged. */
export const PayerResponsibilityVpcendpointaccount = {
  VpcEndpointAccount: "vpc-endpoint-account",
  ResourceGatewayAccount: "resource-gateway-account",
  VpcEndpointServiceAccount: "vpc-endpoint-service-account",
} as const;
export type PayerResponsibilityVpcendpointaccount =
  | (typeof PayerResponsibilityVpcendpointaccount)[keyof typeof PayerResponsibilityVpcendpointaccount]
  | (string & {});

export const payerResponsibilityVpcendpointaccountSchema: EnumSchema<PayerResponsibilityVpcendpointaccount> =
  s.enumOf<PayerResponsibilityVpcendpointaccount>(PayerResponsibilityVpcendpointaccount);
