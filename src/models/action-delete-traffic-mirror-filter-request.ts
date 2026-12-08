import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteTrafficMirrorFilterRequest = {
  /** @default "DeleteTrafficMirrorFilter" */
  action?: "DeleteTrafficMirrorFilter";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the Traffic Mirror filter. */
  trafficMirrorFilterId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteTrafficMirrorFilterRequestSchema: Schema<ActionDeleteTrafficMirrorFilterRequest> =
  s.object<ActionDeleteTrafficMirrorFilterRequest>(
    {
      action: s.defaulted(s.literal("DeleteTrafficMirrorFilter"), "DeleteTrafficMirrorFilter"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      trafficMirrorFilterId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        trafficMirrorFilterId: "TrafficMirrorFilterId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
