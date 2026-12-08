import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { chronologicalOrderSchema, type ChronologicalOrder } from "./chronological-order.js";

export type ActionGetIpamRoutingPolicyRegistrationDeltasRequest = {
  /** @default "GetIpamRoutingPolicyRegistrationDeltas" */
  action?: "GetIpamRoutingPolicyRegistrationDeltas";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the IPAM internet registry association. */
  ipamInternetRegistryAssociationId: string;
  /** Filter results to a specific delta ID. */
  deltaId?: string;
  /** The start of the time range to filter deltas by. */
  startTime?: Date;
  /** The end of the time range to filter deltas by. */
  endTime?: Date;
  /** The chronological order to return results in. Valid values: forward | reverse. */
  chronologicalOrder?: ChronologicalOrder;
  /**
   * The maximum number of results to return in a single call. If not specified, all available
   * results are returned. To retrieve the remaining results, make another call with the returned
   * nextToken value.
   */
  maxResults?: number;
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetIpamRoutingPolicyRegistrationDeltasRequestSchema: Schema<ActionGetIpamRoutingPolicyRegistrationDeltasRequest> =
  s.object<ActionGetIpamRoutingPolicyRegistrationDeltasRequest>(
    {
      action: s.defaulted(
        s.literal("GetIpamRoutingPolicyRegistrationDeltas"),
        "GetIpamRoutingPolicyRegistrationDeltas",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamInternetRegistryAssociationId: s.string(),
      deltaId: s.optional(s.string()),
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      chronologicalOrder: s.optional(s.lazy(() => chronologicalOrderSchema)),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamInternetRegistryAssociationId: "IpamInternetRegistryAssociationId",
        deltaId: "DeltaId",
        startTime: "StartTime",
        endTime: "EndTime",
        chronologicalOrder: "ChronologicalOrder",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
