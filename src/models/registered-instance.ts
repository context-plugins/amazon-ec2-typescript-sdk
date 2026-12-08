import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { haStatusSchema, type HaStatus } from "./ha-status.js";
import { sqlServerLicenseUsageSchema, type SqlServerLicenseUsage } from "./sql-server-license-usage.js";
import { tagSchema, type Tag } from "./tag.js";

export type RegisteredInstance = {
  /** The ID of the SQL Server High Availability instance. */
  instanceId?: string;
  /**
   * The license type for the SQL Server license. Valid values include: full - The SQL Server High
   * Availability instance is using a full SQL Server license. waived - The SQL Server High
   * Availability instance is waived from the SQL Server license.
   */
  sqlServerLicenseUsage?: SqlServerLicenseUsage;
  /**
   * The SQL Server High Availability status of the instance. Valid values are: processing - The SQL
   * Server High Availability status for the SQL Server High Availability instance is being updated.
   * active - The SQL Server High Availability instance is an active node in an SQL Server High
   * Availability cluster. standby - The SQL Server High Availability instance is a standby failover
   * node in an SQL Server High Availability cluster. invalid - An error occurred due to
   * misconfigured permissions, or unable to dertemine SQL Server High Availability status for the
   * SQL Server High Availability instance.
   */
  haStatus?: HaStatus;
  /**
   * A brief description of the SQL Server High Availability status. If the instance is in the
   * invalid High Availability status, this parameter includes the error message.
   */
  processingStatus?: string;
  /**
   * The date and time when the instance's SQL Server High Availability status was last updated, in
   * the ISO 8601 format in the UTC time zone (YYYY-MM-DDThh:mm:ss.sssZ).
   */
  lastUpdatedTime?: Date;
  /**
   * The ARN of the Secrets Manager secret containing the SQL Server access credentials for the SQL
   * Server High Availability instance. If not specified, deafult local user credentials will be
   * used by the Amazon Web Services Systems Manager agent.
   */
  sqlServerCredentials?: string;
  /** The tags assigned to the SQL Server High Availability instance. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registeredInstanceSchema: Schema<RegisteredInstance> = s.object<RegisteredInstance>(
  {
    instanceId: s.optional(s.string()),
    sqlServerLicenseUsage: s.optional(s.lazy(() => sqlServerLicenseUsageSchema)),
    haStatus: s.optional(s.lazy(() => haStatusSchema)),
    processingStatus: s.optional(s.string()),
    lastUpdatedTime: s.optional(s.dateTime()),
    sqlServerCredentials: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      instanceId: "InstanceId",
      sqlServerLicenseUsage: "SqlServerLicenseUsage",
      haStatus: "HaStatus",
      processingStatus: "ProcessingStatus",
      lastUpdatedTime: "LastUpdatedTime",
      sqlServerCredentials: "SqlServerCredentials",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
