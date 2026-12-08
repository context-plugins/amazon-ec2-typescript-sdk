import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The license type for the SQL Server license. Valid values include: full - The SQL Server High
 * Availability instance is using a full SQL Server license. waived - The SQL Server High
 * Availability instance is waived from the SQL Server license.
 */
export const SqlServerLicenseUsage = {
  Full: "full",
  Waived: "waived",
} as const;
export type SqlServerLicenseUsage =
  | (typeof SqlServerLicenseUsage)[keyof typeof SqlServerLicenseUsage]
  | (string & {});

export const sqlServerLicenseUsageSchema: EnumSchema<SqlServerLicenseUsage> =
  s.enumOf<SqlServerLicenseUsage>(SqlServerLicenseUsage);
