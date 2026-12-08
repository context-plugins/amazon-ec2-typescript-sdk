import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cancelledSpotInstanceRequestSchema,
  type CancelledSpotInstanceRequest,
} from "./cancelled-spot-instance-request.js";

export type CancelSpotInstanceRequestsResult = {
  /** The Spot Instance requests. */
  cancelledSpotInstanceRequests?: CancelledSpotInstanceRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelSpotInstanceRequestsResultSchema: Schema<CancelSpotInstanceRequestsResult> =
  s.object<CancelSpotInstanceRequestsResult>(
    {
      cancelledSpotInstanceRequests: s.optional(s.array(s.lazy(() => cancelledSpotInstanceRequestSchema))),
      _keysMap: {
        cancelledSpotInstanceRequests: "CancelledSpotInstanceRequests",
      },
    },
    { additionalProperties: s.json() },
  );
