import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeReservedInstancesListingsRequest = {
  /** @default "DescribeReservedInstancesListings" */
  action?: "DescribeReservedInstancesListings";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** One or more Reserved Instance IDs. */
  reservedInstancesId?: string;
  /** One or more Reserved Instance listing IDs. */
  reservedInstancesListingId?: string;
  /**
   * One or more filters. reserved-instances-id - The ID of the Reserved Instances.
   * reserved-instances-listing-id - The ID of the Reserved Instances listing. status - The status
   * of the Reserved Instance listing (pending | active | cancelled | closed). status-message - The
   * reason for the status.
   */
  filters?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeReservedInstancesListingsRequestSchema: Schema<ActionDescribeReservedInstancesListingsRequest> =
  s.object<ActionDescribeReservedInstancesListingsRequest>(
    {
      action: s.defaulted(
        s.literal("DescribeReservedInstancesListings"),
        "DescribeReservedInstancesListings",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      reservedInstancesId: s.optional(s.string()),
      reservedInstancesListingId: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        reservedInstancesId: "ReservedInstancesId",
        reservedInstancesListingId: "ReservedInstancesListingId",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
