import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDisableInstanceSqlHaStandbyDetectionsRequest = {
  /** @default "DisableInstanceSqlHaStandbyDetections" */
  action?: "DisableInstanceSqlHaStandbyDetections";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The IDs of the instances to disable from SQL Server High Availability standby detection
   * monitoring.
   */
  instanceIds: string[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDisableInstanceSqlHaStandbyDetectionsRequestSchema: Schema<ActionDisableInstanceSqlHaStandbyDetectionsRequest> =
  s.object<ActionDisableInstanceSqlHaStandbyDetectionsRequest>(
    {
      action: s.defaulted(
        s.literal("DisableInstanceSqlHaStandbyDetections"),
        "DisableInstanceSqlHaStandbyDetections",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      instanceIds: s.array(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        instanceIds: "InstanceIds",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
