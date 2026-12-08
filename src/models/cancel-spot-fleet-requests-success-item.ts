import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  currentSpotFleetRequestStateSchema,
  type CurrentSpotFleetRequestState,
} from "./current-spot-fleet-request-state.js";
import {
  previousSpotFleetRequestStateSchema,
  type PreviousSpotFleetRequestState,
} from "./previous-spot-fleet-request-state.js";

export type CancelSpotFleetRequestsSuccessItem = {
  /** The current state of the Spot Fleet request. */
  currentSpotFleetRequestState?: CurrentSpotFleetRequestState;
  /** The previous state of the Spot Fleet request. */
  previousSpotFleetRequestState?: PreviousSpotFleetRequestState;
  /** The ID of the Spot Fleet request. */
  spotFleetRequestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelSpotFleetRequestsSuccessItemSchema: Schema<CancelSpotFleetRequestsSuccessItem> =
  s.object<CancelSpotFleetRequestsSuccessItem>(
    {
      currentSpotFleetRequestState: s.optional(s.lazy(() => currentSpotFleetRequestStateSchema)),
      previousSpotFleetRequestState: s.optional(s.lazy(() => previousSpotFleetRequestStateSchema)),
      spotFleetRequestId: s.optional(s.string()),
      _keysMap: {
        currentSpotFleetRequestState: "CurrentSpotFleetRequestState",
        previousSpotFleetRequestState: "PreviousSpotFleetRequestState",
        spotFleetRequestId: "SpotFleetRequestId",
      },
    },
    { additionalProperties: s.json() },
  );
