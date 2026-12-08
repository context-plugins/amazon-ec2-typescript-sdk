import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";
import {
  offeringClassVariantOinadhSchema,
  type OfferingClassVariantOinadh,
} from "./offering-class-variant-oinadh.js";
import { offeringTypeSchema, type OfferingType } from "./offering-type.js";

export type ActionDescribeReservedInstancesRequest = {
  /** @default "DescribeReservedInstances" */
  action?: "DescribeReservedInstances";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** Describes whether the Reserved Instance is Standard or Convertible. */
  offeringClass?: OfferingClassVariantOinadh;
  /**
   * One or more Reserved Instance IDs. Default: Describes all your Reserved Instances, or only
   * those otherwise specified.
   */
  reservedInstancesIds?: string[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * One or more filters. availability-zone - The Availability Zone where the Reserved Instance can
   * be used. availability-zone-id - The ID of the Availability Zone where the Reserved Instance can
   * be used. duration - The duration of the Reserved Instance (one year or three years), in seconds
   * (31536000 | 94608000). end - The time when the Reserved Instance expires (for example,
   * 2015-08-07T11:54:42.000Z). fixed-price - The purchase price of the Reserved Instance (for
   * example, 9800.0). instance-type - The instance type that is covered by the reservation. scope -
   * The scope of the Reserved Instance (Regi
   */
  filters?: Filter[];
  /**
   * The Reserved Instance offering type. If you are using tools that predate the 2011-11-01 API
   * version, you only have access to the Medium Utilization Reserved Instance offering type.
   */
  offeringType?: OfferingType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeReservedInstancesRequestSchema: Schema<ActionDescribeReservedInstancesRequest> =
  s.object<ActionDescribeReservedInstancesRequest>(
    {
      action: s.defaulted(s.literal("DescribeReservedInstances"), "DescribeReservedInstances"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      offeringClass: s.optional(s.lazy(() => offeringClassVariantOinadhSchema)),
      reservedInstancesIds: s.optional(s.array(s.string())),
      dryRun: s.optional(s.boolean()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      offeringType: s.optional(s.lazy(() => offeringTypeSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        offeringClass: "OfferingClass",
        reservedInstancesIds: "ReservedInstancesIds",
        dryRun: "DryRun",
        filters: "Filters",
        offeringType: "OfferingType",
      },
    },
    { additionalProperties: s.json() },
  );
