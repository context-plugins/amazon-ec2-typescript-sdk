import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteTrafficMirrorSessionResult = {
  /** The ID of the deleted Traffic Mirror session. */
  trafficMirrorSessionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTrafficMirrorSessionResultSchema: Schema<DeleteTrafficMirrorSessionResult> =
  s.object<DeleteTrafficMirrorSessionResult>(
    {
      trafficMirrorSessionId: s.optional(s.string()),
      _keysMap: {
        trafficMirrorSessionId: "TrafficMirrorSessionId",
      },
    },
    { additionalProperties: s.json() },
  );
