import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to exclude egress-only internet gateway resource from account-level encryption
 * enforcement.
 */
export const EgressOnlyInternetGatewayEnable = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type EgressOnlyInternetGatewayEnable =
  | (typeof EgressOnlyInternetGatewayEnable)[keyof typeof EgressOnlyInternetGatewayEnable]
  | (string & {});

export const egressOnlyInternetGatewayEnableSchema: EnumSchema<EgressOnlyInternetGatewayEnable> =
  s.enumOf<EgressOnlyInternetGatewayEnable>(EgressOnlyInternetGatewayEnable);
