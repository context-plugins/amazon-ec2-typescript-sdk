import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteInstanceEventWindowRequest = {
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

export const deleteInstanceEventWindowRequestSchema: Schema<DeleteInstanceEventWindowRequest> =
  s.object<DeleteInstanceEventWindowRequest>(
    {
      dryRun: s.optional(s.boolean()),
      forceDelete: s.optional(s.boolean()),
      instanceEventWindowId: s.string(),
      _keysMap: {
        dryRun: "DryRun",
        forceDelete: "ForceDelete",
        instanceEventWindowId: "InstanceEventWindowId",
      },
    },
    { additionalProperties: s.json() },
  );
