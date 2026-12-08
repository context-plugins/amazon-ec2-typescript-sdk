import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  applyCancellationChargesSchema,
  type ApplyCancellationCharges,
} from "./apply-cancellation-charges.js";

export type ActionCancelCapacityReservationRequest = {
  /** @default "CancelCapacityReservation" */
  action?: "CancelCapacityReservation";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the Capacity Reservation to be cancelled. */
  capacityReservationId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * Specifies the cancellation charge type to apply when cancelling a future-dated Capacity
   * Reservation during its commitment duration. Possible values include commitment-wind-down, which
   * continues billing for the remaining commitment duration without delivering capacity.
   */
  applyCancellationCharges?: ApplyCancellationCharges;
  /**
   * The ID of the cancellation quote to use for the cancellation. You can generate a cancellation
   * quote by using the CreateCapacityReservationCancellationQuote action. The cancellation quote
   * must be in an active state.
   */
  quoteId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCancelCapacityReservationRequestSchema: Schema<ActionCancelCapacityReservationRequest> =
  s.object<ActionCancelCapacityReservationRequest>(
    {
      action: s.defaulted(s.literal("CancelCapacityReservation"), "CancelCapacityReservation"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      capacityReservationId: s.string(),
      dryRun: s.optional(s.boolean()),
      applyCancellationCharges: s.optional(s.lazy(() => applyCancellationChargesSchema)),
      quoteId: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        capacityReservationId: "CapacityReservationId",
        dryRun: "DryRun",
        applyCancellationCharges: "ApplyCancellationCharges",
        quoteId: "QuoteId",
      },
    },
    { additionalProperties: s.json() },
  );
