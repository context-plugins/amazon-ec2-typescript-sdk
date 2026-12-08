import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDescribeCapacityBlockExtensionOfferingsRequest = {
  /** @default "DescribeCapacityBlockExtensionOfferings" */
  action?: "DescribeCapacityBlockExtensionOfferings";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The duration of the Capacity Block extension offering in hours. */
  capacityBlockExtensionDurationHours: number;
  /** The ID of the Capacity reservation to be extended. */
  capacityReservationId: string;
  /** The token to use to retrieve the next page of results. */
  nextToken?: string;
  /**
   * The maximum number of items to return for this request. To get the next page of items, make
   * another request with the token returned in the output. For more information, see Pagination.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeCapacityBlockExtensionOfferingsRequestSchema: Schema<ActionDescribeCapacityBlockExtensionOfferingsRequest> =
  s.object<ActionDescribeCapacityBlockExtensionOfferingsRequest>(
    {
      action: s.defaulted(
        s.literal("DescribeCapacityBlockExtensionOfferings"),
        "DescribeCapacityBlockExtensionOfferings",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      capacityBlockExtensionDurationHours: s.int(),
      capacityReservationId: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        capacityBlockExtensionDurationHours: "CapacityBlockExtensionDurationHours",
        capacityReservationId: "CapacityReservationId",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
