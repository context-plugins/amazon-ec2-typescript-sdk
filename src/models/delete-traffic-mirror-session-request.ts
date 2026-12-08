import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteTrafficMirrorSessionRequest = {
  /** The ID of the Traffic Mirror session. */
  trafficMirrorSessionId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTrafficMirrorSessionRequestSchema: Schema<DeleteTrafficMirrorSessionRequest> =
  s.object<DeleteTrafficMirrorSessionRequest>(
    {
      trafficMirrorSessionId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        trafficMirrorSessionId: "TrafficMirrorSessionId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
