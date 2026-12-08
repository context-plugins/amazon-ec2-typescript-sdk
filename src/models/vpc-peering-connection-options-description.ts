import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VpcPeeringConnectionOptionsDescription = {
  /**
   * Indicates whether a local VPC can resolve public DNS hostnames to private IP addresses when
   * queried from instances in a peer VPC.
   */
  allowDnsResolutionFromRemoteVpc?: boolean;
  /** Deprecated. */
  allowEgressFromLocalClassicLinkToRemoteVpc?: boolean;
  /** Deprecated. */
  allowEgressFromLocalVpcToRemoteClassicLink?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcPeeringConnectionOptionsDescriptionSchema: Schema<VpcPeeringConnectionOptionsDescription> =
  s.object<VpcPeeringConnectionOptionsDescription>(
    {
      allowDnsResolutionFromRemoteVpc: s.optional(s.boolean()),
      allowEgressFromLocalClassicLinkToRemoteVpc: s.optional(s.boolean()),
      allowEgressFromLocalVpcToRemoteClassicLink: s.optional(s.boolean()),
      _keysMap: {
        allowDnsResolutionFromRemoteVpc: "AllowDnsResolutionFromRemoteVpc",
        allowEgressFromLocalClassicLinkToRemoteVpc: "AllowEgressFromLocalClassicLinkToRemoteVpc",
        allowEgressFromLocalVpcToRemoteClassicLink: "AllowEgressFromLocalVpcToRemoteClassicLink",
      },
    },
    { additionalProperties: s.json() },
  );
