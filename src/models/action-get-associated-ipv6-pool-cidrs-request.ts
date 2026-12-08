import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetAssociatedIpv6PoolCidrsRequest = {
  /** @default "GetAssociatedIpv6PoolCidrs" */
  action?: "GetAssociatedIpv6PoolCidrs";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the IPv6 address pool. */
  poolId: string;
  /** The token for the next page of results. */
  nextToken?: string;
  /**
   * The maximum number of results to return with a single call. To retrieve the remaining results,
   * make another call with the returned nextToken value.
   */
  maxResults?: number;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetAssociatedIpv6PoolCidrsRequestSchema: Schema<ActionGetAssociatedIpv6PoolCidrsRequest> =
  s.object<ActionGetAssociatedIpv6PoolCidrsRequest>(
    {
      action: s.defaulted(s.literal("GetAssociatedIpv6PoolCidrs"), "GetAssociatedIpv6PoolCidrs"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      poolId: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        poolId: "PoolId",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
