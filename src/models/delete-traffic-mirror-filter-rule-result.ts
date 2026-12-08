import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteTrafficMirrorFilterRuleResult = {
  /** The ID of the deleted Traffic Mirror rule. */
  trafficMirrorFilterRuleId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTrafficMirrorFilterRuleResultSchema: Schema<DeleteTrafficMirrorFilterRuleResult> =
  s.object<DeleteTrafficMirrorFilterRuleResult>(
    {
      trafficMirrorFilterRuleId: s.optional(s.string()),
      _keysMap: {
        trafficMirrorFilterRuleId: "TrafficMirrorFilterRuleId",
      },
    },
    { additionalProperties: s.json() },
  );
