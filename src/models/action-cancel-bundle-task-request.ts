import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionCancelBundleTaskRequest = {
  /** @default "CancelBundleTask" */
  action?: "CancelBundleTask";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the bundle task. */
  bundleId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCancelBundleTaskRequestSchema: Schema<ActionCancelBundleTaskRequest> =
  s.object<ActionCancelBundleTaskRequest>(
    {
      action: s.defaulted(s.literal("CancelBundleTask"), "CancelBundleTask"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      bundleId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        bundleId: "BundleId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
