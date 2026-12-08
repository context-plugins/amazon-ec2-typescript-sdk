import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cancelSpotFleetRequestsErrorSchema,
  type CancelSpotFleetRequestsError,
} from "./cancel-spot-fleet-requests-error.js";

export type CancelSpotFleetRequestsErrorItem = {
  error?: CancelSpotFleetRequestsError;
  /** The ID of the Spot Fleet request. */
  spotFleetRequestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelSpotFleetRequestsErrorItemSchema: Schema<CancelSpotFleetRequestsErrorItem> =
  s.object<CancelSpotFleetRequestsErrorItem>(
    {
      error: s.optional(s.lazy(() => cancelSpotFleetRequestsErrorSchema)),
      spotFleetRequestId: s.optional(s.string()),
      _keysMap: {
        error: "Error",
        spotFleetRequestId: "SpotFleetRequestId",
      },
    },
    { additionalProperties: s.json() },
  );
