import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trafficMirrorSessionSchema, type TrafficMirrorSession } from "./traffic-mirror-session.js";

export type ModifyTrafficMirrorSessionResult = {
  trafficMirrorSession?: TrafficMirrorSession;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyTrafficMirrorSessionResultSchema: Schema<ModifyTrafficMirrorSessionResult> =
  s.object<ModifyTrafficMirrorSessionResult>(
    {
      trafficMirrorSession: s.optional(s.lazy(() => trafficMirrorSessionSchema)),
      _keysMap: {
        trafficMirrorSession: "TrafficMirrorSession",
      },
    },
    { additionalProperties: s.json() },
  );
