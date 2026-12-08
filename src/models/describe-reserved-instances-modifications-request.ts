import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type DescribeReservedInstancesModificationsRequest = {
  /** IDs for the submitted modification request. */
  reservedInstancesModificationIds?: string[];
  /** The token to retrieve the next page of results. */
  nextToken?: string;
  /**
   * One or more filters. client-token - The idempotency token for the modification request.
   * create-date - The time when the modification request was created. effective-date - The time
   * when the modification becomes effective. modification-result.reserved-instances-id - The ID for
   * the Reserved Instances created as part of the modification request. This ID is only available
   * when the status of the modification is fulfilled.
   * modification-result.target-configuration.availability-zone - The Availability Zone for the new
   * Reserved Instances. modification-result.target-configuration.availability-zone-id - T
   */
  filters?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeReservedInstancesModificationsRequestSchema: Schema<DescribeReservedInstancesModificationsRequest> =
  s.object<DescribeReservedInstancesModificationsRequest>(
    {
      reservedInstancesModificationIds: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        reservedInstancesModificationIds: "ReservedInstancesModificationIds",
        nextToken: "NextToken",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
