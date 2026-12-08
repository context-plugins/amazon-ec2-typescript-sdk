import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  adjustmentStatusModifyCapacityReservationResultSchema,
  type AdjustmentStatusModifyCapacityReservationResult,
} from "./adjustment-status-modify-capacity-reservation-result.js";
import {
  capacityReservationAdjustmentDetailsSchema,
  type CapacityReservationAdjustmentDetails,
} from "./capacity-reservation-adjustment-details.js";

export type ModifyCapacityReservationResult = {
  /** Returns true if the request succeeds; otherwise, it returns an error. */
  return?: boolean;
  /**
   * The status of the requested modification. For a description of each possible value, see the
   * adjustmentStatus field of the CapacityReservation data type.
   */
  adjustmentStatus?: AdjustmentStatusModifyCapacityReservationResult;
  adjustmentDetails?: CapacityReservationAdjustmentDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyCapacityReservationResultSchema: Schema<ModifyCapacityReservationResult> =
  s.object<ModifyCapacityReservationResult>(
    {
      return: s.optional(s.boolean()),
      adjustmentStatus: s.optional(s.lazy(() => adjustmentStatusModifyCapacityReservationResultSchema)),
      adjustmentDetails: s.optional(s.lazy(() => capacityReservationAdjustmentDetailsSchema)),
      _keysMap: {
        return: "Return",
        adjustmentStatus: "AdjustmentStatus",
        adjustmentDetails: "AdjustmentDetails",
      },
    },
    { additionalProperties: s.json() },
  );
