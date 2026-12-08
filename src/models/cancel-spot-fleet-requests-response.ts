import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cancelSpotFleetRequestsErrorItemSchema,
  type CancelSpotFleetRequestsErrorItem,
} from "./cancel-spot-fleet-requests-error-item.js";
import {
  cancelSpotFleetRequestsSuccessItemSchema,
  type CancelSpotFleetRequestsSuccessItem,
} from "./cancel-spot-fleet-requests-success-item.js";

export type CancelSpotFleetRequestsResponse = {
  /** Information about the Spot Fleet requests that are successfully canceled. */
  successfulFleetRequests?: CancelSpotFleetRequestsSuccessItem[];
  /** Information about the Spot Fleet requests that are not successfully canceled. */
  unsuccessfulFleetRequests?: CancelSpotFleetRequestsErrorItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelSpotFleetRequestsResponseSchema: Schema<CancelSpotFleetRequestsResponse> =
  s.object<CancelSpotFleetRequestsResponse>(
    {
      successfulFleetRequests: s.optional(s.array(s.lazy(() => cancelSpotFleetRequestsSuccessItemSchema))),
      unsuccessfulFleetRequests: s.optional(s.array(s.lazy(() => cancelSpotFleetRequestsErrorItemSchema))),
      _keysMap: {
        successfulFleetRequests: "SuccessfulFleetRequests",
        unsuccessfulFleetRequests: "UnsuccessfulFleetRequests",
      },
    },
    { additionalProperties: s.json() },
  );
