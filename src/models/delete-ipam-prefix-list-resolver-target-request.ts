import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteIpamPrefixListResolverTargetRequest = {
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the IPAM prefix list resolver target to delete. */
  ipamPrefixListResolverTargetId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteIpamPrefixListResolverTargetRequestSchema: Schema<DeleteIpamPrefixListResolverTargetRequest> =
  s.object<DeleteIpamPrefixListResolverTargetRequest>(
    {
      dryRun: s.optional(s.boolean()),
      ipamPrefixListResolverTargetId: s.string(),
      _keysMap: {
        dryRun: "DryRun",
        ipamPrefixListResolverTargetId: "IpamPrefixListResolverTargetId",
      },
    },
    { additionalProperties: s.json() },
  );
