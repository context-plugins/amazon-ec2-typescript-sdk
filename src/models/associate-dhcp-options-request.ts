import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssociateDhcpOptionsRequest = {
  /** The ID of the DHCP options set, or default to associate no DHCP options with the VPC. */
  dhcpOptionsId: string;
  /** The ID of the VPC. */
  vpcId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateDhcpOptionsRequestSchema: Schema<AssociateDhcpOptionsRequest> =
  s.object<AssociateDhcpOptionsRequest>(
    {
      dhcpOptionsId: s.string(),
      vpcId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        dhcpOptionsId: "DhcpOptionsId",
        vpcId: "VpcId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
