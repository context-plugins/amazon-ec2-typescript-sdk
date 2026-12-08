import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The compliance status of the IPAM resource. For more information on compliance statuses, see
 * Monitor CIDR usage by resource in the Amazon VPC IPAM User Guide.
 */
export const ComplianceStatus = {
  Compliant: "compliant",
  Noncompliant: "noncompliant",
  Unmanaged: "unmanaged",
  Ignored: "ignored",
} as const;
export type ComplianceStatus = (typeof ComplianceStatus)[keyof typeof ComplianceStatus] | (string & {});

export const complianceStatusSchema: EnumSchema<ComplianceStatus> =
  s.enumOf<ComplianceStatus>(ComplianceStatus);
