import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CapacityReservationTargetResponse = {
  /** The ID of the targeted Capacity Reservation. */
  capacityReservationId?: string;
  /** The ARN of the targeted Capacity Reservation group. */
  capacityReservationResourceGroupArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityReservationTargetResponseSchema: Schema<CapacityReservationTargetResponse> =
  s.object<CapacityReservationTargetResponse>(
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
