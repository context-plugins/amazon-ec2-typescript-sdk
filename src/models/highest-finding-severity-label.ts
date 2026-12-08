import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The highest severity among the AMI's Amazon Inspector findings, whether or not a fix is
 * available. The valid values are the following Amazon Inspector severity levels, which correspond
 * to CVSS score ranges: informational - CVSS score of 0. low - CVSS score of 0.1 to 3.9. medium -
 * CVSS score of 4.0 to 6.9. high - CVSS score of 7.0 to 8.9. critical - CVSS score of 9.0 to 10.0.
 * For more information, see Software package vulnerability severity in the Amazon Inspector User
 * Guide. This value is present only if the AMI has at least one finding.
 */
export const HighestFindingSeverityLabel = {
  Informational: "informational",
  Low: "low",
  Medium: "medium",
  High: "high",
  Critical: "critical",
} as const;
export type HighestFindingSeverityLabel =
  | (typeof HighestFindingSeverityLabel)[keyof typeof HighestFindingSeverityLabel]
  | (string & {});

export const highestFindingSeverityLabelSchema: EnumSchema<HighestFindingSeverityLabel> =
  s.enumOf<HighestFindingSeverityLabel>(HighestFindingSeverityLabel);
