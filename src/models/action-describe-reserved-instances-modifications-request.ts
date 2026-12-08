import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeReservedInstancesModificationsRequest = {
  /** @default "DescribeReservedInstancesModifications" */
  action?: "DescribeReservedInstancesModifications";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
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

export const actionDescribeReservedInstancesModificationsRequestSchema: Schema<ActionDescribeReservedInstancesModificationsRequest> =
  s.object<ActionDescribeReservedInstancesModificationsRequest>(
    {
      action: s.defaulted(
        s.literal("DescribeReservedInstancesModifications"),
        "DescribeReservedInstancesModifications",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      reservedInstancesModificationIds: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        reservedInstancesModificationIds: "ReservedInstancesModificationIds",
        nextToken: "NextToken",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
