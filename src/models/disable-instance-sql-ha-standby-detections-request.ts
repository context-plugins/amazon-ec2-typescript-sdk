import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisableInstanceSqlHaStandbyDetectionsRequest = {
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

export const disableInstanceSqlHaStandbyDetectionsRequestSchema: Schema<DisableInstanceSqlHaStandbyDetectionsRequest> =
  s.object<DisableInstanceSqlHaStandbyDetectionsRequest>(
    {
      instanceIds: s.array(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        instanceIds: "InstanceIds",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
