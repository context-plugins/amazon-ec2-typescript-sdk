import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteTrafficMirrorFilterRuleRequest = {
  /** The ID of the Traffic Mirror rule. */
  trafficMirrorFilterRuleId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTrafficMirrorFilterRuleRequestSchema: Schema<DeleteTrafficMirrorFilterRuleRequest> =
  s.object<DeleteTrafficMirrorFilterRuleRequest>(
    {
      trafficMirrorFilterRuleId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        trafficMirrorFilterRuleId: "TrafficMirrorFilterRuleId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
