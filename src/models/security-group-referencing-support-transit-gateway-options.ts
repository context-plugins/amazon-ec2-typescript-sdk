import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Enables you to reference a security group across VPCs attached to a transit gateway to simplify
 * security group management. This option is disabled by default.
 */
export const SecurityGroupReferencingSupportTransitGatewayOptions = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type SecurityGroupReferencingSupportTransitGatewayOptions =
  | (typeof SecurityGroupReferencingSupportTransitGatewayOptions)[keyof typeof SecurityGroupReferencingSupportTransitGatewayOptions]
  | (string & {});

export const securityGroupReferencingSupportTransitGatewayOptionsSchema: EnumSchema<SecurityGroupReferencingSupportTransitGatewayOptions> =
  s.enumOf<SecurityGroupReferencingSupportTransitGatewayOptions>(
    SecurityGroupReferencingSupportTransitGatewayOptions,
  );
