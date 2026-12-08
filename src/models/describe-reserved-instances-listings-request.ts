import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type DescribeReservedInstancesListingsRequest = {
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

export const describeReservedInstancesListingsRequestSchema: Schema<DescribeReservedInstancesListingsRequest> =
  s.object<DescribeReservedInstancesListingsRequest>(
    {
      reservedInstancesId: s.optional(s.string()),
      reservedInstancesListingId: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        reservedInstancesId: "ReservedInstancesId",
        reservedInstancesListingId: "ReservedInstancesListingId",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
