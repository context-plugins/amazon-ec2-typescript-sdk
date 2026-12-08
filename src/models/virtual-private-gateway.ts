import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The exclusion configuration for virtual private gateway resource. */
export const VirtualPrivateGateway = {
  Enabling: "enabling",
  Enabled: "enabled",
  Disabling: "disabling",
  Disabled: "disabled",
} as const;
export type VirtualPrivateGateway =
  | (typeof VirtualPrivateGateway)[keyof typeof VirtualPrivateGateway]
  | (string & {});

export const virtualPrivateGatewaySchema: EnumSchema<VirtualPrivateGateway> =
  s.enumOf<VirtualPrivateGateway>(VirtualPrivateGateway);
