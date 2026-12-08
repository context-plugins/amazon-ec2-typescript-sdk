import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { maximumSeverityLabelSchema, type MaximumSeverityLabel } from "./maximum-severity-label.js";

export type ScanResultConditionRequest = {
  /**
   * The maximum number of days that have elapsed since Amazon Inspector last scanned the AMI. For
   * example, a value of 7 allows AMIs that were scanned within the last 7 days. AMIs that Amazon
   * Inspector has not scanned are not allowed. Constraints: Minimum value of 0. Maximum value of
   * 2147483647.
   */
  maxDaysSinceLastFindingScan?: number;
  /**
   * The maximum severity that an AMI's Amazon Inspector findings can have for the AMI to be
   * allowed. Findings count whether or not a fix is available. For example, a value of medium
   * allows AMIs whose highest severity is informational, low, or medium. The valid values are the
   * following Amazon Inspector severity levels, which correspond to CVSS score ranges:
   * informational - CVSS score of 0. low - CVSS score of 0.1 to 3.9. medium - CVSS score of 4.0 to
   * 6.9. high - CVSS score of 7.0 to 8.9. critical - CVSS score of 9.0 to 10.0. For more
   * information, see Software package vulnerability severity in the A
   */
  maximumSeverityLabel?: MaximumSeverityLabel;
  /**
   * The maximum number of days since Amazon Inspector reported a fix as available for an
   * informational severity finding on the AMI. For example, a value of 7 does not allow an AMI if
   * Amazon Inspector reported such a fix more than 7 days ago. A scanned AMI that has no
   * informational severity finding with a fix available meets this limit. AMIs that Amazon
   * Inspector has not scanned are not allowed. Constraints: Minimum value of 0. Maximum value of
   * 2147483647.
   */
  maxDaysSinceInformationalFixAvailable?: number;
  /**
   * The maximum number of days since Amazon Inspector reported a fix as available for a low
   * severity finding on the AMI. For example, a value of 7 does not allow an AMI if Amazon
   * Inspector reported such a fix more than 7 days ago. A scanned AMI that has no low severity
   * finding with a fix available meets this limit. AMIs that Amazon Inspector has not scanned are
   * not allowed. Constraints: Minimum value of 0. Maximum value of 2147483647.
   */
  maxDaysSinceLowFixAvailable?: number;
  /**
   * The maximum number of days since Amazon Inspector reported a fix as available for a medium
   * severity finding on the AMI. For example, a value of 7 does not allow an AMI if Amazon
   * Inspector reported such a fix more than 7 days ago. A scanned AMI that has no medium severity
   * finding with a fix available meets this limit. AMIs that Amazon Inspector has not scanned are
   * not allowed. Constraints: Minimum value of 0. Maximum value of 2147483647.
   */
  maxDaysSinceMediumFixAvailable?: number;
  /**
   * The maximum number of days since Amazon Inspector reported a fix as available for a high
   * severity finding on the AMI. For example, a value of 7 does not allow an AMI if Amazon
   * Inspector reported such a fix more than 7 days ago. A scanned AMI that has no high severity
   * finding with a fix available meets this limit. AMIs that Amazon Inspector has not scanned are
   * not allowed. Constraints: Minimum value of 0. Maximum value of 2147483647.
   */
  maxDaysSinceHighFixAvailable?: number;
  /**
   * The maximum number of days since Amazon Inspector reported a fix as available for a critical
   * severity finding on the AMI. For example, a value of 7 does not allow an AMI if Amazon
   * Inspector reported such a fix more than 7 days ago. A scanned AMI that has no critical severity
   * finding with a fix available meets this limit. AMIs that Amazon Inspector has not scanned are
   * not allowed. Constraints: Minimum value of 0. Maximum value of 2147483647.
   */
  maxDaysSinceCriticalFixAvailable?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scanResultConditionRequestSchema: Schema<ScanResultConditionRequest> =
  s.object<ScanResultConditionRequest>(
    {
      maxDaysSinceLastFindingScan: s.optional(s.int()),
      maximumSeverityLabel: s.optional(s.lazy(() => maximumSeverityLabelSchema)),
      maxDaysSinceInformationalFixAvailable: s.optional(s.int()),
      maxDaysSinceLowFixAvailable: s.optional(s.int()),
      maxDaysSinceMediumFixAvailable: s.optional(s.int()),
      maxDaysSinceHighFixAvailable: s.optional(s.int()),
      maxDaysSinceCriticalFixAvailable: s.optional(s.int()),
      _keysMap: {
        maxDaysSinceLastFindingScan: "MaxDaysSinceLastFindingScan",
        maximumSeverityLabel: "MaximumSeverityLabel",
        maxDaysSinceInformationalFixAvailable: "MaxDaysSinceInformationalFixAvailable",
        maxDaysSinceLowFixAvailable: "MaxDaysSinceLowFixAvailable",
        maxDaysSinceMediumFixAvailable: "MaxDaysSinceMediumFixAvailable",
        maxDaysSinceHighFixAvailable: "MaxDaysSinceHighFixAvailable",
        maxDaysSinceCriticalFixAvailable: "MaxDaysSinceCriticalFixAvailable",
      },
    },
    { additionalProperties: s.json() },
  );
