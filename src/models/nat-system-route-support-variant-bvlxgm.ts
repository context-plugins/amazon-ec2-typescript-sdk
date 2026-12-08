import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the transit gateway installs routes for the NAT CIDRs in the route tables to
 * which the attachment propagates. For VPC attachments, the transit gateway always installs these
 * routes. You can enable or disable this option only for Amazon Web Services Direct Connect gateway
 * attachments and Site-to-Site VPN attachments that use dynamic routing. For these attachments, the
 * default is enable. If you omit this parameter, the current value doesn't change.
 */
export const NatSystemRouteSupportVariantBvlxgm = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type NatSystemRouteSupportVariantBvlxgm =
  | (typeof NatSystemRouteSupportVariantBvlxgm)[keyof typeof NatSystemRouteSupportVariantBvlxgm]
  | (string & {});

export const natSystemRouteSupportVariantBvlxgmSchema: EnumSchema<NatSystemRouteSupportVariantBvlxgm> =
  s.enumOf<NatSystemRouteSupportVariantBvlxgm>(NatSystemRouteSupportVariantBvlxgm);
