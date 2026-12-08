import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionModifyCapacityReservationFleetRequest = {
  /** @default "ModifyCapacityReservationFleet" */
  action?: "ModifyCapacityReservationFleet";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the Capacity Reservation Fleet to modify. */
  capacityReservationFleetId: string;
  /**
   * The total number of capacity units to be reserved by the Capacity Reservation Fleet. This
   * value, together with the instance type weights that you assign to each instance type used by
   * the Fleet determine the number of instances for which the Fleet reserves capacity. Both values
   * are based on units that make sense for your workload. For more information, see Total target
   * capacity in the Amazon EC2 User Guide.
   */
  totalTargetCapacity?: number;
  /**
   * The date and time at which the Capacity Reservation Fleet expires. When the Capacity
   * Reservation Fleet expires, its state changes to expired and all of the Capacity Reservations in
   * the Fleet expire. The Capacity Reservation Fleet expires within an hour after the specified
   * time. For example, if you specify 5/31/2019, 13:30:55, the Capacity Reservation Fleet is
   * guaranteed to expire between 13:30:55 and 14:30:55 on 5/31/2019. You can't specify EndDate and
   * RemoveEndDate in the same request.
   */
  endDate?: Date;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * Indicates whether to remove the end date from the Capacity Reservation Fleet. If you remove the
   * end date, the Capacity Reservation Fleet does not expire and it remains active until you
   * explicitly cancel it using the CancelCapacityReservationFleet action. You can't specify
   * RemoveEndDate and EndDate in the same request.
   */
  removeEndDate?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyCapacityReservationFleetRequestSchema: Schema<ActionModifyCapacityReservationFleetRequest> =
  s.object<ActionModifyCapacityReservationFleetRequest>(
    {
      action: s.defaulted(s.literal("ModifyCapacityReservationFleet"), "ModifyCapacityReservationFleet"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      capacityReservationFleetId: s.string(),
      totalTargetCapacity: s.optional(s.int()),
      endDate: s.optional(s.dateTime()),
      dryRun: s.optional(s.boolean()),
      removeEndDate: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        capacityReservationFleetId: "CapacityReservationFleetId",
        totalTargetCapacity: "TotalTargetCapacity",
        endDate: "EndDate",
        dryRun: "DryRun",
        removeEndDate: "RemoveEndDate",
      },
    },
    { additionalProperties: s.json() },
  );
