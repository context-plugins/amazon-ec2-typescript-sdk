import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionMoveCapacityReservationInstancesRequest = {
  /** @default "MoveCapacityReservationInstances" */
  action?: "MoveCapacityReservationInstances";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensure Idempotency.
   */
  clientToken?: string;
  /** The ID of the Capacity Reservation from which you want to move capacity. */
  sourceCapacityReservationId: string;
  /** The ID of the Capacity Reservation that you want to move capacity into. */
  destinationCapacityReservationId: string;
  /** The number of instances that you want to move from the source Capacity Reservation. */
  instanceCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionMoveCapacityReservationInstancesRequestSchema: Schema<ActionMoveCapacityReservationInstancesRequest> =
  s.object<ActionMoveCapacityReservationInstancesRequest>(
    {
      action: s.defaulted(s.literal("MoveCapacityReservationInstances"), "MoveCapacityReservationInstances"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      clientToken: s.optional(s.string()),
      sourceCapacityReservationId: s.string(),
      destinationCapacityReservationId: s.string(),
      instanceCount: s.int(),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        clientToken: "ClientToken",
        sourceCapacityReservationId: "SourceCapacityReservationId",
        destinationCapacityReservationId: "DestinationCapacityReservationId",
        instanceCount: "InstanceCount",
      },
    },
    { additionalProperties: s.json() },
  );
