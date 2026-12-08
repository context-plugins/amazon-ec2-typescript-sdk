import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trafficMirrorSessionSchema, type TrafficMirrorSession } from "./traffic-mirror-session.js";

export type CreateTrafficMirrorSessionResult = {
  trafficMirrorSession?: TrafficMirrorSession;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see How to ensure idempotency.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTrafficMirrorSessionResultSchema: Schema<CreateTrafficMirrorSessionResult> =
  s.object<CreateTrafficMirrorSessionResult>(
    {
      trafficMirrorSession: s.optional(s.lazy(() => trafficMirrorSessionSchema)),
      clientToken: s.optional(s.string()),
      _keysMap: {
        trafficMirrorSession: "TrafficMirrorSession",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
