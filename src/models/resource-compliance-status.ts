import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The compliance status of a resource. For more information on compliance statuses, see Monitor
 * CIDR usage by resource in the Amazon VPC IPAM User Guide.
 */
export const ResourceComplianceStatus = {
  Compliant: "compliant",
  Noncompliant: "noncompliant",
  Unmanaged: "unmanaged",
  Ignored: "ignored",
} as const;
export type ResourceComplianceStatus =
  | (typeof ResourceComplianceStatus)[keyof typeof ResourceComplianceStatus]
  | (string & {});

export const resourceComplianceStatusSchema: EnumSchema<ResourceComplianceStatus> =
  s.enumOf<ResourceComplianceStatus>(ResourceComplianceStatus);
