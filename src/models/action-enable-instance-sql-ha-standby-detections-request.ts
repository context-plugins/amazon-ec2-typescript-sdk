import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionEnableInstanceSqlHaStandbyDetectionsRequest = {
  /** @default "EnableInstanceSqlHaStandbyDetections" */
  action?: "EnableInstanceSqlHaStandbyDetections";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The IDs of the instances to enable for SQL Server High Availability standby detection
   * monitoring.
   */
  instanceIds: string[];
  /**
   * The ARN of the Secrets Manager secret containing the SQL Server access credentials. The
   * specified secret must contain valid SQL Server credentials for the specified instances. If not
   * specified, deafult local user credentials will be used by the Amazon Web Services Systems
   * Manager agent. To enable instances with different credentials, you must make separate requests.
   */
  sqlServerCredentials?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionEnableInstanceSqlHaStandbyDetectionsRequestSchema: Schema<ActionEnableInstanceSqlHaStandbyDetectionsRequest> =
  s.object<ActionEnableInstanceSqlHaStandbyDetectionsRequest>(
    {
      action: s.defaulted(
        s.literal("EnableInstanceSqlHaStandbyDetections"),
        "EnableInstanceSqlHaStandbyDetections",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      instanceIds: s.array(s.string()),
      sqlServerCredentials: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        instanceIds: "InstanceIds",
        sqlServerCredentials: "SqlServerCredentials",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
