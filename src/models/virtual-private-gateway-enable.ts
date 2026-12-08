import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to exclude virtual private gateway resource from account-level encryption
 * enforcement.
 */
export const VirtualPrivateGatewayEnable = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type VirtualPrivateGatewayEnable =
  | (typeof VirtualPrivateGatewayEnable)[keyof typeof VirtualPrivateGatewayEnable]
  | (string & {});

export const virtualPrivateGatewayEnableSchema: EnumSchema<VirtualPrivateGatewayEnable> =
  s.enumOf<VirtualPrivateGatewayEnable>(VirtualPrivateGatewayEnable);
