import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { spotInstanceRequestSchema, type SpotInstanceRequest } from "./spot-instance-request.js";

export type RequestSpotInstancesResult = {
  /** The Spot Instance requests. */
  spotInstanceRequests?: SpotInstanceRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const requestSpotInstancesResultSchema: Schema<RequestSpotInstancesResult> =
  s.object<RequestSpotInstancesResult>(
    {
      spotInstanceRequests: s.optional(s.array(s.lazy(() => spotInstanceRequestSchema))),
      _keysMap: {
        spotInstanceRequests: "SpotInstanceRequests",
      },
    },
    { additionalProperties: s.json() },
  );
