import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether the NAT gateway supports public or private connectivity. */
export const ConnectivityTypeNatGateway = {
  Private: "private",
  Public: "public",
} as const;
export type ConnectivityTypeNatGateway =
  | (typeof ConnectivityTypeNatGateway)[keyof typeof ConnectivityTypeNatGateway]
  | (string & {});

export const connectivityTypeNatGatewaySchema: EnumSchema<ConnectivityTypeNatGateway> =
  s.enumOf<ConnectivityTypeNatGateway>(ConnectivityTypeNatGateway);
