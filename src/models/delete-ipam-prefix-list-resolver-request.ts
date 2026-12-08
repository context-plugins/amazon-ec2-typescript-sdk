import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteIpamPrefixListResolverRequest = {
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the IPAM prefix list resolver to delete. */
  ipamPrefixListResolverId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteIpamPrefixListResolverRequestSchema: Schema<DeleteIpamPrefixListResolverRequest> =
  s.object<DeleteIpamPrefixListResolverRequest>(
    {
      dryRun: s.optional(s.boolean()),
      ipamPrefixListResolverId: s.string(),
      _keysMap: {
        dryRun: "DryRun",
        ipamPrefixListResolverId: "IpamPrefixListResolverId",
      },
    },
    { additionalProperties: s.json() },
  );
