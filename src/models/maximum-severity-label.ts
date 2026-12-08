import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The maximum severity that an AMI's Amazon Inspector findings can have for the AMI to be allowed.
 * Findings count whether or not a fix is available. For example, a value of medium allows AMIs
 * whose highest severity is informational, low, or medium. The valid values are the following
 * Amazon Inspector severity levels, which correspond to CVSS score ranges: informational - CVSS
 * score of 0. low - CVSS score of 0.1 to 3.9. medium - CVSS score of 4.0 to 6.9. high - CVSS score
 * of 7.0 to 8.9. critical - CVSS score of 9.0 to 10.0. For more information, see Software package
 * vulnerability severity in the A
 */
export const MaximumSeverityLabel = {
  Informational: "informational",
  Low: "low",
  Medium: "medium",
  High: "high",
  Critical: "critical",
} as const;
export type MaximumSeverityLabel =
  | (typeof MaximumSeverityLabel)[keyof typeof MaximumSeverityLabel]
  | (string & {});

export const maximumSeverityLabelSchema: EnumSchema<MaximumSeverityLabel> =
  s.enumOf<MaximumSeverityLabel>(MaximumSeverityLabel);
