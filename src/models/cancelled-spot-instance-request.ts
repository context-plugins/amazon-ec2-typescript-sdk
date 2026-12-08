import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateCancelledSpotInstanceRequestSchema,
  type StateCancelledSpotInstanceRequest,
} from "./state-cancelled-spot-instance-request.js";

export type CancelledSpotInstanceRequest = {
  /** The ID of the Spot Instance request. */
  spotInstanceRequestId?: string;
  /** The state of the Spot Instance request. */
  state?: StateCancelledSpotInstanceRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelledSpotInstanceRequestSchema: Schema<CancelledSpotInstanceRequest> =
  s.object<CancelledSpotInstanceRequest>(
    {
      spotInstanceRequestId: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateCancelledSpotInstanceRequestSchema)),
      _keysMap: {
        spotInstanceRequestId: "SpotInstanceRequestId",
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
