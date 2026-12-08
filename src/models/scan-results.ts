import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  highestFindingSeverityLabelSchema,
  type HighestFindingSeverityLabel,
} from "./highest-finding-severity-label.js";

export type ScanResults = {
  /**
   * The highest severity among the AMI's Amazon Inspector findings, whether or not a fix is
   * available. The valid values are the following Amazon Inspector severity levels, which
   * correspond to CVSS score ranges: informational - CVSS score of 0. low - CVSS score of 0.1 to
   * 3.9. medium - CVSS score of 4.0 to 6.9. high - CVSS score of 7.0 to 8.9. critical - CVSS score
   * of 9.0 to 10.0. For more information, see Software package vulnerability severity in the Amazon
   * Inspector User Guide. This value is present only if the AMI has at least one finding.
   */
  highestFindingSeverityLabel?: HighestFindingSeverityLabel;
  /**
   * The date and time, in the ISO 8601 format in the UTC time zone (YYYY-MM-DDThh:mm:ss.sssZ), of
   * the most recent Amazon Inspector scan of the AMI.
   */
  findingScanDate?: Date;
  /**
   * The earliest date and time, in the ISO 8601 format in the UTC time zone
   * (YYYY-MM-DDThh:mm:ss.sssZ), at which Amazon Inspector reported a fix as available for an
   * informational severity finding on the AMI. This value is present only if the AMI has at least
   * one informational severity finding with a fix available. Amazon Inspector recomputes this value
   * on each scan.
   */
  informationalFixAvailableSince?: Date;
  /**
   * The earliest date and time, in the ISO 8601 format in the UTC time zone
   * (YYYY-MM-DDThh:mm:ss.sssZ), at which Amazon Inspector reported a fix as available for a low
   * severity finding on the AMI. This value is present only if the AMI has at least one low
   * severity finding with a fix available. Amazon Inspector recomputes this value on each scan.
   */
  lowFixAvailableSince?: Date;
  /**
   * The earliest date and time, in the ISO 8601 format in the UTC time zone
   * (YYYY-MM-DDThh:mm:ss.sssZ), at which Amazon Inspector reported a fix as available for a medium
   * severity finding on the AMI. This value is present only if the AMI has at least one medium
   * severity finding with a fix available. Amazon Inspector recomputes this value on each scan.
   */
  mediumFixAvailableSince?: Date;
  /**
   * The earliest date and time, in the ISO 8601 format in the UTC time zone
   * (YYYY-MM-DDThh:mm:ss.sssZ), at which Amazon Inspector reported a fix as available for a high
   * severity finding on the AMI. This value is present only if the AMI has at least one high
   * severity finding with a fix available. Amazon Inspector recomputes this value on each scan.
   */
  highFixAvailableSince?: Date;
  /**
   * The earliest date and time, in the ISO 8601 format in the UTC time zone
   * (YYYY-MM-DDThh:mm:ss.sssZ), at which Amazon Inspector reported a fix as available for a
   * critical severity finding on the AMI. This value is present only if the AMI has at least one
   * critical severity finding with a fix available. Amazon Inspector recomputes this value on each
   * scan.
   */
  criticalFixAvailableSince?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scanResultsSchema: Schema<ScanResults> = s.object<ScanResults>(
  {
    highestFindingSeverityLabel: s.optional(s.lazy(() => highestFindingSeverityLabelSchema)),
    findingScanDate: s.optional(s.dateTime()),
    informationalFixAvailableSince: s.optional(s.dateTime()),
    lowFixAvailableSince: s.optional(s.dateTime()),
    mediumFixAvailableSince: s.optional(s.dateTime()),
    highFixAvailableSince: s.optional(s.dateTime()),
    criticalFixAvailableSince: s.optional(s.dateTime()),
    _keysMap: {
      highestFindingSeverityLabel: "HighestFindingSeverityLabel",
      findingScanDate: "FindingScanDate",
      informationalFixAvailableSince: "InformationalFixAvailableSince",
      lowFixAvailableSince: "LowFixAvailableSince",
      mediumFixAvailableSince: "MediumFixAvailableSince",
      highFixAvailableSince: "HighFixAvailableSince",
      criticalFixAvailableSince: "CriticalFixAvailableSince",
    },
  },
  { additionalProperties: s.json() },
);
