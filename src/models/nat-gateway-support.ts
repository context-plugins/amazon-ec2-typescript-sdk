import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of NAT gateway support for the attachment. Only the owner of the transit gateway
 * receives this parameter.
 */
export const NatGatewaySupport = {
  Enabled: "enabled",
  Disabled: "disabled",
  Enabling: "enabling",
  Disabling: "disabling",
} as const;
export type NatGatewaySupport = (typeof NatGatewaySupport)[keyof typeof NatGatewaySupport] | (string & {});

export const natGatewaySupportSchema: EnumSchema<NatGatewaySupport> =
  s.enumOf<NatGatewaySupport>(NatGatewaySupport);
