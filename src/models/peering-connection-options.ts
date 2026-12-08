import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PeeringConnectionOptions = {
  /**
   * If true, the public DNS hostnames of instances in the specified VPC resolve to private IP
   * addresses when queried from instances in the peer VPC.
   */
  allowDnsResolutionFromRemoteVpc?: boolean;
  /** Deprecated. */
  allowEgressFromLocalClassicLinkToRemoteVpc?: boolean;
  /** Deprecated. */
  allowEgressFromLocalVpcToRemoteClassicLink?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const peeringConnectionOptionsSchema: Schema<PeeringConnectionOptions> =
  s.object<PeeringConnectionOptions>(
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
