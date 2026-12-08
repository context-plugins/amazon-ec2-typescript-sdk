import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteQueuedReservedInstancesRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The IDs of the Reserved Instances. */
  reservedInstancesIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteQueuedReservedInstancesRequestSchema: Schema<DeleteQueuedReservedInstancesRequest> =
  s.object<DeleteQueuedReservedInstancesRequest>(
    {
      dryRun: s.optional(s.boolean()),
      reservedInstancesIds: s.array(s.string()),
      _keysMap: {
        dryRun: "DryRun",
        reservedInstancesIds: "ReservedInstancesIds",
      },
    },
    { additionalProperties: s.json() },
  );
