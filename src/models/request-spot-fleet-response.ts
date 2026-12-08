import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RequestSpotFleetResponse = {
  /** The ID of the Spot Fleet request. */
  spotFleetRequestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const requestSpotFleetResponseSchema: Schema<RequestSpotFleetResponse> =
  s.object<RequestSpotFleetResponse>(
    {
      spotFleetRequestId: s.optional(s.string()),
      _keysMap: {
        spotFleetRequestId: "SpotFleetRequestId",
      },
    },
    { additionalProperties: s.json() },
  );
