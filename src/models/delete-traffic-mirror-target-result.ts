import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteTrafficMirrorTargetResult = {
  /** The ID of the deleted Traffic Mirror target. */
  trafficMirrorTargetId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTrafficMirrorTargetResultSchema: Schema<DeleteTrafficMirrorTargetResult> =
  s.object<DeleteTrafficMirrorTargetResult>(
    {
      trafficMirrorTargetId: s.optional(s.string()),
      _keysMap: {
        trafficMirrorTargetId: "TrafficMirrorTargetId",
      },
    },
    { additionalProperties: s.json() },
  );
