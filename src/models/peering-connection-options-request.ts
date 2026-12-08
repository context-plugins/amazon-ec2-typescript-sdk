import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PeeringConnectionOptionsRequest = {
  /**
   * If true, enables a local VPC to resolve public DNS hostnames to private IP addresses when
   * queried from instances in the peer VPC.
   */
  allowDnsResolutionFromRemoteVpc?: boolean;
  /** Deprecated. */
  allowEgressFromLocalClassicLinkToRemoteVpc?: boolean;
  /** Deprecated. */
  allowEgressFromLocalVpcToRemoteClassicLink?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const peeringConnectionOptionsRequestSchema: Schema<PeeringConnectionOptionsRequest> =
  s.object<PeeringConnectionOptionsRequest>(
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
