import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteInstanceEventWindowRequest = {
  /** @default "DeleteInstanceEventWindow" */
  action?: "DeleteInstanceEventWindow";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * Specify true to force delete the event window. Use the force delete parameter if the event
   * window is currently associated with targets.
   */
  forceDelete?: boolean;
  /** The ID of the event window. */
  instanceEventWindowId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteInstanceEventWindowRequestSchema: Schema<ActionDeleteInstanceEventWindowRequest> =
  s.object<ActionDeleteInstanceEventWindowRequest>(
    {
      action: s.defaulted(s.literal("DeleteInstanceEventWindow"), "DeleteInstanceEventWindow"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      forceDelete: s.optional(s.boolean()),
      instanceEventWindowId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        forceDelete: "ForceDelete",
        instanceEventWindowId: "InstanceEventWindowId",
      },
    },
    { additionalProperties: s.json() },
  );
