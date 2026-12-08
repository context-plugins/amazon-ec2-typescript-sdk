import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to exclude internet gateway resource from account-level encryption enforcement.
 */
export const InternetGatewayEnable = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type InternetGatewayEnable =
  | (typeof InternetGatewayEnable)[keyof typeof InternetGatewayEnable]
  | (string & {});

export const internetGatewayEnableSchema: EnumSchema<InternetGatewayEnable> =
  s.enumOf<InternetGatewayEnable>(InternetGatewayEnable);
