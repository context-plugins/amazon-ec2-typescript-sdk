import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of operating system for which to reserve capacity. */
export const InstancePlatformVariantFjzewc = {
  LinuxUnix: "Linux/UNIX",
  RedHatEnterpriseLinux: "Red Hat Enterprise Linux",
  SuseLinux: "SUSE Linux",
  Windows: "Windows",
  WindowsWithSqlServer: "Windows with SQL Server",
  WindowsWithSqlServerEnterprise: "Windows with SQL Server Enterprise",
  WindowsWithSqlServerStandard: "Windows with SQL Server Standard",
  WindowsWithSqlServerWeb: "Windows with SQL Server Web",
  LinuxWithSqlServerStandard: "Linux with SQL Server Standard",
  LinuxWithSqlServerWeb: "Linux with SQL Server Web",
  LinuxWithSqlServerEnterprise: "Linux with SQL Server Enterprise",
  RhelWithSqlServerStandard: "RHEL with SQL Server Standard",
  RhelWithSqlServerEnterprise: "RHEL with SQL Server Enterprise",
  RhelWithSqlServerWeb: "RHEL with SQL Server Web",
  RhelWithHa: "RHEL with HA",
  RhelWithHaAndSqlServerStandard: "RHEL with HA and SQL Server Standard",
  RhelWithHaAndSqlServerEnterprise: "RHEL with HA and SQL Server Enterprise",
  UbuntuPro: "Ubuntu Pro",
} as const;
export type InstancePlatformVariantFjzewc =
  | (typeof InstancePlatformVariantFjzewc)[keyof typeof InstancePlatformVariantFjzewc]
  | (string & {});

export const instancePlatformVariantFjzewcSchema: EnumSchema<InstancePlatformVariantFjzewc> =
  s.enumOf<InstancePlatformVariantFjzewc>(InstancePlatformVariantFjzewc);
