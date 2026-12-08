import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The severity of the finding. The valid values are the following Amazon Inspector severity levels,
 * which correspond to CVSS score ranges: informational - CVSS score of 0. low - CVSS score of 0.1
 * to 3.9. medium - CVSS score of 4.0 to 6.9. high - CVSS score of 7.0 to 8.9. critical - CVSS score
 * of 9.0 to 10.0. For more information, see Software package vulnerability severity in the Amazon
 * Inspector User Guide.
 */
export const SeverityLabel = {
  Informational: "informational",
  Low: "low",
  Medium: "medium",
  High: "high",
  Critical: "critical",
} as const;
export type SeverityLabel = (typeof SeverityLabel)[keyof typeof SeverityLabel] | (string & {});

export const severityLabelSchema: EnumSchema<SeverityLabel> = s.enumOf<SeverityLabel>(SeverityLabel);
