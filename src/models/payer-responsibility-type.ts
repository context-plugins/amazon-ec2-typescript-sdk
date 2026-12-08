import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Amazon Web Services account to which the usage is charged. */
export const PayerResponsibilityType = {
  VpcEndpointAccount: "vpc-endpoint-account",
  ResourceGatewayAccount: "resource-gateway-account",
  VpcEndpointServiceAccount: "vpc-endpoint-service-account",
} as const;
export type PayerResponsibilityType =
  | (typeof PayerResponsibilityType)[keyof typeof PayerResponsibilityType]
  | (string & {});

export const payerResponsibilityTypeSchema: EnumSchema<PayerResponsibilityType> =
  s.enumOf<PayerResponsibilityType>(PayerResponsibilityType);
