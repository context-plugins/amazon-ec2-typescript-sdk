import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnableInstanceSqlHaStandbyDetectionsRequest = {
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

export const enableInstanceSqlHaStandbyDetectionsRequestSchema: Schema<EnableInstanceSqlHaStandbyDetectionsRequest> =
  s.object<EnableInstanceSqlHaStandbyDetectionsRequest>(
    {
      instanceIds: s.array(s.string()),
      sqlServerCredentials: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        instanceIds: "InstanceIds",
        sqlServerCredentials: "SqlServerCredentials",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
