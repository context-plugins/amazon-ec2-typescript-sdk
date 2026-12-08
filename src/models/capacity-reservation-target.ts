import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CapacityReservationTarget = {
  /** The ID of the Capacity Reservation in which to run the instance. */
  capacityReservationId?: string;
  /** The ARN of the Capacity Reservation resource group in which to run the instance. */
  capacityReservationResourceGroupArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityReservationTargetSchema: Schema<CapacityReservationTarget> =
  s.object<CapacityReservationTarget>(
    {
      capacityReservationId: s.optional(s.string()),
      capacityReservationResourceGroupArn: s.optional(s.string()),
      _keysMap: {
        capacityReservationId: "CapacityReservationId",
        capacityReservationResourceGroupArn: "CapacityReservationResourceGroupArn",
      },
    },
    { additionalProperties: s.json() },
  );
