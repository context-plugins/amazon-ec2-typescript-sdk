import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDescribeCapacityBlockOfferingsRequest = {
  /** @default "DescribeCapacityBlockOfferings" */
  action?: "DescribeCapacityBlockOfferings";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The type of instance for which the Capacity Block offering reserves capacity. */
  instanceType?: string;
  /**
   * The number of instances for which to reserve capacity. Each Capacity Block can have up to 64
   * instances, and you can have up to 256 instances across Capacity Blocks.
   */
  instanceCount?: number;
  /** The earliest start date for the Capacity Block offering. */
  startDateRange?: Date;
  /** The latest end date for the Capacity Block offering. */
  endDateRange?: Date;
  /**
   * The reservation duration for the Capacity Block, in hours. You must specify the duration in
   * 1-day increments up 14 days, and in 7-day increments up to 182 days.
   */
  capacityDurationHours: number;
  /** The token to use to retrieve the next page of results. */
  nextToken?: string;
  /**
   * The maximum number of items to return for this request. To get the next page of items, make
   * another request with the token returned in the output. For more information, see Pagination.
   */
  maxResults?: number;
  /** The EC2 UltraServer type of the Capacity Block offerings. */
  ultraserverType?: string;
  /** The number of EC2 UltraServers in the offerings. */
  ultraserverCount?: number;
  /**
   * Include all Availability Zones and Local Zones, regardless of your opt-in status. If you do not
   * use this parameter, the results include available offerings from all Availability Zones in the
   * Amazon Web Services Region and Local Zones you are opted into.
   */
  allAvailabilityZones?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeCapacityBlockOfferingsRequestSchema: Schema<ActionDescribeCapacityBlockOfferingsRequest> =
  s.object<ActionDescribeCapacityBlockOfferingsRequest>(
    {
      action: s.defaulted(s.literal("DescribeCapacityBlockOfferings"), "DescribeCapacityBlockOfferings"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      instanceType: s.optional(s.string()),
      instanceCount: s.optional(s.int()),
      startDateRange: s.optional(s.dateTime()),
      endDateRange: s.optional(s.dateTime()),
      capacityDurationHours: s.int(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      ultraserverType: s.optional(s.string()),
      ultraserverCount: s.optional(s.int()),
      allAvailabilityZones: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        instanceType: "InstanceType",
        instanceCount: "InstanceCount",
        startDateRange: "StartDateRange",
        endDateRange: "EndDateRange",
        capacityDurationHours: "CapacityDurationHours",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        ultraserverType: "UltraserverType",
        ultraserverCount: "UltraserverCount",
        allAvailabilityZones: "AllAvailabilityZones",
      },
    },
    { additionalProperties: s.json() },
  );
