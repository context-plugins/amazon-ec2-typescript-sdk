import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trafficMirrorTargetSchema, type TrafficMirrorTarget } from "./traffic-mirror-target.js";

export type CreateTrafficMirrorTargetResult = {
  trafficMirrorTarget?: TrafficMirrorTarget;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see How to ensure idempotency.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTrafficMirrorTargetResultSchema: Schema<CreateTrafficMirrorTargetResult> =
  s.object<CreateTrafficMirrorTargetResult>(
    {
      trafficMirrorTarget: s.optional(s.lazy(() => trafficMirrorTargetSchema)),
      clientToken: s.optional(s.string()),
      _keysMap: {
        trafficMirrorTarget: "TrafficMirrorTarget",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
