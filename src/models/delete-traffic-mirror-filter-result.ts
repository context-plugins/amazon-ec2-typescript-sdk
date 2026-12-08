import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteTrafficMirrorFilterResult = {
  /** The ID of the Traffic Mirror filter. */
  trafficMirrorFilterId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTrafficMirrorFilterResultSchema: Schema<DeleteTrafficMirrorFilterResult> =
  s.object<DeleteTrafficMirrorFilterResult>(
    {
      trafficMirrorFilterId: s.optional(s.string()),
      _keysMap: {
        trafficMirrorFilterId: "TrafficMirrorFilterId",
      },
    },
    { additionalProperties: s.json() },
  );
